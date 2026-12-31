import { randomBytes } from "node:crypto";
import { canUseAdmin } from "./channel.mjs";
import {
  describeError,
  getChannelsTheyMod,
  getTokens,
  getUser,
  isRefused,
  refreshTokens,
} from "./twitchLogin.mjs";

const minutesBetweenChecks = 10;
export const sessionHours = 24;

const sessions = new Map();

export function makeSecretId() {
  return randomBytes(32).toString("hex");
}

async function fetchAdminName(accessToken) {
  const user = await getUser(accessToken);
  const channelsTheyMod = await getChannelsTheyMod(user.id, accessToken);
  return canUseAdmin(user.name, channelsTheyMod) ? user.name : null;
}

export async function signIn(code, redirectUrl) {
  const tokens = await getTokens(code, redirectUrl);
  const name = await fetchAdminName(tokens.accessToken);
  if (!name) return null;

  const id = makeSecretId();
  sessions.set(id, { name, tokens, startedAt: Date.now() });
  return id;
}

export function getSessionName(id) {
  const session = sessions.get(id);
  if (!session || isExpired(session)) return null;
  return session.name;
}

function isExpired(session) {
  const hours = (Date.now() - session.startedAt) / (60 * 60 * 1000);
  return hours >= sessionHours;
}

export function signOut(id) {
  sessions.delete(id);
}

async function refetchAdminName(session) {
  try {
    return await fetchAdminName(session.tokens.accessToken);
  } catch (error) {
    if (!isRefused(error)) throw error;
    session.tokens = await refreshTokens(session.tokens.refreshToken);
    return fetchAdminName(session.tokens.accessToken);
  }
}

async function checkSessions() {
  for (const [id, session] of sessions) {
    if (isExpired(session)) {
      signOut(id);
      continue;
    }

    try {
      if (!(await refetchAdminName(session))) signOut(id);
    } catch (error) {
      if (isRefused(error)) signOut(id);
      else
        console.log(
          "Couldn't check a session with Twitch:",
          describeError(error),
        );
    }
  }
}

export function keepCheckingSessions() {
  setInterval(checkSessions, minutesBetweenChecks * 60 * 1000);
}
