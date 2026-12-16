import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  id: string;
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
}

/** Editorial section header: mono index, hairline rule, large display title. */
export function SectionHeading({ id, index, eyebrow, title, description }: SectionHeadingProps) {
  return (
    <header className="mb-12 md:mb-16">
      <Reveal>
        <div className="mb-6 flex items-center gap-4">
          <span className="eyebrow">{index}</span>
          <span className="h-px w-12 bg-gradient-to-r from-glow to-transparent" aria-hidden="true" />
          <span className="eyebrow !text-muted">{eyebrow}</span>
        </div>
        <h2 id={id} className="t-h2 max-w-3xl">
          {title}
        </h2>
        {description && <p className="mt-5 max-w-2xl text-base text-muted md:text-lg">{description}</p>}
      </Reveal>
    </header>
  );
}
