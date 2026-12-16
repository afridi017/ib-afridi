import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

interface BrowserFrameProps {
  address: string;
  children: ReactNode;
  className?: string;
}

/** Clean browser-window chrome used around interface previews. */
export function BrowserFrame({ address, children, className }: BrowserFrameProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-line bg-canvas-2/80 shadow-[0_30px_70px_-30px_rgba(10,15,40,0.55)]",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-line bg-ink/[0.03] px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
        </span>
        <span className="mx-auto max-w-[70%] flex-1 truncate rounded-full border border-line bg-ink/[0.04] px-3 py-1 text-center font-mono text-[0.68rem] text-muted">
          {address}
        </span>
        <span className="w-10" aria-hidden="true" />
      </div>
      {children}
    </div>
  );
}
