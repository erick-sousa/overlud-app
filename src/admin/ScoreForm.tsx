import { useState } from "react";

import sendToBot from "./sendToBot";
import type { Result, Score, ScoreName } from "../shared/types";
import Button from "./Button";

export default function ScoreForm({
  name,
  score,
  onSaved,
}: {
  name: ScoreName;
  score: Score;
  onSaved: () => Promise<void>;
}) {
  const [message, setMessage] = useState("");
  const isEmpty = score.wins + score.losses === 0;

  async function change(
    action: "add" | "undo" | "start-over",
    result?: Result,
  ) {
    const error = await sendToBot(`results/${action}`, {
      overlay: name,
      result,
    });
    if (!error) await onSaved();
    setMessage(error ?? "");
  }

  function startOver() {
    if (confirm("Set the score back to 0 - 0?")) change("start-over");
  }

  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-xl font-bold">Score</h2>
      <p className="text-2xl tabular-nums">
        {score.wins} won, {score.losses} lost
      </p>
      <div className="flex gap-2">
        <Button onClick={() => change("add", "win")}>Add win</Button>
        <Button onClick={() => change("add", "loss")}>Add loss</Button>
        <Button disabled={isEmpty} onClick={() => change("undo")}>
          Undo last result
        </Button>
        <Button disabled={isEmpty} onClick={startOver}>
          Start over
        </Button>
      </div>
      <p role="status">{message}</p>
    </section>
  );
}
