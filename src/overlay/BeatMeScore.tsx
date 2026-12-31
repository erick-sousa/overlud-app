import type { BeatMeText, Score } from "../shared/types";
import Pill from "./Pill";
import ScoreLine from "./ScoreLine";
import Streak from "./Streak";

export default function BeatMeScore({
  score,
  text,
}: {
  score: Score;
  text: BeatMeText;
}) {
  return (
    <>
      {text.title && (
        <p className="mx-3 mb-2 truncate text-3xl text-shadow-sm">
          {text.title}
        </p>
      )}
      <ScoreLine score={score} left={text.left} right={text.right} />
      <div className="mt-2">
        <Pill>
          <p>
            Paid <span className="font-bold">${score.losses * text.prize}</span>
          </p>
          <Streak score={score} />
        </Pill>
      </div>
    </>
  );
}
