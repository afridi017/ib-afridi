import { useState } from "react";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { cn } from "@/utils/cn";
import type { Project } from "@/types";

/* ------------------------------------------------------------------ *
 * Illustrative previews. These are concept illustrations, NOT screenshots,
 * and are labelled as such wherever they are shown. Provide a real
 * `screenshot` in src/data/projects.ts to replace any of them.
 * ------------------------------------------------------------------ */

const Block = ({ className }: { className?: string }) => <div className={cn("rounded-md bg-ink/10", className)} />;
const Tile = ({ className }: { className?: string }) => (
  <div
    className={cn(
      "rounded-lg bg-[linear-gradient(135deg,color-mix(in_srgb,var(--accent-glow)_35%,transparent),color-mix(in_srgb,var(--accent-2-glow)_35%,transparent))]",
      className,
    )}
  />
);

const roles = ["Customer", "Vendor", "Admin"] as const;
type Role = (typeof roles)[number];

function StoreWireframe({ role }: { role: Role }) {
  if (role === "Customer") {
    return (
      <div className="space-y-3 p-4">
        <div className="flex items-center gap-3">
          <Block className="h-3 w-16" />
          <Block className="h-5 flex-1 !rounded-full" />
          <Block className="h-5 w-5 !rounded-full" />
        </div>
        <Tile className="h-20 w-full !rounded-xl opacity-80" />
        <div className="grid grid-cols-4 gap-3">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="space-y-1.5">
              <Tile className={cn("aspect-square w-full", i % 2 ? "opacity-60" : "opacity-90")} />
              <Block className="h-2 w-3/4" />
              <Block className="h-2 w-1/2" />
            </div>
          ))}
        </div>
      </div>
    );
  }
  const isAdmin = role === "Admin";
  return (
    <div className="flex gap-3 p-4">
      <div className="hidden w-14 shrink-0 space-y-2 sm:block">
        <Tile className="h-6 w-6" />
        {[0, 1, 2, 3, 4].map((i) => (
          <Block key={i} className={cn("h-2.5", i === 1 && "bg-glow/50")} />
        ))}
      </div>
      <div className="flex-1 space-y-3">
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="space-y-2 rounded-lg border border-line p-2.5">
              <Block className="h-2 w-8" />
              <Block className="h-4 w-12 bg-glow/40" />
            </div>
          ))}
        </div>
        {isAdmin ? (
          <div className="flex h-24 items-end gap-2 rounded-lg border border-line p-3">
            {[40, 65, 50, 80, 55, 90, 70].map((h, i) => (
              <div key={i} className="flex-1 rounded-sm bg-glow2/40" style={{ height: `${h}%` }} />
            ))}
          </div>
        ) : (
          <div className="space-y-2 rounded-lg border border-line p-3">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-3">
                <Tile className="h-5 w-5 shrink-0" />
                <Block className="h-2 flex-1" />
                <Block className="h-2 w-10" />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function MarketplacePreview() {
  const [role, setRole] = useState<Role>("Customer");
  return (
    <div>
      <BrowserFrame address={`afridi-store · ${role.toLowerCase()} interface (concept)`}>
        <div className="min-h-[15rem] bg-[radial-gradient(70%_60%_at_100%_0%,color-mix(in_srgb,var(--accent-2-glow)_14%,transparent),transparent)]" aria-hidden="true">
          <StoreWireframe role={role} />
        </div>
      </BrowserFrame>
      <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Preview interface">
        {roles.map((r) => (
          <button
            key={r}
            type="button"
            aria-pressed={role === r}
            onClick={() => setRole(r)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors",
              role === r ? "border-glow/50 bg-glow/15 text-ink" : "border-line text-muted hover:text-ink",
            )}
          >
            {r}
          </button>
        ))}
      </div>
    </div>
  );
}

const terminalLines = [
  "Port scanning (multi-threaded)",
  "DNS lookup",
  "WHOIS lookup",
  "Subdomain checks",
  "HTTP security header audit",
  "Nmap backend (optional)",
];

/** Terminal chrome stays dark in both themes, like a real terminal window. */
function TerminalPreview() {
  return (
    <div
      className="overflow-hidden rounded-2xl border border-white/10 bg-[#070a12] font-mono text-[0.78rem] text-[#c9d6ea] shadow-[0_30px_70px_-30px_rgba(10,15,40,0.7)]"
      aria-hidden="true"
    >
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="ml-3 truncate text-[0.68rem] text-white/45">pentest-framework · concept preview</span>
      </div>
      <div className="space-y-1 p-4">
        <p className="text-[#73e5ff]">IB AFRIDI PENTEST FRAMEWORK</p>
        <p className="text-white/40">Educational toolkit · authorized testing only</p>
        <div className="my-2 h-px bg-gradient-to-r from-[#73e5ff]/50 via-[#9a86ff]/40 to-transparent" />
        {terminalLines.map((line) => (
          <p key={line}>
            <span className="mr-2 text-[#9a86ff]">›</span>
            {line}
          </p>
        ))}
        <p className="pt-2 text-white/60">
          select option <span className="animate-caret text-[#73e5ff]">▮</span>
        </p>
      </div>
      <div className="flex items-center gap-3 border-t border-white/10 px-4 py-3">
        <span className="text-[0.68rem] uppercase tracking-widest text-white/45">13 modules</span>
        <span className="flex flex-1 gap-1">
          {Array.from({ length: 13 }, (_, i) => (
            <span key={i} className="h-2 flex-1 rounded-sm bg-gradient-to-b from-[#73e5ff]/70 to-[#9a86ff]/60" />
          ))}
        </span>
      </div>
    </div>
  );
}

const reconNodes = ["IP lookup", "Geolocation", "Port scan", "DNS enum", "WHOIS", "Banners", "Subnets", "Scan log"];

function NetworkPreview() {
  const cx = 210;
  const cy = 130;
  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-canvas-2/60 shadow-[0_30px_70px_-30px_rgba(10,15,40,0.45)]">
      <svg viewBox="0 0 420 260" className="block h-auto w-full" aria-hidden="true">
        <defs>
          <radialGradient id="hub-glow">
            <stop offset="0" stopColor="var(--accent-2-glow)" stopOpacity="0.55" />
            <stop offset="1" stopColor="var(--accent-2-glow)" stopOpacity="0" />
          </radialGradient>
          <pattern id="recon-dots" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.8" fill="var(--text-2)" opacity="0.25" />
          </pattern>
        </defs>
        <rect width="420" height="260" fill="url(#recon-dots)" />
        <circle cx={cx} cy={cy} r="70" fill="url(#hub-glow)" />
        {reconNodes.map((label, i) => {
          const angle = (i / reconNodes.length) * Math.PI * 2 - Math.PI / 2;
          const x = cx + Math.cos(angle) * 148;
          const y = cy + Math.sin(angle) * 88;
          const anchor = Math.abs(Math.cos(angle)) < 0.2 ? "middle" : Math.cos(angle) > 0 ? "start" : "end";
          const tx = anchor === "middle" ? x : x + (anchor === "start" ? 10 : -10);
          const ty = anchor === "middle" ? y + (Math.sin(angle) > 0 ? 20 : -12) : y + 4;
          return (
            <g key={label}>
              <line
                x1={cx}
                y1={cy}
                x2={x}
                y2={y}
                stroke="var(--accent-2-glow)"
                strokeOpacity="0.6"
                strokeWidth="1"
                strokeDasharray="4 8"
                className="animate-dash"
              />
              <circle cx={x} cy={y} r="5" fill="var(--bg-2)" stroke="var(--accent-glow)" strokeWidth="1.5" />
              <text x={tx} y={ty} textAnchor={anchor} fontSize="11" className="fill-muted font-mono">
                {label}
              </text>
            </g>
          );
        })}
        <circle cx={cx} cy={cy} r="26" fill="var(--bg-2)" stroke="var(--accent-glow)" strokeWidth="1.5" />
        <circle cx={cx} cy={cy} r="34" fill="none" stroke="var(--accent-2-glow)" strokeOpacity="0.5" strokeDasharray="2 5" />
        <text x={cx} y={cy + 4} textAnchor="middle" fontSize="11" fontWeight="500" className="fill-ink font-mono">
          RECON
        </text>
      </svg>
    </div>
  );
}

const themeSwatches = [
  "bg-[linear-gradient(135deg,#f7f8fc,#dbe4f5)]",
  "bg-[linear-gradient(135deg,#080b12,#1b2540)]",
  "bg-[linear-gradient(135deg,#312e81,#0e7490)]",
];

function PortfolioPreview() {
  return (
    <BrowserFrame address="earlier portfolio · concept">
      <div className="grid grid-cols-3 gap-2 p-3" aria-hidden="true">
        {themeSwatches.map((swatch, i) => (
          <div key={i} className={cn("space-y-1.5 rounded-lg border border-line p-2", swatch)}>
            <div className="h-1.5 w-1/2 rounded-full bg-white/50" />
            <div className="h-6 rounded bg-white/15" />
            <div className="h-1.5 w-3/4 rounded-full bg-white/30" />
          </div>
        ))}
      </div>
    </BrowserFrame>
  );
}

/** Picks the right visual for a project, or shows a real screenshot when one is configured. */
export function ProjectVisual({ project, className }: { project: Project; className?: string }) {
  const { screenshot, visual } = project;

  if (screenshot) {
    return (
      <div className={className}>
        <BrowserFrame address={project.name}>
          <img
            src={screenshot.src}
            alt={screenshot.alt}
            width={screenshot.width}
            height={screenshot.height}
            loading="lazy"
            decoding="async"
            className="block h-auto w-full"
          />
        </BrowserFrame>
      </div>
    );
  }

  return (
    <figure className={className}>
      {visual === "marketplace" && <MarketplacePreview />}
      {visual === "terminal" && <TerminalPreview />}
      {visual === "network" && <NetworkPreview />}
      {visual === "portfolio" && <PortfolioPreview />}
      <figcaption className="mt-3 font-mono text-[0.68rem] text-muted">
        Concept illustration — not a screenshot of the project.
      </figcaption>
    </figure>
  );
}
