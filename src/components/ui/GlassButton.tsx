import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/utils/cn";

type Variant = "primary" | "glass" | "ghost";
type Size = "sm" | "md" | "lg";

interface CommonProps {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  trailingIcon?: ReactNode;
  className?: string;
  children?: ReactNode;
}

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type AnchorProps = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; external?: boolean };

const base =
  "group relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium " +
  "transition-[transform,translate,box-shadow,background-color,border-color,color] duration-200 ease-out " +
  "active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "text-[var(--btn-text)] bg-[linear-gradient(120deg,var(--btn-from),var(--btn-to))] " +
    "shadow-[0_10px_30px_-10px_var(--accent-2-glow),inset_0_1px_0_rgba(255,255,255,0.45)] " +
    "hover:shadow-[0_14px_38px_-8px_var(--accent-2-glow),inset_0_1px_0_rgba(255,255,255,0.55)] hover:-translate-y-0.5",
  glass:
    "glass !rounded-full text-ink hover:-translate-y-0.5 hover:border-[var(--line-strong)]",
  ghost: "text-muted hover:text-ink hover:bg-ink/5",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[0.95rem]",
};

/** Renders an <a> when `href` is given (external links get safe rel/target), otherwise a <button>. */
export function GlassButton(props: ButtonProps | AnchorProps) {
  const { variant = "glass", size = "md", icon, trailingIcon, className, children } = props;
  const classes = cn(base, variants[variant], sizes[size], className);
  const content = (
    <>
      {icon}
      {children}
      {trailingIcon}
    </>
  );

  if (props.href !== undefined) {
    const { href, external, variant: _v, size: _s, icon: _i, trailingIcon: _t, className: _c, children: _ch, ...anchorRest } =
      props as AnchorProps;
    const isExternal = external ?? /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        className={classes}
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...anchorRest}
      >
        {content}
      </a>
    );
  }

  const { variant: _v, size: _s, icon: _i, trailingIcon: _t, className: _c, children: _ch, type = "button", ...buttonRest } =
    props as ButtonProps;
  return (
    <button type={type} className={classes} {...buttonRest}>
      {content}
    </button>
  );
}
