"use client";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/lib/projects";

const scenarios: Record<string, [string, string, string][]> = {
  story: [
    [
      "I have a first draft",
      "Editorial support",
      "Start with a sample chapter and the questions you want an editor to answer.",
    ],
    [
      "My text is ready",
      "Book design",
      "Gather your final word count, trim size and cover references for the designer.",
    ],
    [
      "I’m ready to publish",
      "Publishing support",
      "List the formats you want to release and where readers should find them.",
    ],
  ],
  bookforge: [
    [
      "Print",
      "A physical edition",
      "Include trim size, page count, cover finish and whether you need distribution.",
    ],
    [
      "Ebook",
      "A digital edition",
      "Identify reading platforms, images and any formatting that needs special care.",
    ],
    [
      "Both",
      "Two editions, one brief",
      "Plan the print layout and digital conversion together so the cover and type feel consistent.",
    ],
  ],
  "edmund-katso": [
    [
      "Read digitally",
      "The ebook route",
      "Choose a title in the catalogue and look for the direct ebook option.",
    ],
    [
      "Order a physical copy",
      "The paperback route",
      "Find the same title and follow the paperback option to Amazon.",
    ],
  ],
  "pj-ray": [
    [
      "Get to know the author",
      "Start with P.J. Ray",
      "The introduction gives personal context before readers explore the memoir.",
    ],
    [
      "Find the book",
      "Go to Living with Bipolar",
      "Readers who already know the story can follow the paperback link to Amazon.",
    ],
  ],
};
export function Reader({ p }: { p: Project }) {
  const [selected, pick] = useState(0);
  const choices = scenarios[p.slug];
  if (!choices) return null;
  const [, title, text] = choices[selected];
  return (
    <section className="reader split">
      <div>
        <div className="eyebrow">Interactive example</div>
        <h2>
          {p.slug === "story"
            ? "Where’s your manuscript?"
            : p.slug === "bookforge"
              ? "Which edition?"
              : "Choose a reading path"}
        </h2>
        <div className="filters">
          {choices.map(([label], i) => (
            <button
              key={label}
              aria-pressed={selected === i}
              onClick={() => pick(i)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite">
        <ArrowRight />
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </section>
  );
}
