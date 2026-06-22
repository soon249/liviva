import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "accent" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-primary-fg hover:bg-primary-hover shadow-sm",
  accent: "bg-accent text-[#0d1b34] hover:bg-accent-hover shadow-sm",
  outline: "border border-border bg-transparent text-foreground hover:bg-surface-2",
  ghost: "bg-transparent text-foreground hover:bg-surface-2",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-13 px-8 text-base",
};

type ButtonProps = React.ComponentProps<"a"> & {
  href: string;
  variant?: Variant;
  size?: Size;
};

function isInternal(href: string) {
  return href.startsWith("/") || href.startsWith("#");
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  href,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98]",
    variants[variant],
    sizes[size],
    className,
  );

  if (isInternal(href)) {
    return (
      <Link {...(props as Omit<React.ComponentProps<typeof Link>, "href">)} href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <a {...props} href={href} className={classes}>
      {children}
    </a>
  );
}
