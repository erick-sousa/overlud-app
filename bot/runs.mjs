import { loadState, saveState } from "./savedState.mjs";

const fileName = "runs.json";

let runs = loadState(fileName, []);

export function addRun(gameNumber) {
  const newRuns = [...runs, gameNumber];
  saveState(fileName, newRuns);
  runs = newRuns;
}

export function getStats() {
  if (runs.length === 0) return null;

  const total = runs.reduce((sum, game) => sum + game, 0);
  return {
    best: Math.max(...runs),
    average: total / runs.length,
    last: runs.at(-1),
  };
}
