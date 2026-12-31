import type { OverlayText, Score } from "../shared/types";
import ScoreLine from "./ScoreLine";
import Streak from "./Streak";

export default function MatchRecord({
  score,
  text,
}: {
  score: Score;
  text: OverlayText;
}) {
  return (
    <>
      <div className="mb-2 flex items-baseline justify-between gap-3 px-3 text-xl text-shadow-sm">
        <p className="truncate text-3xl">{text.title}</p>
        <Streak score={score} />
      </div>
      <ScoreLine score={score} left={text.left} right={text.right} />
    </>
  );
}
