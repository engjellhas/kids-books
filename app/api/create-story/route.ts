import { NextRequest, NextResponse } from "next/server";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { generateStructuredStory, generateSceneImages, type StoryInputs, type StorybookPage, type StructuredStory } from "@/lib/gemini";
import { auth } from "@/lib/auth";
import { getUserCredits, deductCredits, COST_PER_STORY } from "@/lib/credits";

export const runtime = "nodejs";

function getString(form: FormData, key: string): string {
    const v = form.get(key);
    return typeof v === "string" ? v.trim() : "";
}

async function fileToBase64(file: File | null): Promise<{ base64: string; mimeType: string } | undefined> {
    if (!file) return undefined;
    const arrayBuf = await file.arrayBuffer();
    const mimeType = (file as any).type || "image/png";
    return { base64: Buffer.from(arrayBuf).toString("base64"), mimeType };
}

// ----------------------------------------------------------------------
// REFACTORED PDF BUILDER FUNCTION
// Added 'title' and 'name' to the signature for a personalized cover
// ----------------------------------------------------------------------
async function buildInterleavedPdf(
    title: string,
    name: string,
    pages: StorybookPage[],
    images: { [pageNumber: number]: { mimeType: string; base64Data: string } | undefined }
): Promise<Uint8Array> {
    const pdfDoc = await PDFDocument.create();
    const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
    const regularFont = await pdfDoc.embedFont(StandardFonts.Helvetica);

    const PAGE_SIZE = 1024; // square 1:1 pages

    // Helper to wrap text for the overlay
    function wrapText(text: string, maxWidth: number, fontSize: number): string[] {
        const words = text.split(/\s+/);
        const lines: string[] = [];
        let line = "";
        for (const word of words) {
            const test = line.length === 0 ? word : line + " " + word;
            if (font.widthOfTextAtSize(test, fontSize) > maxWidth) {
                if (line) lines.push(line);
                line = word;
            } else line = test;
        }
        if (line) lines.push(line);
        return lines;
    }

    // COVER PAGE FIX: Enhanced Styling and Text Fitting
    {
        const page = pdfDoc.addPage([PAGE_SIZE, PAGE_SIZE]);
        const { width, height } = page.getSize();

        // 1. Visually engaging background
        page.drawRectangle({ x: 0, y: 0, width, height, color: rgb(0.85, 0.9, 1) }); // Light blue background
        page.drawRectangle({ x: 0, y: 0, width, height: 100, color: rgb(0.7, 0.8, 1) }); // Bottom band
        page.drawRectangle({ x: 0, y: height - 100, width, height: 100, color: rgb(0.7, 0.8, 1) }); // Top band

        // 2. Title and text setup
        const TITLE_FONT_SIZE = 60;
        const STARRED_FONT_SIZE = 30;
        const GENERATOR_FONT_SIZE = 18;

        // Function to measure and center text
        const drawCenteredText = (text: string, y: number, size: number, color: any, useBold: boolean = true) => {
            const currentFont = useBold ? font : regularFont;
            const textWidth = currentFont.widthOfTextAtSize(text, size);
            page.drawText(text, {
                x: (width - textWidth) / 2,
                y: y,
                size: size,
                font: currentFont,
                color: color
            });
        };

        // Story Title (Large and Bold)
        drawCenteredText(title, height - 200, TITLE_FONT_SIZE, rgb(0.1, 0.2, 0.4));

        // Starring/Personalization
        const starredText = "Me në rol kryesor: " + name;
        drawCenteredText(starredText, height - 280, STARRED_FONT_SIZE, rgb(0.3, 0.4, 0.6), false);

        // Footer/Generator text
        const generatedText = "Gjeneruar nga Nano Banana";
        drawCenteredText(generatedText, 72, GENERATOR_FONT_SIZE, rgb(0.5, 0.5, 0.5), false);
    }

    // Interleaved Story Pages (Image + Text Overlay)
    for (const pageData of pages) {
        const page = pdfDoc.addPage([PAGE_SIZE, PAGE_SIZE]);
        const { width, height } = page.getSize();

        // 1. Draw Image (Full-Bleed)
        const img = images[pageData.pageNumber];
        if (img) {
            try {
                const bytes = Buffer.from(img.base64Data, "base64");
                const embedded = img.mimeType.includes("png") ? await pdfDoc.embedPng(bytes) : await pdfDoc.embedJpg(bytes);

                const scale = Math.max(width / embedded.width, height / embedded.height);
                const drawW = embedded.width * scale;
                const drawH = embedded.height * scale;
                const x = (width - drawW) / 2;
                const y = (height - drawH) / 2;
                page.drawImage(embedded, { x, y, width: drawW, height: drawH });
            } catch {
                page.drawRectangle({ x: 0, y: 0, width, height, color: rgb(1, 1, 1) });
            }
        } else {
            page.drawRectangle({ x: 0, y: 0, width, height, color: rgb(1, 1, 1) });
        }

        // 2. Draw Text Overlay at Bottom (The 'Interacted' Part)
        const overlayPad = 32;
        const textMargin = 48;
        const bodySize = 22;

        const maxTextWidth = width - textMargin * 2;
        const lines = wrapText(pageData.storyText, maxTextWidth, bodySize);
        const lineHeight = bodySize * 1.3;
        const overlayH = (lines.length * lineHeight) + overlayPad * 2;
        const overlayY = textMargin;

        // Draw a semi-transparent white box for legibility
        page.drawRectangle({ x: 0, y: overlayY, width, height: overlayH, color: rgb(1, 1, 1), opacity: 0.85 });

        // Draw the story text lines
        let ty = overlayY + overlayH - overlayPad - (lineHeight - bodySize) / 2;
        for (const line of lines) {
            const textWidth = font.widthOfTextAtSize(line, bodySize);
            const x = (width - textWidth) / 2; // Center the text

            page.drawText(line, {
                x,
                y: ty - bodySize,
                size: bodySize,
                font,
                color: rgb(0.1, 0.1, 0.15)
            });
            ty -= lineHeight;
        }
    }

    return await pdfDoc.save();
}

export async function POST(req: NextRequest): Promise<Response> {
    try {
        const session = await auth();
        const userId = session?.user?.email || "demo-user";

        const credits = await getUserCredits(userId);
        if (credits < COST_PER_STORY) {
            return new Response(JSON.stringify({ error: "Nuk keni mjaftueshëm kredite. Ju lutemi rimbushni." }), { status: 402 });
        }

        const form = await req.formData();
        const name = getString(form, "name");
        const ageStr = getString(form, "age");
        const gender = getString(form, "gender");
        const interests = getString(form, "interests");
        const photo = form.get("photo");

        if (!name || !ageStr || !gender || !interests) {
            return new Response(JSON.stringify({ error: "Mungojnë fushat e kërkuara" }), { status: 400 });
        }

        const age = Number(ageStr);
        if (!Number.isFinite(age) || age < 0) return new Response(JSON.stringify({ error: "Mosha e pavlefshme" }), { status: 400 });

        const inputs: StoryInputs = { name, age, gender, interests };
        const reference = photo instanceof File ? await fileToBase64(photo) : undefined;

        // CRITICAL FIX: Replace multi-step generation with a single structured call
        const structuredStory: StructuredStory = await generateStructuredStory(inputs);
        const title = structuredStory.title; // Extract title
        const pages: StorybookPage[] = structuredStory.pages;

        if (pages.length === 0) {
            return new Response(JSON.stringify({ error: "Gjenerimi i strukturës së tregimit dështoi." }), { status: 500 });
        }

        let generatedImages: Awaited<ReturnType<typeof generateSceneImages>> = [];
        try {
            // Pass the structured pages to the image generator
            generatedImages = await generateSceneImages(
                inputs,
                pages,
                reference ? { referenceImageBase64: reference.base64, referenceImageMimeType: reference.mimeType } : {}
            );
        } catch (e: any) {
            console.error("Image generation failed:", e.message);
            generatedImages = [];
        }

        // Map generated images by their page number
        const imageMap: { [pageNumber: number]: { mimeType: string; base64Data: string } | undefined } = {};
        for (const gi of generatedImages) imageMap[gi.pageNumber] = { mimeType: gi.mimeType, base64Data: gi.base64Data };

        // PASS 'title' and 'name' to the new interleaved function
        const pdfBytes = await buildInterleavedPdf(title, name, pages, imageMap);
        const base64Pdf = Buffer.from(pdfBytes).toString("base64");

        // DEDUCT CREDITS
        await deductCredits(userId);

        return new Response(
            JSON.stringify({ pdfBase64: base64Pdf, filename: name.replace(/[^a-z0-9\-]+/gi, "_") + "_storybook.pdf" }),
            { status: 200, headers: { "Content-Type": "application/json" } }
        );
    } catch (err: any) {
        console.error("API Error:", err.message);
        return new Response(JSON.stringify({ error: err?.message || "Krijimi i librit dështoi" }), { status: 500 });
    }
}