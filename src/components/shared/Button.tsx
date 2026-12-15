import Link from "next/link";
import type {MouseEventHandler, ReactNode } from "react";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

const base =
  "inline-flex w-full items-center justify-center gap-2 rounded-md px-8 py-4 text-[15px] font-medium tracking-[0.01em] transition-all duration-150 ease-out focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-text-primary sm:w-auto";

const variants = {
  primary: "relative bg-text-primary text-bg hover:bg-[#EAEAEA] active:scale-[0.98]",
  secondary:
    "relative border border-border text-text-primary hover:border-accent hover:bg-bg-hover",
};

/**
 * Two variants only, per Design System §8. Matches the Hero CTAs exactly
 * so button styling stays identical everywhere it appears.
 */
export function Button({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
  onClick,
}: ButtonProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`${base} ${variants[variant]} ${className}`}
    >
      <span
        aria-hidden="true"
        className={variant === "primary" ? "glass-shine" : "border-light"}
      />
      {children}
    </Link>
  );
}
