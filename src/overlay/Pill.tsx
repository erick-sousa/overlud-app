import type { ReactNode } from "react";

export default function Pill({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-9 items-center justify-between rounded-full bg-black/80 px-5 text-xl">
      {children}
    </div>
  );
}
