import { createServer } from "node:http";
import { json } from "node:stream/consumers";
import sirv from "sirv";
import { getOverlay, setOverlay } from "./currentOverlay.mjs";
import { getGauntlet, setCurrentGame, setGames, setRun } from "./gauntlet.mjs";
import {
  getAdminName,
  handleLogin,
  handleSignOut,
  port,
  siteUrl,
} from "./login.mjs";
import { getText, setText } from "./overlayText.mjs";
import { getPastGames } from "./pastGames.mjs";
import { addResult, getScore, startOver, undoLastResult } from "./results.mjs";
import { getStats } from "./runs.mjs";
import { keepCheckingSessions } from "./sessions.mjs";

const pages = sirv("dist", { dev: true });

const ourOrigins = [siteUrl, "http://localhost:5173"];

function isFromOurPage(request) {
  return ourOrigins.includes(request.headers.origin);
}

// Anyone can read this
function getPageState(request) {
  return {
    signedInAs: getAdminName(request),
    overlay: getOverlay(),
    gauntlet: { ...getGauntlet(), stats: getStats() },
    beatme: getScore("beatme"),
    record: getScore("record"),
    text: getText(),
  };
}

function sendJson(response, data) {
  response.setHeader("Content-Type", "application/json");
  response.setHeader("Cache-Control", "no-store");
  response.end(JSON.stringify(data));
}

async function handleAdminAction(request, response) {
  try {
    if (!isFromOurPage(request))
      throw new Error("Only the admin page can change settings.");
    if (!getAdminName(request))
      throw new Error("You're signed out. Sign in again.");

    const settings = await json(request);
    if (request.url === "/api/overlay") setOverlay(settings.overlay);
    else if (request.url === "/api/run") setRun(settings.run);
    else if (request.url === "/api/current-game")
      setCurrentGame(settings.current);
    else if (request.url === "/api/games") setGames(settings.games);
    else if (request.url === "/api/text")
      setText(settings.overlay, settings.text);
    else if (request.url === "/api/results/add")
      addResult(settings.overlay, settings.result);
    else if (request.url === "/api/results/undo")
      undoLastResult(settings.overlay);
    else if (request.url === "/api/results/start-over")
      startOver(settings.overlay);
    else if (request.url === "/api/sign-out") handleSignOut(request, response);
    else throw new Error("There's no setting with that name.");

    sendJson(response, {});
  } catch (error) {
    response.statusCode = 400;
    sendJson(response, { error: error.message });
  }
}

export function startServer() {
  keepCheckingSessions();

  const server = createServer((request, response) => {
    if (request.method === "POST") {
      handleAdminAction(request, response);
      return;
    }

    if (request.url === "/api/state") {
      sendJson(response, getPageState(request));
      return;
    }

    if (request.url === "/api/past-games") {
      sendJson(response, getPastGames());
      return;
    }

    if (handleLogin(request, response)) return;

    delete request.headers.range; // sirv crashes on bad ranges
    pages(request, response, () => {
      response.statusCode = 404;
      response.end("Not found. Did you run npm run build?");
    });
  });

  server.listen(port, "127.0.0.1", () => {
    console.log(`Overlay: http://127.0.0.1:${port}`);
    console.log(`Admin:   ${siteUrl}/admin`);
  });
}
