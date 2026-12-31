import { useLayoutEffect, useRef, useState } from "react";

import GameIcon from "../shared/GameIcon";
import type { Game } from "../shared/types";

const maxNameLength = 40;

const optionStyle =
  "flex w-full items-center gap-2 px-3 py-1 text-left hover:bg-neutral-600";

export default function GameNameInput({
  label,
  name,
  pastGames,
  onChange,
}: {
  label: string;
  name: string;
  pastGames: Game[];
  onChange: (change: Partial<Game>) => void;
}) {
  const isNew = name === "";
  const [isOpen, setIsOpen] = useState(isNew);
  const [opensUp, setOpensUp] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  useLayoutEffect(() => {
    if (!isOpen) return;
    const { top } = input.current!.getBoundingClientRect();
    setOpensUp(top > window.innerHeight / 2);
  }, [isOpen]);

  function pick(game: Game) {
    onChange(game);
    setIsOpen(false);
    input.current?.focus();
  }

  return (
    <div
      className="relative min-w-0"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setIsOpen(false);
        if (event.key === "ArrowDown") setIsOpen(true);
      }}
    >
      <input
        ref={input}
        aria-label={label}
        placeholder="Type a name"
        autoFocus={isNew}
        autoComplete="off"
        value={name}
        maxLength={maxNameLength}
        onClick={() => setIsOpen(true)}
        onChange={(event) => {
          onChange({ name: event.target.value });
          setIsOpen(false);
        }}
        className="w-full rounded-md bg-neutral-800 px-3 py-2"
      />
      {isOpen && (
        <ul
          // Keeps the list open for the click
          onMouseDown={(event) => event.preventDefault()}
          className={`absolute inset-x-0 z-10 my-1 max-h-[40vh] overflow-y-auto rounded-md bg-neutral-700 py-1 shadow-lg empty:hidden ${opensUp ? "bottom-full" : "top-full"}`}
        >
          {name !== "" && (
            <li>
              <button
                type="button"
                onClick={() => pick({ name: "", icon: "" })}
                className={optionStyle}
              >
                Clear
              </button>
            </li>
          )}
          {pastGames.map((game) => (
            <li key={game.name}>
              <button
                type="button"
                onClick={() => pick(game)}
                className={optionStyle}
              >
                <GameIcon icon={game.icon} />
                <span className="truncate">{game.name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
