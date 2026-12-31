# overlud-app

Twitch overlays for challenge streams. Mods run them from chat or from an admin page.

- **Gauntlet**: a list of games to beat in one run, with the best, average and last run
- **Beat Me**: score against viewers, and how much has been paid out
- **Match record**: wins and losses

## Setup

You need Node 22.13 or newer.

1. Run `npm install`.
2. Set your channel and any extra admins in `bot/channel.mjs`.
3. Register an app in the [Twitch console](https://dev.twitch.tv/console/apps) with `http://localhost:4318/login/callback` as the redirect URL.
4. Put its ID and secret in a file called `.env`:

   ```
   TWITCH_CLIENT_ID=
   TWITCH_CLIENT_SECRET=
   ```

5. Run `npm run build`, then `npm start`.

The Twitch app is only for signing in to the admin page. Chat commands work without it.

In OBS, add a browser source for `http://127.0.0.1:4318` at 1920x1080. The admin page is at http://localhost:4318/admin.

## Chat commands

Only for mods and the streamer.

| Command             | What it does                                            |
| ------------------- | ------------------------------------------------------- |
| `!overlay gauntlet` | Switch overlay: `gauntlet`, `beatme`, `record` or `off` |
| `!next`, `!back`    | Move through the games                                  |
| `!game tetris`      | Play that game now and swap it with the current one     |
| `!dead`             | End the run and start the next one                      |
| `!win`, `!loss`     | Add to the score on screen                              |
| `!undo`             | Take back the last win or loss                          |

## Working on it

Keep the bot running with `npm start` and run `npm run dev` for the pages. Scores and settings are saved in `saved`.

Before committing, run `npm run format` and `npm run lint`.
