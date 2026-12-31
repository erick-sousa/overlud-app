import { useState } from "react";
import type { SubmitEvent } from "react";

import sendToBot from "./sendToBot";
import type { Game } from "../shared/types";
import Button from "./Button";
import PicturePicker from "./PicturePicker";

const maxGames = 10;
const maxNameLength = 40;

export default function GamesForm({
  games,
  current,
  onSaved,
}: {
  games: Game[];
  current: number;
  onSaved: () => Promise<void>;
}) {
  const [editedGames, setEditedGames] = useState<Game[] | null>(null);
  const [gamesBeforeEdit, setGamesBeforeEdit] = useState(games);
  const [message, setMessage] = useState("");

  const shownGames = editedGames ?? games;

  function edit(newGames: Game[]) {
    if (!editedGames) setGamesBeforeEdit(games);
    setEditedGames(newGames);
    setMessage("");
  }

  function changeGame(position: number, change: Partial<Game>) {
    edit(
      shownGames.map((game, i) =>
        i === position ? { ...game, ...change } : game,
      ),
    );
  }

  function removeGame(position: number) {
    edit(shownGames.filter((_, i) => i !== position));
  }

  function moveGame(from: number, to: number) {
    const newGames = [...shownGames];
    const [game] = newGames.splice(from, 1);
    newGames.splice(to, 0, game!);
    edit(newGames);
  }

  function undo() {
    setEditedGames(null);
    setMessage("");
  }

  async function playGame(position: number) {
    const error = await sendToBot("current-game", { current: position });
    if (!error) await onSaved();
    setMessage(error ?? "");
  }

  async function save(event: SubmitEvent) {
    event.preventDefault();
    if (JSON.stringify(games) !== JSON.stringify(gamesBeforeEdit)) {
      setMessage(
        "The list changed while you were editing. Undo your changes and try again.",
      );
      return;
    }

    const error = await sendToBot("games", { games: editedGames });
    if (!error) {
      await onSaved();
      setEditedGames(null);
    }
    setMessage(error ?? "Saved");
  }

  return (
    <form onSubmit={save} className="flex flex-col gap-3">
      <h2 className="text-xl font-bold">Games</h2>
      <ol className="flex flex-col gap-2">
        {shownGames.map((game, i) => (
          <li
            key={i}
            className="grid grid-cols-[1.5rem_5rem_2.5rem_1fr_auto_auto_auto] items-center gap-2"
          >
            <span className="text-right">{i + 1}</span>
            {i === current ? (
              <p className="rounded-md bg-white py-2 text-center font-bold text-black">
                Playing
              </p>
            ) : (
              <Button
                aria-label={`Play game ${i + 1}`}
                disabled={editedGames !== null}
                onClick={() => playGame(i)}
              >
                Play
              </Button>
            )}
            <PicturePicker
              label={`Picture for game ${i + 1}`}
              icon={game.icon}
              onPick={(icon) => changeGame(i, { icon })}
              onError={setMessage}
            />
            <input
              aria-label={`Name of game ${i + 1}`}
              value={game.name}
              maxLength={maxNameLength}
              onChange={(event) => changeGame(i, { name: event.target.value })}
              className="min-w-0 rounded-md bg-neutral-800 px-3 py-2"
            />
            <Button
              aria-label={`Move game ${i + 1} up`}
              disabled={i === 0}
              onClick={() => moveGame(i, i - 1)}
            >
              ↑
            </Button>
            <Button
              aria-label={`Move game ${i + 1} down`}
              disabled={i === shownGames.length - 1}
              onClick={() => moveGame(i, i + 1)}
            >
              ↓
            </Button>
            <Button
              aria-label={`Remove game ${i + 1}`}
              onClick={() => removeGame(i)}
            >
              ✕
            </Button>
          </li>
        ))}
      </ol>
      <div className="flex gap-2">
        <Button type="submit" disabled={!editedGames}>
          Save games
        </Button>
        <Button disabled={!editedGames} onClick={undo}>
          Undo changes
        </Button>
        <Button
          disabled={shownGames.length >= maxGames}
          onClick={() => edit([...shownGames, { name: "", icon: "" }])}
        >
          Add game
        </Button>
      </div>
      <p role="status">{message}</p>
    </form>
  );
}
