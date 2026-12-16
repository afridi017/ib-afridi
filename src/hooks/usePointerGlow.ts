import type { PointerEvent } from "react";

/** Writes the pointer position to --mx/--my so `.glass-interactive` can render a specular sheen. */
export function onGlowMove(event: PointerEvent<HTMLElement>) {
  if (event.pointerType === "touch") return;
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}
