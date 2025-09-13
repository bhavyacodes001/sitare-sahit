export type GameCategory = "communication" | "sensory" | "motor" | "cognition";

export interface GameInfo {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: GameCategory;
  difficulty: "easy" | "medium" | "hard";
  icon?: string;
}

export const games: GameInfo[] = [
  {
    id: "color-match",
    slug: "color-match",
    title: "Color Match",
    description: "Tap the color that matches the prompt. Large buttons, clear feedback.",
    category: "cognition",
    difficulty: "easy",
    icon: "🎨",
  },
  {
    id: "emotion-cards",
    slug: "emotion-cards",
    title: "Emotion Cards",
    description: "Match faces to emotions with simple visuals and voice prompts.",
    category: "communication",
    difficulty: "easy",
    icon: "😊",
  },
  {
    id: "pattern-tap",
    slug: "pattern-tap",
    title: "Pattern Tap",
    description: "Tap a short sequence in order. Builds working memory.",
    category: "cognition",
    difficulty: "medium",
    icon: "🔷",
  },
  {
    id: "calm-bubbles",
    slug: "calm-bubbles",
    title: "Calm Bubbles",
    description: "Pop bubbles slowly with haptic/visual feedback for regulation.",
    category: "sensory",
    difficulty: "easy",
    icon: "🫧",
  },
  {
    id: "trace-shapes",
    slug: "trace-shapes",
    title: "Trace Shapes",
    description: "Follow the path to trace shapes. Great for fine motor control.",
    category: "motor",
    difficulty: "medium",
    icon: "✏️",
  },
  {
    id: "voice-requests",
    slug: "voice-requests",
    title: "Voice Requests",
    description: "Practice requesting items with simple choices and prompts.",
    category: "communication",
    difficulty: "medium",
    icon: "🎤",
  },
];

export function getGameBySlug(slug: string): GameInfo | undefined {
  return games.find((g) => g.slug === slug);
}


