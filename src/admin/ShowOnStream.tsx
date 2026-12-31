import { useState } from "react";

import sendToBot from "./sendToBot";
import type { OverlayName } from "../shared/types";
import Button from "./Button";

export default function ShowOnStream({
  name,
  currentOverlay,
  onSaved,
}: {
  name: OverlayName;
  currentOverlay: OverlayName;
  onSaved: () => Promise<void>;
}) {
  const [message, setMessage] = useState("");
  const isOnStream = name === currentOverlay;

  async function change() {
    const error = await sendToBot("overlay", {
      overlay: isOnStream ? "off" : name,
    });
    if (!error) await onSaved();
    setMessage(error ?? "");
  }

  return (
    <div className="flex items-center gap-3">
      <Button onClick={change}>
        {isOnStream ? "Hide from stream" : "Show on stream"}
      </Button>
      <p role="status">{message}</p>
    </div>
  );
}
