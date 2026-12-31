import {
  getSessionName,
  makeSecretId,
  sessionHours,
  signIn,
  signOut,
} from "./sessions.mjs";
import {
  describeError,
  getAuthorizeUrl,
  isLoginSetUp,
} from "./twitchLogin.mjs";

export const port = 4318;
export const siteUrl = `http://localhost:${port}`;

const redirectUrl = `${siteUrl}/login/callback`;

function readCookie(request, name) {
  const cookies = (request.headers.cookie ?? "").split("; ");
  const cookie = cookies.find((text) => text.startsWith(`${name}=`));
  return cookie?.slice(name.length + 1);
}

function makeCookie(name, value, seconds) {
  return `${name}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${seconds}`;
}

function redirect(response, url, cookies = []) {
  response.writeHead(302, {
    Location: url,
    "Set-Cookie": cookies,
    "Cache-Control": "no-store",
  });
  response.end();
}

export function getAdminName(request) {
  return getSessionName(readCookie(request, "session"));
}

function startLogin(response) {
  if (!isLoginSetUp()) {
    redirect(response, "/admin?problem=setup");
    return;
  }

  const state = makeSecretId();
  redirect(response, getAuthorizeUrl(redirectUrl, state), [
    makeCookie("login_state", state, 600),
  ]);
}

async function finishLogin(request, response, params) {
  const forgetState = makeCookie("login_state", "", 0);
  const state = readCookie(request, "login_state");
  const code = params.get("code");

  if (!code || !state || params.get("state") !== state) {
    redirect(response, "/admin?problem=canceled", [forgetState]);
    return;
  }

  try {
    const id = await signIn(code, redirectUrl);
    if (id)
      redirect(response, "/admin", [
        forgetState,
        makeCookie("session", id, sessionHours * 60 * 60),
      ]);
    else redirect(response, "/admin?problem=not-a-mod", [forgetState]);
  } catch (error) {
    console.log("Couldn't sign someone in:", describeError(error));
    redirect(response, "/admin?problem=twitch", [forgetState]);
  }
}

export function handleSignOut(request, response) {
  signOut(readCookie(request, "session"));
  response.setHeader("Set-Cookie", makeCookie("session", "", 0));
}

export function handleLogin(request, response) {
  if (!URL.canParse(request.url, siteUrl)) return false;

  const { pathname, searchParams } = new URL(request.url, siteUrl);
  const paths = ["/admin", "/admin.html", "/login", "/login/callback"];
  if (!paths.includes(pathname)) return false;

  // The cookie only works on localhost
  if (request.headers.host !== `localhost:${port}`) {
    redirect(response, siteUrl + pathname);
    return true;
  }

  if (pathname === "/login") {
    startLogin(response);
    return true;
  }
  if (pathname === "/login/callback") {
    finishLogin(request, response, searchParams);
    return true;
  }

  return false;
}
