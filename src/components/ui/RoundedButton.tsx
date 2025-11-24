import Link from "next/link";
import { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

type RoundedButtonProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  icon?: ReactNode;
  href?: string;
  fullWidth?: boolean;
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const variantStyles: Record<NonNullable<RoundedButtonProps["variant"]>, string> = {
  primary:
    "bg-brand-blue text-brand-white shadow-brand-soft hover:translate-y-0.5 hover:bg-brand-blue/90",
  secondary:
    "bg-brand-yellow text-brand-navy shadow-brand-card hover:bg-brand-yellow/90 hover:-translate-y-0.5",
  ghost:
    "bg-brand-white/70 text-brand-navy border border-brand-blue/30 hover:border-brand-blue hover:bg-brand-white",
};

export function RoundedButton({
  children,
  variant = "primary",
  icon,
  href,
  fullWidth,
  className,
  ...buttonProps
}: RoundedButtonProps) {
  const classes = cn(
    "rounded-full px-6 py-3 text-base font-semibold inline-flex items-center justify-center gap-2 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-blue",
    fullWidth && "w-full",
    variantStyles[variant],
    className,
  );

  const content = (
    <>
      {icon && <span className="text-xl leading-none">{icon}</span>}
      <span>{children}</span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  const { type, ...restButtonProps } = buttonProps;

  return (
    <button type={type ?? "button"} className={classes} {...restButtonProps}>
      {content}
    </button>
  );
}
