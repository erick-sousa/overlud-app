import { loadState, saveState } from "./savedState.mjs";

const fileName = "past-games.json";
const maxPastGames = 50;

let pastGames = loadState(fileName, []);

export function getPastGames() {
  return pastGames;
}

function isSameGame(a, b) {
  return a.name.toLowerCase() === b.name.toLowerCase();
}

function addOldIcon(game) {
  const oldGame = pastGames.find((pastGame) => isSameGame(pastGame, game));
  return { ...game, icon: game.icon || oldGame?.icon || "" };
}

export function rememberGames(games) {
  const otherGames = pastGames.filter(
    (pastGame) => !games.some((game) => isSameGame(game, pastGame)),
  );
  const newPastGames = [...games.map(addOldIcon), ...otherGames].slice(
    0,
    maxPastGames,
  );
  saveState(fileName, newPastGames);
  pastGames = newPastGames;
}
