import { Container } from "../layout/container";
import { SectionTitle } from "../ui/section-title";
import { FadeIn } from "../ui/fade-in";

const highlights = [
  "5+ years building SaaS and operational platforms",
  "Experience with fintech and reconciliation systems",
  "Focused on scalable frontend architecture",
  "Strong background in data-intensive interfaces",
];

export function About() {
  return (
    <section id="about" className="relative py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-border to-transparent" />
      <Container>
        <div className="grid gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <FadeIn delay={0}>
            <div className="space-y-8">
              <SectionTitle
                eyebrow="About"
                title="Engineering business-critical platforms with a frontend-first mindset."
              />

              <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
                <p>
                  I&apos;m a frontend-focused fullstack engineer specialized in
                  SaaS platforms, fintech systems, and operational business
                  applications.
                </p>

                <p>
                  Over the last few years, I&apos;ve worked on systems involving
                  payment workflows, reconciliation processes, operational
                  dashboards, async validation pipelines, and large-scale
                  transactional data handling.
                </p>

                <p>
                  My focus is building scalable frontend architecture that
                  balances usability, maintainability, and complex business
                  requirements.
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="grid gap-4">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-border bg-muted/30 p-6"
                >
                  <p className="leading-relaxed text-muted-foreground">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
