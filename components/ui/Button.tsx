import Link from "next/link";
import { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "dark" | "outline";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-orange text-white hover:bg-orange-hover",
  dark: "bg-brown-900 text-white hover:bg-brown-800",
  outline:
    "bg-transparent border-[1.5px] border-brown-900 text-brown-900 hover:bg-brown-900 hover:text-cream",
};

const baseClasses =
  "inline-flex items-center justify-center rounded-[2px] font-semibold transition-colors duration-200 cursor-pointer";

export function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
