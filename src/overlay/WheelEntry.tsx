import type { Game } from "../shared/types";
import GameIcon from "../shared/GameIcon";

function getRotation(gamesAway: number) {
  if (gamesAway < -1) return "rotate-x-90";
  if (gamesAway === -1) return "rotate-x-45";
  if (gamesAway === 0) return "rotate-x-0";
  if (gamesAway === 1) return "-rotate-x-45";
  return "-rotate-x-90";
}

const turningStyle =
  "origin-[50%_50%_-52px] transition duration-500 backface-hidden";

export default function WheelEntry({
  game,
  position,
  gamesAway,
}: {
  game: Game;
  position: string;
  gamesAway: number;
}) {
  const nameSize = game.name.length > 14 ? "text-lg" : "text-2xl";

  return (
    <div
      className={`${turningStyle} ${getRotation(gamesAway)} absolute inset-x-0 top-9 flex h-10 items-center gap-2 rounded-full bg-black/80 pr-3 font-medium`}
    >
      <GameIcon icon={game.icon} />
      <span className={`grow truncate text-center ${nameSize}`}>
        {game.name}
      </span>
      <span className="text-2xl diagonal-fractions">{position}</span>
    </div>
  );
}
