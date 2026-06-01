import { FadeIn } from "../ui/fade-in";
import { Container } from "./container";

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <Container>
        <FadeIn delay={0.2}>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="text-sm text-muted-foreground">
              © 2026 Lucas Menossi. Built with Next.js, TypeScript, and Tailwind
              CSS.
            </p>

            <p className="text-sm text-muted-foreground">
              Building scalable SaaS and financial systems.
            </p>
          </div>
        </FadeIn>
      </Container>
    </footer>
  );
}
