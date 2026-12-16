import { certifications } from "@/data/education";
import { CertificationCard } from "@/components/certifications/CertificationCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Certifications() {
  const [primary, ...others] = certifications;

  return (
    <section id="certifications" aria-labelledby="certifications-title" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="certifications-title"
          index="05"
          eyebrow="Certifications"
          title={
            <>
              Foundations in <span className="text-gradient">security and data.</span>
            </>
          }
        />

        <div className="grid gap-5 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <CertificationCard cert={primary} featured />
          </Reveal>
          <div className="grid gap-5 lg:col-span-2">
            {others.map((cert, i) => (
              <Reveal key={cert.id} delay={0.08 * (i + 1)}>
                <CertificationCard cert={cert} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
