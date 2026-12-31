import BeatMeScore from "./BeatMeScore";
import GameWheel from "./GameWheel";
import MatchRecord from "./MatchRecord";
import RunStats from "./RunStats";
import useOverlayState from "../shared/useOverlayState";

export default function Overlay() {
  const { state } = useOverlayState();
  if (!state) return null;

  const { overlay, gauntlet, beatme, record, text } = state;

  return (
    <main className="fixed right-2 bottom-2 w-80 text-white">
      {overlay === "gauntlet" && (
        <>
          <p className="ml-3 text-3xl text-shadow-sm">Run: {gauntlet.run}</p>
          <GameWheel games={gauntlet.games} current={gauntlet.current} />
          {gauntlet.stats && <RunStats stats={gauntlet.stats} />}
        </>
      )}
      {overlay === "beatme" && (
        <BeatMeScore score={beatme} text={text.beatme} />
      )}
      {overlay === "record" && (
        <MatchRecord score={record} text={text.record} />
      )}
    </main>
  );
}
