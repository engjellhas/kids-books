// lib/gemini.ts
import { GoogleGenAI, type Schema } from "@google/genai";

export type StoryInputs = {
    name: string;
    age: number;
    gender: string;
    interests: string;
};

export type GeneratedImage = {
    pageNumber: number;
    mimeType: string;
    base64Data: string;
};

export type StorybookPage = {
    pageNumber: number;
    storyText: string;
    imagePrompt: string;
};

export type StructuredStory = {
    title: string;
    artStyleGuide: string;
    pages: StorybookPage[];
};

const GEMINI_MODEL_TEXT = process.env.GEMINI_MODEL_TEXT || "gemini-2.0-flash";
const GEMINI_MODEL_IMAGE = process.env.GEMINI_MODEL_IMAGE || "gemini-2.0-flash";

function normalizeModelId(modelId: string): string {
    return modelId.startsWith("models/") ? modelId : `models/${modelId}`;
}

function getClient() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) throw new Error("Missing GEMINI_API_KEY in environment");
    return new GoogleGenAI({ apiKey });
}

// Define the schema with loose typing to avoid enum issues
const STRUCTURED_STORY_SCHEMA: any = {
    type: "object",
    properties: {
        title: {
            type: "string",
            description: "The title of the storybook, which will also be used as the cover text."
        },
        artStyleGuide: {
            type: "string",
            description: "A single, highly detailed, consistent art style to be used in ALL image prompts. Must be a vibrant, soft digital illustration style (e.g., 'Pixar 3D storybook style, vibrant colors, gentle lighting, detailed', or 'soft watercolor children's book illustration')."
        },
        pages: {
            type: "array",
            description: "A list of 5-7 pages, where each page contains text and a detailed, corresponding image prompt.",
            items: {
                type: "object",
                properties: {
                    pageNumber: { type: "integer" },
                    storyText: {
                        type: "string",
                        description: "A short, engaging block of story text (2-3 sentences max) for this specific page. Must incorporate the child's name directly into the narrative."
                    },
                    imagePrompt: {
                        type: "string",
                        description: "The complete, detailed image prompt for this page. MUST start with the 'artStyleGuide' and consistently feature the child as the main character, matching the 'storyText'."
                    }
                },
                required: ["pageNumber", "storyText", "imagePrompt"]
            }
        }
    },
    required: ["title", "artStyleGuide", "pages"]
};

export async function generateStructuredStory(inputs: StoryInputs): Promise<StructuredStory> {
    const client = getClient();
    const { name, age, interests } = inputs;

    const systemInstruction = [
        "Jeni një ekspert i dizajnit të librave për fëmijë dhe tregimtar. Detyra juaj është të gjeneroni planin e plotë të strukturuar për një libër tregimesh të personalizuar.",
        "Historia DUHET të ketë si personazh kryesor fëmijën (emri, mosha, interesat) në çdo skenë.",
        "ArtStyleGuide DUHET të jetë: 'Nano Banana stil: 3D Pixar stil, živopisne boje, meko osvetljenje, slatko, izražajno, visoka vernost, renderovano u Unreal Engine 5 stilu. Glavni lik mora izgledati identično na svakoj strani.'",
        "Përshkrimi i imazhit ('imagePrompt') DUHET të përfshijë gjithmonë këtë ArtStyleGuide. ArtStyleGuide duhet të aplikohet për të siguruar konsistencën e pamjes së fëmijës në të gjitha ilustrimet.",
        "Dalja duhet të jetë rreptësisht një objekt i vetëm JSON që përputhet me skemën e dhënë.",
        "Teksti i tregimit ('storyText') duhet të jetë tërësisht në gjuhën shqipe (albanian)."
    ].join(" ");

    const userPrompt = [
        `Krijo një plan për një libër tregimesh aventure magjike për një fëmijë me emrin ${name}, i cili është ${age} vjeç dhe i pëlqejnë ${interests}.`,
        "Tregimi final duhet të jetë rreth 5-7 faqe (plus kopertina).",
        "Shkruaj të gjithë tekstin e tregimit në shqip."
    ].join("\n");

    const response = await client.models.generateContent({
        model: normalizeModelId(GEMINI_MODEL_TEXT),
        contents: [{ role: "user", parts: [{ text: userPrompt }] }],
        config: {
            systemInstruction: systemInstruction,
            responseMimeType: "application/json",
            responseSchema: STRUCTURED_STORY_SCHEMA
        }
    });

    // Handle potential SDK differences for response.text
    const textCandidate = (response as any).text;
    const text = typeof textCandidate === 'function' ? textCandidate() : textCandidate;

    if (!text || (typeof text === 'string' && text.trim().length === 0)) {
        throw new Error("Gemini returned empty structured story JSON");
    }

    try {
        const structured = JSON.parse(text) as StructuredStory;
        // Inject the art style guide into every prompt for safety and consistency
        const completePages = structured.pages.map(p => ({
            ...p,
            imagePrompt: `${structured.artStyleGuide}, ${p.imagePrompt}`
        }));
        return { ...structured, pages: completePages };
    } catch (e) {
        console.error("Failed to parse or validate structured story JSON:", e);
        throw new Error("Failed to generate a valid structured story plan.");
    }
}

export async function generateSceneImages(
    inputs: StoryInputs,
    pages: StorybookPage[],
    options?: { referenceImageBase64?: string; referenceImageMimeType?: string }
): Promise<GeneratedImage[]> {
    const client = getClient();
    const results: GeneratedImage[] = [];

    for (const page of pages) {
        const prompt = page.imagePrompt;

        const parts: any[] = [{ text: prompt }];

        if (options?.referenceImageBase64) {
            parts.push({
                inlineData: {
                    data: options.referenceImageBase64,
                    mimeType: options.referenceImageMimeType || "image/png"
                }
            });
        }

        const response = await client.models.generateContent({
            model: normalizeModelId(GEMINI_MODEL_IMAGE),
            config: {
                responseModalities: ["IMAGE"],
                // imageConfig might not be supported in all SDK versions or models, check docs if error
            },
            contents: [{ role: "user", parts }],
        });

        // Accessing image data might vary by SDK version.
        // Assuming standard response structure for image generation models
        const imagePart = response.candidates?.[0]?.content?.parts?.find(
            (p: any) => p?.inlineData?.data
        );

        const base64Image = imagePart?.inlineData?.data;
        const mimeType = imagePart?.inlineData?.mimeType;

        if (!base64Image) {
            // Fallback or error
            throw new Error(`Model did not return an image payload for page ${page.pageNumber}.`);
        }

        results.push({ pageNumber: page.pageNumber, mimeType: mimeType || "image/jpeg", base64Data: base64Image });
    }

    return results;
}
