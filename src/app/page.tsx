import Image from "next/image";
import { ArrowRight, BrainCircuit, FileText, Target } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import AuthButton from "@/components/auth-button";
import Logo from "@/components/logo";
import Link from "next/link";

const features = [
  {
    name: "Upload Anything",
    description:
      "Snap a photo of your textbook, handwritten notes, or any study material.",
    icon: FileText,
    image: PlaceHolderImages[1],
  },
  {
    name: "AI-Powered Quizzes",
    description:
      "Our AI analyzes the content and generates relevant multiple-choice questions in seconds.",
    icon: BrainCircuit,
    image: PlaceHolderImages[2],
  },
  {
    name: "Track Your Progress",
    description:
      "Review your scores, track your performance over time, and identify areas for improvement.",
    icon: Target,
    image: PlaceHolderImages[3],
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <Logo />
          <AuthButton />
        </div>
      </header>
      <main className="flex-grow">
        <section className="relative py-20 sm:py-28 lg:py-32">
          <div className="absolute inset-0 -z-10">
            <Image
              src={PlaceHolderImages[0].imageUrl}
              alt={PlaceHolderImages[0].description}
              fill
              priority
              className="object-cover"
              data-ai-hint={PlaceHolderImages[0].imageHint}
            />
            <div className="absolute inset-0 bg-background/60 backdrop-blur-sm"></div>
          </div>
          <div className="container mx-auto px-4 text-center">
            <div className="mx-auto max-w-3xl">
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl font-headline">
                Turn Any Study Page into a Quiz, Instantly.
              </h1>
              <p className="mt-6 text-lg leading-8 text-foreground/80">
                Stop just reading. Start practicing. ExamAI uses artificial
                intelligence to create exam-oriented quizzes from your own study
                materials.
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Link href="/login">
                    Start for Free <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="py-20 sm:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
                Your Personal AI Study Assistant
              </h2>
              <p className="mt-4 text-lg text-foreground/70">
                Focus on learning, not on creating practice tests.
              </p>
            </div>
            <div className="mt-16 grid grid-cols-1 gap-y-12 md:grid-cols-3 md:gap-x-8 lg:gap-x-12">
              {features.map((feature) => (
                <div key={feature.name} className="flex flex-col text-center items-center">
                  <div className="relative h-48 w-full overflow-hidden rounded-lg">
                     <Image
                        src={feature.image.imageUrl}
                        alt={feature.image.description}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 33vw"
                        data-ai-hint={feature.image.imageHint}
                      />
                  </div>
                  <feature.icon className="mt-6 h-10 w-10 text-primary" />
                  <h3 className="mt-4 text-xl font-semibold text-foreground font-headline">{feature.name}</h3>
                  <p className="mt-2 text-base text-foreground/70">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-card border-t">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} ExamAI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
