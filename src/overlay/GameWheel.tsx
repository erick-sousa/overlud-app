import type { Game } from "../shared/types";
import WheelEntry from "./WheelEntry";

export default function GameWheel({
  games,
  current,
}: {
  games: Game[];
  current: number;
}) {
  return (
    <div className="relative h-28 perspective-near">
      {games.map((game, i) => (
        <WheelEntry
          key={game.name}
          game={game}
          position={`${i + 1}/${games.length}`}
          gamesAway={i - current}
        />
      ))}
    </div>
  );
}
