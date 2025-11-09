"use client";

import clsx from "clsx";
import { useMemo, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

const greetings = [
  "Hello there!",
  "Hi, friend!",
  "Hey, traveler!",
  "Greetings, explorer!",
  "Welcome aboard!"
];

const facts = [
  "This micro-site was assembled in real-time by an autonomous agent.",
  "Every component here is tailored to feel warm, modern, and snappy.",
  "The gradient background is animated purely with CSS—no canvas trickery required.",
  "Tailwind CSS powers the design tokens you see across the layout."
];

export default function HomePage() {
  const [highlighted, setHighlighted] = useState(0);

  const greeting = useMemo(() => {
    return greetings[Math.floor(Math.random() * greetings.length)];
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6">
      <div className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl shadow-cyan-500/30 backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-purple-500/10 to-transparent" />
        <div className="relative z-10 grid gap-10 p-12 sm:p-16">
          <section className="grid gap-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-4 py-1 text-sm font-semibold text-cyan-200 ring-1 ring-inset ring-cyan-500/30">
              <Sparkles className="h-4 w-4" aria-hidden />
              Autonomous Hello
            </span>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
              {greeting} Let&apos;s make something stellar today.
            </h1>
            <p className="max-w-xl text-base text-white/80 sm:text-lg">
              This interactive welcome screen demonstrates how an agent can craft a delightful
              interface in seconds. Explore the curated highlights below or kick off your own
              agentic workflow straight away.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="https://nextjs.org/docs"
                className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-6 py-2 text-sm font-semibold text-night-950 transition hover:bg-cyan-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                Launch Next.js Docs
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <button
                type="button"
                onClick={() => setHighlighted((prev) => (prev + 1) % facts.length)}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-2 text-sm font-semibold text-white transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                Shuffle Insight
              </button>
            </div>
          </section>
          <section className="grid gap-4">
            <h2 className="text-lg font-semibold text-white/90 sm:text-xl">Agent Highlights</h2>
            <ul className="grid gap-3 text-sm text-white/70 sm:grid-cols-2 sm:text-base">
              {facts.map((fact, idx) => {
                const isActive = idx === highlighted;
                return (
                  <li
                    key={fact}
                    className={clsx(
                      "rounded-2xl border p-4 transition-all",
                      isActive ? "border-white/30 bg-white/10" : "border-white/10 bg-white/5"
                    )}
                  >
                    <span className="font-semibold text-white">{idx + 1 < 10 ? `0${idx + 1}` : idx + 1}</span>
                    <p className="mt-2 leading-relaxed">{fact}</p>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
