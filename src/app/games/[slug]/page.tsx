import { notFound } from "next/navigation";
import { getGameBySlug } from "@/data/games";
import dynamic from "next/dynamic";

export default function GamePage({ params }: { params: { slug: string } }) {
  const game = getGameBySlug(params.slug);
  if (!game) return notFound();

  const GameComponent = dynamic(async () => {
    if (game.slug === "color-match") {
      const mod = await import("@/games/ColorMatch");
      return mod.default;
    }
    return () => null;
  }, { ssr: false });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">{game.title}</h1>
      <p className="text-gray-700 dark:text-gray-300">{game.description}</p>
      <GameComponent />
    </div>
  );
}


