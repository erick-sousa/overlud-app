import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const folder = new URL("../saved/", import.meta.url);
mkdirSync(folder, { recursive: true });

function getFileUrl(fileName) {
  return new URL(fileName, folder);
}

export function loadState(fileName, startingState) {
  const file = getFileUrl(fileName);
  return existsSync(file)
    ? JSON.parse(readFileSync(file, "utf8"))
    : startingState;
}

export function saveState(fileName, state) {
  writeFileSync(getFileUrl(fileName), JSON.stringify(state, null, 2));
}
