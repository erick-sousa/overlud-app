import type { Stats } from "../shared/types";
import Pill from "./Pill";

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <p>
      {label} <span className="font-bold tabular-nums">{value}</span>
    </p>
  );
}

export default function RunStats({ stats }: { stats: Stats }) {
  return (
    <Pill>
      <Stat label="Best" value={stats.best} />
      <Stat label="Avg" value={stats.average.toFixed(1)} />
      <Stat label="Last" value={stats.last} />
    </Pill>
  );
}
