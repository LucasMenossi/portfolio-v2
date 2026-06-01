import { projects } from "@/data/projects";

import { Container } from "../layout/container";
import { SectionTitle } from "../ui/section-title";
import { ProjectCard } from "./project-card";
import { FadeIn } from "../ui/fade-in";

export function FeaturedProjects() {
  return (
    <section id="projects" className="relative py-40">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-border to-transparent" />
      <Container>
        <div className="space-y-20">
          <FadeIn>
            <SectionTitle
              eyebrow="Featured Projects"
              title="Production systems built for scale and operational complexity."
              description="A selection of SaaS platforms, financial systems, and operational applications focused on frontend architecture, business workflows, and data-intensive experiences."
            />
          </FadeIn>

          <div className="grid gap-8 lg:grid-cols-2">
            {projects.map((project, index) => (
              <FadeIn key={project.title} delay={index * 0.1}>
                <ProjectCard
                  title={project.title}
                  description={project.description}
                  highlights={project.highlights}
                  technologies={project.technologies}
                  caseStudy={project.caseStudy}
                  image={project.image}
                  featured={index === 0}
                />
              </FadeIn>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
