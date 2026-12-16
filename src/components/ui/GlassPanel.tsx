import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/utils/cn";
import { onGlowMove } from "@/hooks/usePointerGlow";

type Variant = "default" | "strong" | "subtle";
type Radius = "sm" | "md" | "lg" | "xl";

interface GlassPanelProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  variant?: Variant;
  radius?: Radius;
  /** Adds hover elevation and a pointer-following specular sheen. */
  interactive?: boolean;
  children?: ReactNode;
}

const radiusClass: Record<Radius, string> = {
  sm: "rounded-[var(--radius-sm)]",
  md: "rounded-[var(--radius-md)]",
  lg: "rounded-[var(--radius-lg)]",
  xl: "rounded-[var(--radius-xl)]",
};

/** The core liquid-glass surface. Material tokens live in index.css. */
export function GlassPanel({
  as: Tag = "div",
  variant = "default",
  radius = "lg",
  interactive = false,
  className,
  children,
  onPointerMove,
  ...rest
}: GlassPanelProps) {
  return (
    <Tag
      className={cn(
        "glass",
        variant === "strong" && "glass-strong",
        variant === "subtle" && "glass-subtle",
        interactive && "glass-interactive",
        radiusClass[radius],
        className,
      )}
      onPointerMove={interactive ? (event: React.PointerEvent<HTMLElement>) => { onGlowMove(event); onPointerMove?.(event); } : onPointerMove}
      {...rest}
    >
      {children}
    </Tag>
  );
}
