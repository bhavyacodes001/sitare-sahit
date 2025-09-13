"use client";

import * as React from "react";
import Button from "@/components/ui/Button";

type ColorOption = {
  name: string;
  color: string;
  textColor: string;
};

const OPTIONS: ColorOption[] = [
  { name: "red", color: "#ef4444", textColor: "#ffffff" },
  { name: "blue", color: "#3b82f6", textColor: "#ffffff" },
  { name: "green", color: "#22c55e", textColor: "#062a12" },
  { name: "yellow", color: "#eab308", textColor: "#1a1500" },
];

export default function ColorMatch() {
  const [targetIndex, setTargetIndex] = React.useState<number>(() => Math.floor(Math.random() * OPTIONS.length));
  const [score, setScore] = React.useState<number>(0);
  const [message, setMessage] = React.useState<string>("");

  function nextRound() {
    const next = Math.floor(Math.random() * OPTIONS.length);
    setTargetIndex(next);
  }

  function handlePick(pickIndex: number) {
    const isCorrect = pickIndex === targetIndex;
    if (isCorrect) {
      setScore((s) => s + 1);
      setMessage("Great job!");
      setTimeout(() => setMessage(""), 900);
      nextRound();
    } else {
      setMessage("Try again");
      setTimeout(() => setMessage(""), 900);
    }
  }

  const target = OPTIONS[targetIndex];

  return (
    <section aria-labelledby="color-match-heading" className="w-full">
      <h2 id="color-match-heading" className="text-2xl font-bold mb-4">
        Color Match
      </h2>
      <div className="mb-6">
        <p className="text-lg">Tap the color: <strong className="capitalize">{target.name}</strong></p>
        <div
          aria-hidden
          className="mt-3 h-16 w-16 rounded-full border border-black/10 dark:border-white/10"
          style={{ backgroundColor: target.color }}
        />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {OPTIONS.map((opt, idx) => (
          <Button
            key={opt.name}
            aria-label={`${opt.name} color`}
            onClick={() => handlePick(idx)}
            className="h-20 text-xl font-bold"
            style={{ backgroundColor: opt.color, color: opt.textColor }}
          >
            {opt.name}
          </Button>
        ))}
      </div>
      <div aria-live="polite" className="mt-6 text-lg min-h-7">
        {message && <span>{message}</span>}
      </div>
      <div className="mt-2 text-base">Score: {score}</div>
    </section>
  );
}


