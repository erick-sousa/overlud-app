import { useState } from "react";

import GamesForm from "./GamesForm";
import OverlayTabs from "./OverlayTabs";
import type { TabName } from "./OverlayTabs";
import RunForm from "./RunForm";
import ScoreForm from "./ScoreForm";
import ShowOnStream from "./ShowOnStream";
import SignedInAs from "./SignedInAs";
import SignIn from "./SignIn";
import TextForm from "./TextForm";
import useOverlayState from "../shared/useOverlayState";
import type { OverlayState } from "../shared/types";

function OverlaySettings({
  state,
  onSaved,
}: {
  state: OverlayState;
  onSaved: () => Promise<void>;
}) {
  const [openTab, setOpenTab] = useState<TabName>(
    state.overlay === "off" ? "gauntlet" : state.overlay,
  );

  return (
    <>
      <OverlayTabs
        openTab={openTab}
        currentOverlay={state.overlay}
        onOpen={setOpenTab}
      />
      <ShowOnStream
        key={openTab}
        name={openTab}
        currentOverlay={state.overlay}
        onSaved={onSaved}
      />
      <div hidden={openTab !== "gauntlet"} className="flex flex-col gap-8">
        <RunForm run={state.gauntlet.run} onSaved={onSaved} />
        <GamesForm
          games={state.gauntlet.games}
          current={state.gauntlet.current}
          onSaved={onSaved}
        />
      </div>
      <div hidden={openTab !== "beatme"} className="flex flex-col gap-8">
        <ScoreForm name="beatme" score={state.beatme} onSaved={onSaved} />
        <TextForm name="beatme" text={state.text.beatme} onSaved={onSaved} />
      </div>
      <div hidden={openTab !== "record"} className="flex flex-col gap-8">
        <ScoreForm name="record" score={state.record} onSaved={onSaved} />
        <TextForm name="record" text={state.text.record} onSaved={onSaved} />
      </div>
    </>
  );
}

export default function Admin() {
  const { state, refresh } = useOverlayState();

  return (
    <main className="min-h-screen bg-neutral-900 p-6 text-white">
      <div className="mx-auto flex max-w-2xl flex-col gap-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Overlud</h1>
          {state?.signedInAs && (
            <SignedInAs name={state.signedInAs} onSignedOut={refresh} />
          )}
        </div>
        {!state && <p>Waiting for the bot. Is it running?</p>}
        {state && !state.signedInAs && <SignIn />}
        {state?.signedInAs && (
          <OverlaySettings state={state} onSaved={refresh} />
        )}
      </div>
    </main>
  );
}
