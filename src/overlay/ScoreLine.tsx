import type { Score } from "../shared/types";

export default function ScoreLine({
  score,
  left,
  right,
}: {
  score: Score;
  left: string;
  right: string;
}) {
  return (
    <div className="grid h-12 grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-full bg-black/80 px-5 text-xl">
      <p className="truncate">{left}</p>
      <p className="text-3xl font-bold tabular-nums">
        {score.wins} - {score.losses}
      </p>
      <p className="truncate text-right">{right}</p>
    </div>
  );
}
