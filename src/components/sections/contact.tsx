import { Container } from "../layout/container";
import { SectionTitle } from "../ui/section-title";
import { SocialLinks } from "../ui/social-links";

export function Contact() {
  return (
    <section id="contact" className="relative min-h-[60vh] py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-border to-transparent" />
      <Container>
        <div className="max-w-3xl space-y-10">
          <SectionTitle
            eyebrow="Contact"
            title="Let's build scalable products together."
            description="Open to frontend, product engineering, and fullstack opportunities focused on SaaS, fintech, and operational systems."
          />

          <div className="space-y-4">
            <p className="text-lg text-muted-foreground">
              Based in Brazil with overlap for international remote teams.
            </p>

            <a
              href="mailto:lucasmenossi03@gmail.com"
              className="text-lg font-medium hover:underline"
            >
              lucasmenossi03@gmail.com
            </a>
          </div>

          <SocialLinks />
        </div>
      </Container>
    </section>
  );
}
