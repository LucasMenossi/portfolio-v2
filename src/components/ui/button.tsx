import { ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}

export function Button({
  className,
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        `cursor-pointer rounded-2xl px-6 py-3 font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition- `,

        variant === "primary" &&
          `border border-border bg-foreground text-background hover:opacity-90`,

        variant === "secondary" &&
          `border border-border bg-muted hover:bg-(--surface-hover)`,

        className,
      )}
      {...props}
    />
  );
}
