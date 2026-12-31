import * as z from "zod";

const runMessage = "The run has to be a whole number, 1 or higher.";
const runSchema = z.int(runMessage).min(1, runMessage);

const gameSchema = z.object({
  name: z.string().trim().min(1, "Every game needs a name.").max(40),
  icon: z
    .string()
    .regex(/^$|^data:image\//)
    .max(100_000),
});
const gamesSchema = z
  .array(gameSchema)
  .min(1, "The list needs at least 1 game.")
  .max(10);

const sideSchema = z
  .string()
  .trim()
  .min(1, "Fill in both sides of the score.")
  .max(12);
const recordTextSchema = z.object({
  title: z.string().trim().max(24),
  left: sideSchema,
  right: sideSchema,
});

const prizeMessage = "The prize has to be a whole number from 1 to 1,000,000.";
const beatmeTextSchema = recordTextSchema.extend({
  prize: z.int(prizeMessage).min(1, prizeMessage).max(1_000_000, prizeMessage),
});

function check(schema, value) {
  const result = schema.safeParse(value);
  if (!result.success) throw new Error(result.error.issues[0].message);
  return result.data;
}

export function checkRun(run) {
  check(runSchema, run);
}

export function checkCurrentGame(current, games) {
  if (!Number.isInteger(current) || !games[current])
    throw new Error("That game isn't in the list.");
}

export function checkGames(newGames, current) {
  const games = check(gamesSchema, newGames);
  if (games.length <= current)
    throw new Error(
      `Game ${current + 1} is being played, so the list can't be shorter than that.`,
    );

  const names = games.map((game) => game.name.toLowerCase());
  if (new Set(names).size < names.length)
    throw new Error("The same game is in the list twice.");
  return games;
}

export function checkText(overlay, text) {
  return check(
    overlay === "beatme" ? beatmeTextSchema : recordTextSchema,
    text,
  );
}
