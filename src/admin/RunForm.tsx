import { useState } from "react";
import type { SubmitEvent } from "react";

import sendToBot from "./sendToBot";
import Button from "./Button";

export default function RunForm({
  run,
  onSaved,
}: {
  run: number;
  onSaved: () => Promise<void>;
}) {
  const [editedRun, setEditedRun] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  async function save(event: SubmitEvent) {
    event.preventDefault();
    const error = await sendToBot("run", { run: Number(editedRun) });
    if (!error) {
      await onSaved();
      setEditedRun(null);
    }
    setMessage(error ?? "Saved");
  }

  function undo() {
    setEditedRun(null);
    setMessage("");
  }

  return (
    <form onSubmit={save} className="flex flex-col gap-3">
      <label htmlFor="run" className="text-xl font-bold">
        Run number
      </label>
      <div className="flex gap-2">
        <input
          id="run"
          type="number"
          min={1}
          value={editedRun ?? run}
          onChange={(event) => {
            setEditedRun(event.target.value);
            setMessage("");
          }}
          className="w-32 rounded-md bg-neutral-800 px-3 py-2"
        />
        <Button type="submit" disabled={editedRun === null}>
          Save run
        </Button>
        <Button disabled={editedRun === null} onClick={undo}>
          Undo changes
        </Button>
      </div>
      <p role="status">{message}</p>
    </form>
  );
}
