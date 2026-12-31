import { useState } from "react";
import type { SubmitEvent } from "react";

import sendToBot from "./sendToBot";
import type { OverlayText, ScoreName } from "../shared/types";
import Button from "./Button";

const maxTitleLength = 24;
const maxSideLength = 12;

const inputStyle = "w-full rounded-md bg-neutral-800 px-3 py-2";

export default function TextForm({
  name,
  text,
  onSaved,
}: {
  name: ScoreName;
  text: OverlayText;
  onSaved: () => Promise<void>;
}) {
  const [editedText, setEditedText] = useState<OverlayText | null>(null);
  const [message, setMessage] = useState("");

  const shownText = editedText ?? text;

  function edit(change: Partial<OverlayText>) {
    setEditedText({ ...shownText, ...change });
    setMessage("");
  }

  function undo() {
    setEditedText(null);
    setMessage("");
  }

  async function save(event: SubmitEvent) {
    event.preventDefault();
    const error = await sendToBot("text", {
      overlay: name,
      text: editedText,
    });
    if (!error) {
      await onSaved();
      setEditedText(null);
    }
    setMessage(error ?? "Saved");
  }

  return (
    <form onSubmit={save} className="flex flex-col gap-3">
      <h2 className="text-xl font-bold">Text</h2>
      <label>
        Title (optional)
        <input
          value={shownText.title}
          maxLength={maxTitleLength}
          onChange={(event) => edit({ title: event.target.value })}
          className={inputStyle}
        />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label>
          Left of the score
          <input
            value={shownText.left}
            maxLength={maxSideLength}
            onChange={(event) => edit({ left: event.target.value })}
            className={inputStyle}
          />
        </label>
        <label>
          Right of the score
          <input
            value={shownText.right}
            maxLength={maxSideLength}
            onChange={(event) => edit({ right: event.target.value })}
            className={inputStyle}
          />
        </label>
      </div>
      {shownText.prize !== undefined && (
        <label>
          Prize for each loss, in dollars
          <input
            type="number"
            min={1}
            value={shownText.prize || ""}
            onChange={(event) => edit({ prize: Number(event.target.value) })}
            className={inputStyle}
          />
        </label>
      )}
      <div className="flex gap-2">
        <Button type="submit" disabled={!editedText}>
          Save text
        </Button>
        <Button disabled={!editedText} onClick={undo}>
          Undo changes
        </Button>
      </div>
      <p role="status">{message}</p>
    </form>
  );
}
