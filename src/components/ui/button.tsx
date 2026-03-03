import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";

import { cn } from "@/src/lib/utils";

const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20  aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
        outline:
          "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        danger:
          "bg-status-danger text-white shadow-xs hover:bg-status-danger/90 focus-visible:ring-status-danger/20",
        warning:
          "bg-status-warning text-white shadow-xs hover:bg-status-warning/90 focus-visible:ring-status-warning/20",
        success:
          "bg-status-success text-white shadow-xs hover:bg-status-success/90 focus-visible:ring-status-success/20",
      },
      size: {
        small: "h-10 px-4 py-2 has-[>svg]:px-3",
        medium: "h-12 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        large: "h-14 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9!",
      },
      isLoading: {
        true: "cursor-not-allowed",
        false: undefined,
      },
      fullWidth: {
        true: "w-full",
        false: undefined,
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "medium",
      isLoading: false,
      fullWidth: true,
    },
  }
);

export interface ButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
}

function Button({
  className,
  variant,
  size,
  asChild = false,
  loading = false,
  fullWidth = true,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(
        buttonVariants({
          variant,
          size,
          className,
          isLoading: loading,
          fullWidth,
        })
      )}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? <Loader2 className="animate-spin" /> : props.children}
    </Comp>
  );
}

export { Button, buttonVariants };
