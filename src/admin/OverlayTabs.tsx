import type { OverlayName } from "../shared/types";

export type TabName = Exclude<OverlayName, "off">;

const tabs: { name: TabName; label: string }[] = [
  { name: "gauntlet", label: "Gauntlet" },
  { name: "beatme", label: "Beat Me" },
  { name: "record", label: "Match record" },
];

export default function OverlayTabs({
  openTab,
  currentOverlay,
  onOpen,
}: {
  openTab: TabName;
  currentOverlay: OverlayName;
  onOpen: (name: TabName) => void;
}) {
  return (
    <nav className="flex gap-6 border-b border-neutral-700">
      {tabs.map(({ name, label }) => (
        <button
          key={name}
          type="button"
          aria-current={name === openTab ? "page" : undefined}
          onClick={() => onOpen(name)}
          className={`flex items-center gap-2 border-b-2 pb-3 ${name === openTab ? "border-white font-bold" : "border-transparent text-neutral-400 hover:text-white"}`}
        >
          {label}
          {name === currentOverlay && (
            <span className="rounded-full bg-green-700 px-2 text-sm font-normal text-white">
              On stream
            </span>
          )}
        </button>
      ))}
    </nav>
  );
}
