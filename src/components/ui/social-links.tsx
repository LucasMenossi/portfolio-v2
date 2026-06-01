import { FaLinkedin, FaGithub } from "react-icons/fa";

import { HiOutlineMail } from "react-icons/hi";

const links = [
  {
    label: "Github",
    href: "https://github.com/LucasMenossi",
    icon: FaGithub,
  },

  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/lucas-lombardi-menossi/",
    icon: FaLinkedin,
  },

  {
    label: "Email",
    href: "mailto:lucasmenossi03@gmail.com",
    icon: HiOutlineMail,
  },
];

export function SocialLinks() {
  return (
    <div className="flex items-center gap-3">
      {links.map((link) => {
        const Icon = link.icon;

        return (
          <a
            key={link.label}
            href={link.href}
            aria-label={link.label}
            title={link.label}
            target="_blank"
            rel="noreferrer"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-muted transition-colors duration-300 hover:bg-(--surface-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none"
          >
            <Icon size={18} />
          </a>
        );
      })}
    </div>
  );
}
