export interface Game {
  name: string;
  icon: string;
}

export interface Stats {
  best: number;
  average: number;
  last: number;
}

export interface Gauntlet {
  run: number;
  current: number;
  games: Game[];
  stats: Stats | null;
}

export type Result = "win" | "loss";

export interface Score {
  wins: number;
  losses: number;
  lastResult: Result | null;
  streak: number;
}

export interface OverlayText {
  title: string;
  left: string;
  right: string;
  prize?: number;
}

export type BeatMeText = OverlayText & { prize: number };

export type ScoreName = "beatme" | "record";

export type OverlayName = "gauntlet" | ScoreName | "off";

export interface OverlayState {
  signedInAs: string | null;
  overlay: OverlayName;
  gauntlet: Gauntlet;
  beatme: Score;
  record: Score;
  text: { beatme: BeatMeText; record: OverlayText };
}
