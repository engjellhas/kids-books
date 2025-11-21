"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Shape } from "@/components/ui/shape";
import { Textarea } from "@/components/ui/textarea";
import { BookOpen, Sparkles, Star } from "lucide-react";
import { useState } from "react";

export default function HomePage() {
	const [name, setName] = useState("");
	const [age, setAge] = useState<number | "">("");
	const [gender, setGender] = useState("");
	const [interests, setInterests] = useState("");
	const [photo, setPhoto] = useState<File | null>(null);

	const [isLoading, setIsLoading] = useState(false);
	const [progress, setProgress] = useState(0);
	const [progressMessage, setProgressMessage] = useState<string>("");
	const [error, setError] = useState<string | null>(null);
	const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
	const [filename, setFilename] = useState<string | null>(null);

	const stepMessages = [
		"Writing a story…",
		"Creating illustrations…",
		"Making your book…",
	];

	function resetProgress() {
		setProgress(0);
		setProgressMessage("");
		setError(null);
		setDownloadUrl(null);
		setFilename(null);
	}

	async function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		resetProgress();
		setIsLoading(true);

		if (!name || !age || !gender || !interests) {
			setIsLoading(false);
			setError("Please fill in all fields.");
			return;
		}

		setProgress(10);
		setProgressMessage(stepMessages[0]);
		const p1 = setTimeout(() => { setProgress(40); setProgressMessage(stepMessages[1]); }, 2000);
		const p2 = setTimeout(() => { setProgress(70); setProgressMessage(stepMessages[2]); }, 4500);

		try {
			const formData = new FormData();
			formData.set("name", name);
			formData.set("age", String(age));
			formData.set("gender", gender);
			formData.set("interests", interests);
			if (photo) formData.set("photo", photo);

			const res = await fetch("/api/create-story", { method: "POST", body: formData });
			const data = await res.json();
			if (!res.ok) throw new Error(data?.error || "Krijimi i librit dështoi");
			if (!data?.pdfBase64) throw new Error("PDF-ja nuk u kthye");

			const byteCharacters = atob(data.pdfBase64 as string);
			const byteNumbers = new Array(byteCharacters.length);
			for (let i = 0; i < byteCharacters.length; i++) byteNumbers[i] = byteCharacters.charCodeAt(i);
			const byteArray = new Uint8Array(byteNumbers);
			const blob = new Blob([byteArray], { type: "application/pdf" });
			const url = URL.createObjectURL(blob);
			setDownloadUrl(url);
			setFilename(data.filename || "libri.pdf");
			setProgress(100);
			setProgressMessage("Gati! Shkarkoni librin tuaj.");
		} catch (err: any) {
			setError(err?.message || "Ndodhi një gabim.");
		} finally {
			clearTimeout(p1);
			clearTimeout(p2);
			setIsLoading(false);
		}
	}

	return (
		<main className="min-h-screen w-full overflow-hidden">
			{/* HERO SECTION */}
			<section className="relative pt-20 pb-32 lg:pt-32">
				{/* Background Shapes */}
				<Shape variant="blob" color="primary" size="xl" className="top-[-10%] left-[-10%] opacity-10 rotate-12" />
				<Shape variant="circle" color="secondary" size="lg" className="bottom-[10%] right-[-5%] opacity-10" />
				<Shape variant="pill" color="accent" size="md" className="top-[20%] right-[10%] opacity-20 rotate-45" />

				<div className="container mx-auto max-w-7xl px-6">
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
						<div className="space-y-8 relative z-10">
							<div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-border">
								<Sparkles className="w-4 h-4 text-primary" />
								<span className="text-sm font-medium text-muted-foreground">AI Magic for Kids</span>
							</div>

							<h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1]">
								Learning Becomes <br />
								<span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-accent">Fun & Play</span>
							</h1>

							<p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
								Create unique books where your child is the hero! Educational stories, magical illustrations, and unforgettable memories.
							</p>

							<div className="flex flex-wrap gap-4">
								<Button size="lg" className="btn-primary text-xl h-auto py-6 px-10" onClick={() => document.getElementById('create-story')?.scrollIntoView({ behavior: 'smooth' })}>
									Create Your Book Now
								</Button>
								<Button variant="outline" size="lg" className="rounded-full text-lg h-auto py-6 px-10 border-2 hover:bg-muted/50">
									View Examples
								</Button>
							</div>

							<div className="flex items-center gap-4 pt-4">
								<div className="flex -space-x-3">
									{[1, 2, 3, 4].map((i) => (
										<div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-xs font-bold text-muted-foreground">
											User
										</div>
									))}
								</div>
								<div className="text-sm text-muted-foreground">
									<span className="font-bold text-foreground">1,000+</span> happy parents
								</div>
							</div>
						</div>

						<div className="relative lg:h-[600px] flex items-center justify-center">

							<div className="relative w-full max-w-md aspect-4/5 bg-white rounded-[3rem] shadow-2xl border-8 border-white overflow-hidden transform rotate-3 hover:rotate-0 transition-transform duration-500">
								{/* Placeholder for App UI Mockup */}
								<div className="absolute inset-0 bg-linear-to-br from-blue-50 to-indigo-50 p-8 flex flex-col">
									<div className="w-full h-48 bg-accent/20 rounded-3xl mb-6 animate-pulse" />
									<div className="space-y-4">
										<div className="h-8 bg-primary/20 rounded-full w-3/4" />
										<div className="h-4 bg-muted rounded-full w-full" />
										<div className="h-4 bg-muted rounded-full w-5/6" />
									</div>
									<div className="mt-auto flex gap-4">
										<div className="h-16 w-16 bg-secondary/20 rounded-2xl" />
										<div className="h-16 w-16 bg-chart-4/20 rounded-2xl" />
										<div className="h-16 w-16 bg-chart-5/20 rounded-2xl" />
									</div>
								</div>
								<div className="relative w-full max-w-md">
									<img
										src="/images/hero_main.png"
										alt="Magical storybook with cute animals"
										className="w-full h-auto transform hover:scale-105 transition-transform duration-500"
									/>
								</div>
							</div>

							{/* Floating Elements */}
							<div className="absolute -top-10 -right-10 bg-white p-4 rounded-2xl shadow-xl animate-bounce duration-[3000ms]">
								<Star className="w-8 h-8 text-primary fill-primary" />
							</div>
							<div className="absolute bottom-20 -left-10 bg-white p-4 rounded-2xl shadow-xl animate-bounce duration-[4000ms]">
								<BookOpen className="w-8 h-8 text-secondary fill-secondary" />
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* FEATURES SECTION */}
			<section className="py-24 bg-white relative overflow-hidden">
				<Shape variant="blob" color="chart-3" size="xl" className="bottom-0 left-0 opacity-5" />

				<div className="container mx-auto max-w-7xl px-6">
					<div className="text-center mb-20">
						<h2 className="text-4xl font-bold mb-4">Quality Education is <br /><span className="text-secondary">Very Important</span></h2>
						<p className="text-muted-foreground max-w-2xl mx-auto text-lg">
							We combine technology with pedagogy to create experiences that kids love and parents trust.
						</p>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
						{[
							{
								title: "Create Stories",
								desc: "Use AI to create unique and magical personalized stories for your child.",
								image: "/images/feature_create.png"
							},
							{
								title: "Learn Through Play",
								desc: "Every book is educational and age-appropriate, combining fun with learning.",
								image: "/images/feature_learn.png"
							},
							{
								title: "Safe for Kids",
								desc: "Safe, monitored content designed specifically for children.",
								image: "/images/feature_safe.png"
							}
						].map((feature, i) => (
							<div key={i} className="group p-8 rounded-[2rem] bg-white border border-border hover:border-primary/50 transition-all hover:shadow-xl hover:-translate-y-2">
								<div className="w-24 h-24 mb-6 mx-auto">
									<img
										src={feature.image}
										alt={feature.title}
										className="w-full h-full object-contain group-hover:scale-110 transition-transform"
									/>
								</div>
								<h3 className="text-2xl font-bold mb-3 text-center">{feature.title}</h3>
								<p className="text-muted-foreground leading-relaxed text-center">{feature.desc}</p>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* CREATE STORY SECTION */}
			<section id="create-story" className="py-24 relative">
				<Shape variant="circle" color="accent" size="xl" className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20 blur-3xl" />

				<div className="container mx-auto max-w-5xl px-6">
					<div className="bg-white rounded-[3rem] shadow-2xl p-8 md:p-16 relative overflow-hidden border-4 border-white">
						<div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-secondary to-accent" />

						<div className="text-center mb-12">
							<h2 className="text-3xl md:text-5xl font-bold mb-4">Create Your Book</h2>
							<p className="text-muted-foreground text-lg">Fill in the details and watch the magic happen!</p>
						</div>

						<form onSubmit={handleSubmit} className="space-y-8 max-w-2xl mx-auto">
							<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
								<div className="space-y-3">
									<Label htmlFor="name" className="text-base font-semibold ml-1">Child's Name</Label>
									<Input
										id="name"
										value={name}
										onChange={(e) => setName(e.target.value)}
										required
										className="h-14 rounded-2xl border-2 focus:border-primary text-lg px-4 bg-input/50"
										placeholder="e.g. Emma"
									/>
								</div>
								<div className="space-y-3">
									<Label htmlFor="age" className="text-base font-semibold ml-1">Age</Label>
									<Input
										id="age"
										type="number"
										min={0}
										value={age}
										onChange={(e) => setAge(e.target.value === "" ? "" : Number(e.target.value))}
										required
										className="h-14 rounded-2xl border-2 focus:border-primary text-lg px-4 bg-input/50"
										placeholder="e.g. 5"
									/>
								</div>
							</div>

							<div className="space-y-3">
								<Label htmlFor="gender" className="text-base font-semibold ml-1">Gender</Label>
								<div className="grid grid-cols-3 gap-4">
									{[
										{ value: "boy", label: "Boy", icon: "👦" },
										{ value: "girl", label: "Girl", icon: "👧" },
										{ value: "non-binary", label: "Other", icon: "✨" }
									].map((opt) => (
										<button
											key={opt.value}
											type="button"
											onClick={() => setGender(opt.value)}
											className={`h-16 rounded-2xl border-2 flex flex-col items-center justify-center gap-1 transition-all ${gender === opt.value
												? "border-primary bg-primary/10 text-primary font-bold"
												: "border-border hover:border-primary/50 text-muted-foreground"
												}`}
										>
											<span className="text-xl">{opt.icon}</span>
											<span className="text-xs">{opt.label}</span>
										</button>
									))}
								</div>
							</div>

							<div className="space-y-3">
								<Label htmlFor="interests" className="text-base font-semibold ml-1">Interests</Label>
								<Textarea
									id="interests"
									value={interests}
									onChange={(e) => setInterests(e.target.value)}
									placeholder="e.g. dinosaurs, space, soccer..."
									required
									className="min-h-[120px] rounded-2xl border-2 focus:border-primary text-lg p-4 bg-input/50 resize-none"
								/>
							</div>

							<div className="space-y-3">
								<Label htmlFor="photo" className="text-base font-semibold ml-1">Photo (Optional)</Label>
								<div className="border-2 border-dashed border-border rounded-2xl p-8 text-center hover:bg-input/50 transition-colors cursor-pointer relative">
									<Input
										id="photo"
										type="file"
										accept="image/*"
										onChange={(e) => setPhoto(e.target.files?.[0] ?? null)}
										className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
									/>
									<div className="text-4xl mb-2">📸</div>
									<p className="text-sm text-muted-foreground font-medium">Click to upload a photo</p>
									{photo && <p className="text-sm text-primary mt-2 font-bold">{photo.name}</p>}
								</div>
							</div>

							<div className="pt-6">
								<Button
									type="submit"
									disabled={isLoading}
									className="w-full h-16 text-xl rounded-full bg-secondary hover:bg-secondary/90 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1"
								>
									{isLoading ? "Creating Magic..." : "✨ Create Your Book Now"}
								</Button>
							</div>

							{isLoading && (
								<div className="bg-muted/50 p-6 rounded-2xl space-y-3 animate-in fade-in slide-in-from-bottom-4">
									<div className="flex justify-between text-sm font-medium">
										<span>Progress</span>
										<span>{progress}%</span>
									</div>
									<Progress value={progress} className="h-3 rounded-full" />
									<p className="text-center text-sm text-muted-foreground animate-pulse">{progressMessage}</p>
								</div>
							)}

							{error && (
								<div className="bg-red-50 text-red-600 p-4 rounded-xl text-center font-medium border border-red-100">
									{error}
								</div>
							)}

							{downloadUrl && (
								<div className="text-center pt-4 animate-in zoom-in duration-300">
									<Button asChild size="lg" className="h-16 px-8 text-xl rounded-full bg-green-500 hover:bg-green-600 shadow-xl text-white">
										<a href={downloadUrl} download={filename ?? undefined} onClick={(e) => { e.stopPropagation(); }}>
											📥 Download My Book
										</a>
									</Button>
								</div>
							)}
						</form>
					</div>
				</div>
			</section>
		</main>
	);
}
