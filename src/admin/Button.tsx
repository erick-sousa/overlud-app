import type { ComponentProps } from "react";

export default function Button(props: ComponentProps<"button">) {
  return (
    <button
      type="button"
      className="rounded-md bg-neutral-700 px-3 py-2 hover:bg-neutral-600 disabled:opacity-40 disabled:hover:bg-neutral-700"
      {...props}
    />
  );
}
