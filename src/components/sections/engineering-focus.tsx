import { engineeringFocus } from "@/data/focus";
import { Container } from "../layout/container";
import { SectionTitle } from "../ui/section-title";
import { FadeIn } from "../ui/fade-in";

export function EngineeringFocus() {
  return (
    <section id="focus" className="relative py-28">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-border to-transparent" />
      <Container>
        <div className="space-y-16">
          <FadeIn delay={0}>
            <SectionTitle
              eyebrow="Engineering Focus"
              title="Specialized in scalable frontend systems and operational business platforms."
              description="Focused on frontend architecture, financial systems, SaaS applications, and data-intensive interfaces."
            />
          </FadeIn>

          <div className="grid gap-6 md:grid-cols-2">
            {engineeringFocus.map((item) => (
              <article
                key={item.title}
                className="group rounded-3xl border border-border bg-(--surface) p-8 transition-transform duration-500 hover:-translate-y-0.5 hover:bg-(--surface-hover)"
              >
                <div className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-2xl font-semibold tracking-tight">
                      {item.title}
                    </h3>

                    <p className="leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border bg-muted px-3 py-1 text-xs text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
