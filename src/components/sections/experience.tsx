import { experiences } from "@/data/experience";
import { Container } from "../layout/container";
import { SectionTitle } from "../ui/section-title";
import { FadeIn } from "../ui/fade-in";

export function Experience() {
  return (
    <section id="experience" className="relative py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-border to-transparent" />
      <Container>
        <div className="space-y-16">
          <FadeIn delay={0}>
            <SectionTitle
              eyebrow="Experience"
              title="Professional experience building scalable business systems."
              description="Frontend-focused engineering experience across SaaS platforms, fintech systems, and operational applications."
            />
          </FadeIn>

          <div className="space-y-8">
            {experiences.map((experience) => (
              <article
                key={experience.company}
                className="group rounded-3xl border border-border bg-(--surface) p-8 transition-all duration-300 hover:bg-(--surface-hover)"
              >
                <div className="space-y-8">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div className="space-y-2">
                      <h3 className="text-3xl font-bold tracking-tight">
                        {experience.role}
                      </h3>

                      <p className="text-lg text-muted-foreground">
                        {experience.company}
                      </p>
                    </div>

                    <span className="text-sm text-muted-foreground">
                      {experience.period}
                    </span>
                  </div>

                  <p className="max-w-3xl leading-relaxed text-muted-foreground">
                    {experience.description}
                  </p>

                  <ul className="grid gap-4 md:grid-cols-2">
                    {experience.achievements.map((achievement) => (
                      <li
                        key={achievement}
                        className="rounded-2xl border border-border bg-background p-4 text-sm leading-relaxed text-muted-foreground transition-colors duration-300 hover:bg-muted"
                      >
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
