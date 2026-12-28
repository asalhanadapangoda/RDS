import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rds-gold disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        gold: "bg-rds-gold text-rds-carbon hover:bg-rds-gold-bright active:bg-rds-gold-bronze",
        carbon: "bg-rds-carbon text-white hover:bg-rds-graphite",
        outline:
          "border border-rds-silver/40 bg-transparent text-current hover:border-rds-gold hover:text-rds-gold",
        ghost: "bg-transparent text-current hover:bg-rds-graphite/10",
        avelora: "bg-avelora-walnut text-avelora-ivory hover:bg-avelora-walnut/90",
      },
      size: {
        sm: "h-9 px-4 text-xs uppercase tracking-widest",
        md: "h-11 px-6 text-sm",
        lg: "h-13 px-8 text-sm uppercase tracking-wider",
      },
    },
    defaultVariants: {
      variant: "gold",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { buttonVariants };
