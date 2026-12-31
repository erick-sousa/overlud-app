import type { ChangeEvent } from "react";

import makeIcon from "./makeIcon";
import GameIcon from "../shared/GameIcon";

export default function PicturePicker({
  label,
  icon,
  onPick,
  onError,
}: {
  label: string;
  icon: string;
  onPick: (icon: string) => void;
  onError: (message: string) => void;
}) {
  async function pick(event: ChangeEvent<HTMLInputElement>) {
    const input = event.target;
    const file = input.files?.[0];
    if (!file) return;

    try {
      onPick(await makeIcon(file));
    } catch {
      onError("That file isn't a picture this page can open.");
    }
    input.value = ""; // so they can pick the same file again
  }

  return (
    <label className="cursor-pointer rounded-full bg-neutral-700 focus-within:outline-2 hover:bg-neutral-600">
      <input
        type="file"
        accept="image/*"
        aria-label={label}
        onChange={pick}
        className="sr-only"
      />
      <GameIcon icon={icon} />
    </label>
  );
}
