import Link from "next/link";
import { games } from "@/data/games";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="text-center space-y-4">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
          Learn new skills through play
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Accessible, sensory-friendly mini games designed for autistic learners and anyone who benefits from structured, calm interactions.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link href="/games">
            <Button size="lg">Explore games</Button>
          </Link>
          <a href="#about" className="text-base font-medium underline underline-offset-4">Learn more</a>
        </div>
      </section>

      <section aria-labelledby="featured-games" className="space-y-6">
        <h2 id="featured-games" className="text-2xl font-semibold">Featured games</h2>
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
                <Link href={`/games/${g.slug}`}>
                  <Button variant="secondary">Play</Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="about" className="space-y-3">
        <h2 className="text-2xl font-semibold">About Spectrum Skills</h2>
        <p className="text-gray-700 dark:text-gray-300 max-w-3xl">
          We prioritize clear visuals, generous spacing, large touch targets, and calm feedback. This is an evolving space where we will add more skill-building games for communication, motor planning, sensory regulation, and cognitive flexibility.
        </p>
      </section>
    </div>
  );
}
