import Image from "next/image";

import { Button } from "../ui/button";

interface ProjectCardProps {
  title: string;
  description: string;
  highlights: string[];
  technologies: string[];
  caseStudy: string;
  image: string;
  featured?: boolean;
}

export function ProjectCard({
  title,
  description,
  highlights,
  technologies,
  caseStudy,
  image,
  featured = false,
}: ProjectCardProps) {
  return (
    <article className="group relative isolate overflow-hidden rounded-4xl border border-border bg-(--surface) transition-colors duration-500 hover:bg-(--surface-hover)">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.04),transparent_40%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 dark:opacity-100"
      />

      <div className="relative">
        <div
          className={`relative overflow-hidden shadow-[inset_0_-1px_0_0_var(--border)] ${featured ? "aspect-16/10" : "aspect-video"}`}
        >
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover will-change-transform transform-gpu backface-hidden transition-transform duration-700 group-hover:scale-[1.01] motion-reduce:transform-none motion-reduce:transition-none"
          />
        </div>

        <div className="space-y-8 p-8">
          <div className="space-y-4">
            {featured && (
              <div className="inline-flex rounded-full border border-border bg-(--surface) px-3 py-1 text-xs text-muted-foreground backdrop-blur">
                Featured Project
              </div>
            )}

            <h3
              className={`font-bold tracking-tight ${featured ? "text-3xl" : "text-2xl"}`}
            >
              {title}
            </h3>

            <p className="leading-relaxed text-muted-foreground">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {highlights.map((item) => (
              <div
                key={item}
                className="rounded-full border border-border bg-muted px-3 py-1 text-sm text-muted-foreground"
              >
                {item}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-border bg-background px-3 py-1 text-sm text-muted-foreground"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex">
            <a href={caseStudy} target="_blank" rel="noreferrer">
              <Button>View Case Study</Button>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
