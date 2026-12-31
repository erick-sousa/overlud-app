import type { Score } from "../shared/types";

export default function Streak({ score }: { score: Score }) {
  if (score.streak < 2) return null;

  return (
    <p className="shrink-0">
      {score.lastResult === "win" ? "Won" : "Lost"}{" "}
      <span className="font-bold">{score.streak}</span> in a row
    </p>
  );
}
