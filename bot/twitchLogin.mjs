import { ApiClient } from "@twurple/api";
import {
  exchangeCode,
  getTokenInfo,
  InvalidTokenError,
  refreshUserToken,
  StaticAuthProvider,
} from "@twurple/auth";

const clientId = process.env.TWITCH_CLIENT_ID;
const clientSecret = process.env.TWITCH_CLIENT_SECRET;
const scopes = ["user:read:moderated_channels"];

export function isLoginSetUp() {
  return Boolean(clientId && clientSecret);
}

export function getAuthorizeUrl(redirectUrl, state) {
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUrl,
    response_type: "code",
    scope: scopes.join(" "),
    state,
  });
  return `https://id.twitch.tv/oauth2/authorize?${params}`;
}

export function getTokens(code, redirectUrl) {
  return exchangeCode(clientId, clientSecret, code, redirectUrl);
}

export function refreshTokens(refreshToken) {
  return refreshUserToken(clientId, clientSecret, refreshToken);
}

export async function getUser(accessToken) {
  const { userId, userName } = await getTokenInfo(accessToken, clientId);
  return { id: userId, name: userName };
}

export async function getChannelsTheyMod(userId, accessToken) {
  const authProvider = new StaticAuthProvider(clientId, accessToken, scopes);
  const api = new ApiClient({ authProvider });
  const channels = await api.moderation
    .getModeratedChannelsPaginated(userId)
    .getAll();
  return channels.map((channel) => channel.name);
}

export function isRefused(error) {
  return (
    error instanceof InvalidTokenError ||
    error.statusCode === 400 ||
    error.statusCode === 401
  );
}

// The full error can have our client secret in it
export function describeError(error) {
  return error.statusCode
    ? `Twitch returned ${error.statusCode}`
    : error.message;
}
