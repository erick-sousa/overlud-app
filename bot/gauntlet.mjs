import { checkCurrentGame, checkGames, checkRun } from "./checkSettings.mjs";
import { rememberGames } from "./pastGames.mjs";
import { loadState, saveState } from "./savedState.mjs";

const fileName = "gauntlet.json";

const startingState = {
  run: 1,
  current: 0,
  games: [
    { name: "Chess", icon: "" },
    { name: "GeoGuessr", icon: "" },
    { name: "Minecraft", icon: "" },
    { name: "Rivals of Aether II", icon: "" },
    { name: "Rocket League", icon: "" },
    { name: "Super Smash Bros. Melee", icon: "" },
    { name: "Puffer Party", icon: "" },
    { name: "Counter-Strike 2", icon: "" },
    { name: "Fall Guys", icon: "" },
    { name: "Tetris", icon: "" },
  ],
};

let state = loadState(fileName, startingState);

rememberGames(state.games);

function save(changes) {
  const newState = { ...state, ...changes };
  saveState(fileName, newState);
  state = newState;
}

export function getGauntlet() {
  return state;
}

export function nextGame() {
  if (state.current >= state.games.length - 1) return false;
  save({ current: state.current + 1 });
  return true;
}

export function previousGame() {
  if (state.current === 0) return false;
  save({ current: state.current - 1 });
  return true;
}

export function switchToGame(name) {
  if (!name) return false;

  const search = name.toLowerCase();
  const names = state.games.map((game) => game.name.toLowerCase());
  let newPosition = names.indexOf(search, state.current);
  if (newPosition === -1) {
    newPosition = names.findIndex(
      (gameName, i) => i >= state.current && gameName.startsWith(search),
    );
  }
  if (newPosition === -1) return false;

  const games = [...state.games];
  games[state.current] = state.games[newPosition];
  games[newPosition] = state.games[state.current];
  save({ games });
  return true;
}

export function startNextRun() {
  save({ run: state.run + 1, current: 0 });
}

export function setRun(run) {
  checkRun(run);
  save({ run });
}

export function setCurrentGame(current) {
  checkCurrentGame(current, state.games);
  save({ current });
}

export function setGames(newGames) {
  const games = checkGames(newGames, state.current);
  save({ games });
  rememberGames(games);
}
