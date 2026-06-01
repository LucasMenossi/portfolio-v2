import { Navbar } from "@/components/layout/navbar";
import { Container } from "@/components/layout/container";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { EngineeringFocus } from "@/components/sections/engineering-focus";
import { Experience } from "@/components/sections/experience";
import { Button } from "@/components/ui/button";
import { SocialLinks } from "@/components/ui/social-links";
import { Footer } from "@/components/layout/footer";
import { Contact } from "@/components/sections/contact";
import { About } from "@/components/sections/about";
import { FadeIn } from "@/components/ui/fade-in";

export default function HomePage() {
  return (
    <main
      id="main-content"
      className="min-h-screen bg-background text-foreground"
    >
      <Navbar />

      <section className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden py-24">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-[linear-gradient(to_right,rgba(127,127,127,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(127,127,127,0.08)_1px,transparent_1px)] bg-size-[80px_80px] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)]"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(0,0,0,0.04),transparent_45%)] dark:bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_45%)]"
        />

        <Container>
          <div className="max-w-5xl space-y-10">
            <FadeIn delay={0}>
              <div className="inline-flex w-fit items-center gap-2 rounded-full bg-background/90 bg-(--surface) px-4 py-2 text-sm text-muted-foreground backdrop-blur">
                <div className="h-2 w-2 rounded-full bg-emerald-500" />
                Available for remote opportunities
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h1 className="max-w-4xl text-5xl font-bold leading-[0.95] tracking-tight md:text-7xl lg:text-8xl">
                Engineering scalable operational platforms for SaaS and fintech
                products.
              </h1>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
                Specialized in React, TypeScript, operational dashboards,
                reconciliation systems, and data-intensive applications.
              </p>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="flex flex-wrap gap-8">
                <div className="space-y-1">
                  <p className="text-3xl font-bold tracking-tight">4+</p>

                  <p className="text-sm text-muted-foreground">
                    Years Experience
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-3xl font-bold tracking-tight">20k+</p>

                  <p className="text-sm text-muted-foreground">
                    Platform Users
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-3xl font-bold tracking-tight">6M+</p>

                  <p className="text-sm text-muted-foreground">Transactions</p>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.4}>
              <a href="#projects">
                <Button>View Case Studies</Button>
              </a>
            </FadeIn>

            <FadeIn delay={0.5}>
              <div className="pt-2">
                <SocialLinks />
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      <About />
      <FeaturedProjects />
      <EngineeringFocus />
      <Experience />
      <Contact />
      <Footer />
    </main>
  );
}
