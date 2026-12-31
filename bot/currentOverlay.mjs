import { loadState, saveState } from "./savedState.mjs";

const overlayNames = ["gauntlet", "beatme", "record", "off"];
const fileName = "overlay.json";

let state = loadState(fileName, { overlay: "gauntlet" });

export function getOverlay() {
  return state.overlay;
}

export function setOverlay(overlay) {
  if (!overlayNames.includes(overlay)) {
    throw new Error(`Pick one of these overlays: ${overlayNames.join(", ")}`);
  }
  const newState = { overlay };
  saveState(fileName, newState);
  state = newState;
}
