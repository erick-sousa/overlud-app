export default async function sendToBot(
  action:
    | "overlay"
    | "run"
    | "current-game"
    | "games"
    | "text"
    | "results/add"
    | "results/undo"
    | "results/start-over"
    | "sign-out",
  data: object,
): Promise<string | null> {
  try {
    const response = await fetch(`/api/${action}`, {
      method: "POST",
      body: JSON.stringify(data),
    });
    if (response.ok) return null;

    const { error } = await response.json();
    return error;
  } catch {
    return "Couldn't reach the bot. Is it running?";
  }
}
