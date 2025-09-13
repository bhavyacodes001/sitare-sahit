"use client";

import * as React from "react";
import Link from "next/link";
import { games as allGames, type GameCategory } from "@/data/games";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export default function GamesGrid() {
  const [category, setCategory] = React.useState<GameCategory | "all">("all");
  const [difficulty, setDifficulty] = React.useState<"all" | "easy" | "medium" | "hard">("all");
  const [query, setQuery] = React.useState<string>("");

  const games = React.useMemo(() => {
    return allGames.filter((g) => {
      if (category !== "all" && g.category !== category) return false;
      if (difficulty !== "all" && g.difficulty !== difficulty) return false;
      if (query && !g.title.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [category, difficulty, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-3 sm:items-end">
        <div className="flex flex-col gap-1">
          <label htmlFor="category" className="text-sm font-medium">Category</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value as GameCategory | "all")}
            className="h-11 rounded-xl border px-3 bg-white dark:bg-zinc-900"
          >
            <option value="all">All</option>
            <option value="communication">Communication</option>
            <option value="sensory">Sensory</option>
            <option value="motor">Motor</option>
            <option value="cognition">Cognition</option>
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="difficulty" className="text-sm font-medium">Difficulty</label>
          <select
            id="difficulty"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as "all" | "easy" | "medium" | "hard")}
            className="h-11 rounded-xl border px-3 bg-white dark:bg-zinc-900"
          >
            <option value="all">All</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>
        <div className="flex-1 flex flex-col gap-1">
          <label htmlFor="search" className="text-sm font-medium">Search</label>
          <input
            id="search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search games..."
            className="h-11 rounded-xl border px-3 bg-white dark:bg-zinc-900"
          />
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => { setCategory("all"); setDifficulty("all"); setQuery(""); }}>Reset</Button>
          <a href="/api/games" className="self-end h-11 inline-flex items-center underline">API</a>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map((g) => (
          <Card key={g.id}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span aria-hidden>{g.icon}</span>
                {g.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 dark:text-gray-300 mb-4">{g.description}</p>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span className="capitalize">{g.category}</span>
                <span>•</span>
                <span className="capitalize">{g.difficulty}</span>
              </div>
              <div className="mt-4">
                <Link href={`/games/${g.slug}`}>
                  <Button variant="secondary">Play</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
        {games.length === 0 && (
          <p className="text-gray-600 dark:text-gray-300">No games match your filters.</p>
        )}
      </div>
    </div>
  );
}


