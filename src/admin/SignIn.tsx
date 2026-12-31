const problems: Record<string, string> = {
  "not-a-mod":
    "That Twitch account isn't a mod here. To use another one, switch accounts on twitch.tv first.",
  canceled: "The sign-in wasn't finished. Try again.",
  twitch: "Something went wrong with Twitch. Try again in a minute.",
  setup: "The Twitch login isn't set up. Add the client ID and secret to .env.",
};

export default function SignIn() {
  const problem = new URLSearchParams(location.search).get("problem");

  return (
    <div className="flex flex-col items-start gap-4">
      <p>This page is for the streamer and their mods.</p>
      {problem && <p role="alert">{problems[problem]}</p>}
      <a
        href="/login"
        className="rounded-md bg-neutral-700 px-3 py-2 hover:bg-neutral-600"
      >
        Sign in with Twitch
      </a>
      <p className="text-neutral-400">
        We only ask Twitch for your username and which channels you mod.
      </p>
    </div>
  );
}
