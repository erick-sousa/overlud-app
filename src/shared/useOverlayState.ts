import { useCallback, useEffect, useState } from "react";

import type { OverlayState } from "./types";

export default function useOverlayState() {
  const [state, setState] = useState<OverlayState>();

  const refresh = useCallback(async () => {
    try {
      const response = await fetch("/api/state");
      if (response.ok) setState(await response.json());
    } catch {
      // The bot is restarting
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    refresh();
    const timer = setInterval(refresh, 1000);
    return () => clearInterval(timer);
  }, [refresh]);

  return { state, refresh };
}
