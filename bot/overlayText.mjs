import { checkText } from "./checkSettings.mjs";
import { loadState, saveState } from "./savedState.mjs";

const fileName = "text.json";

const startingState = {
  beatme: {
    title: "Beat me, win $100",
    left: "Ludwig",
    right: "Viewers",
    prize: 100,
  },
  record: { title: "", left: "Won", right: "Lost" },
};

let state = loadState(fileName, startingState);

export function getText() {
  return state;
}

export function setText(overlay, text) {
  const newState = { ...state, [overlay]: checkText(overlay, text) };
  saveState(fileName, newState);
  state = newState;
}
