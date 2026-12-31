import { loadState, saveState } from "./savedState.mjs";

const fileName = "results.json";

let state = loadState(fileName, { beatme: [], record: [] });

function save(overlay, results) {
  const newState = { ...state, [overlay]: results };
  saveState(fileName, newState);
  state = newState;
}

function getResults(overlay) {
  if (!Object.hasOwn(state, overlay))
    throw new Error("Only beatme and record keep score.");
  return state[overlay];
}

export function addResult(overlay, result) {
  save(overlay, [...getResults(overlay), result]);
}

export function undoLastResult(overlay) {
  save(overlay, getResults(overlay).slice(0, -1));
}

export function startOver(overlay) {
  save(overlay, []);
}

export function getScore(overlay) {
  const results = getResults(overlay);
  const wins = results.filter((result) => result === "win").length;
  const losses = results.length - wins;

  const lastResult = results.at(-1) ?? null;
  let streak = 0;
  for (const result of results.toReversed()) {
    if (result !== lastResult) break;
    streak++;
  }

  return { wins, losses, lastResult, streak };
}
