import { ChatClient } from "@twurple/chat";
import { channel } from "./channel.mjs";
import { getOverlay, setOverlay } from "./currentOverlay.mjs";
import {
  getGauntlet,
  nextGame,
  previousGame,
  startNextRun,
  switchToGame,
} from "./gauntlet.mjs";
import { addResult, getScore, undoLastResult } from "./results.mjs";
import { addRun } from "./runs.mjs";
import { startServer } from "./server.mjs";

const chat = new ChatClient({ channels: [channel] });

chat.onMessage((channelName, userName, text, message) => {
  if (!text.startsWith("!") || isFromAnotherChannel(message) || !isMod(message))
    return;
  const [command, ...words] = text.slice(1).trim().split(/\s+/);

  try {
    switch (command.toLowerCase()) {
      case "overlay":
        return onOverlay(words);
      case "next":
        return onNext();
      case "back":
        return onBack();
      case "game":
        return onGame(words.join(" "));
      case "dead":
        return onDead();
      case "win":
        return onResult("win");
      case "loss":
        return onResult("loss");
      case "undo":
        return onUndo();
      default:
        console.log("Unknown command:", command);
    }
  } catch (error) {
    console.log("Command failed:", error.message);
  }
});

// For Shared Chat
function isFromAnotherChannel({ channelId, sourceChannelId }) {
  return sourceChannelId && sourceChannelId !== channelId;
}

function isMod({ userInfo }) {
  return userInfo.isMod || userInfo.isBroadcaster;
}

function logCurrentGame() {
  const { run, current, games } = getGauntlet();
  console.log(`Run ${run}, game ${current + 1}: ${games[current].name}`);
}

function onNext() {
  if (!nextGame()) console.log("Already on the last game");
  logCurrentGame();
}

function onBack() {
  if (!previousGame()) console.log("Already on the first game");
  logCurrentGame();
}

function onGame(name) {
  if (!switchToGame(name))
    console.log("No unplayed game starts with that name");
  logCurrentGame();
}

function onDead() {
  addRun(getGauntlet().current + 1);
  startNextRun();
  logCurrentGame();
}

function logScore(overlay) {
  const { wins, losses } = getScore(overlay);
  console.log(`Score for ${overlay}: ${wins} - ${losses}`);
}

function onResult(result) {
  const overlay = getOverlay();
  addResult(overlay, result);
  logScore(overlay);
}

function onUndo() {
  const overlay = getOverlay();
  undoLastResult(overlay);
  logScore(overlay);
}

function onOverlay(words) {
  setOverlay(words.join("").toLowerCase());
  console.log("Overlay on screen:", getOverlay());
}

startServer();
chat.connect();
