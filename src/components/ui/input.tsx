import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Eye, EyeOff } from "lucide-react";

import { cn } from "@/src/lib/utils";
import { Label } from "./label";

const inputVariants = cva(
  "file:text-foreground color-border placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex w-full min-w-0 rounded-md border bg-transparent text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
  {
    variants: {
      size: {
        small: "h-10 px-4 py-2",
        medium: "h-12 px-3 py-2",
        large: "h-14 px-6 py-2",
      },
      error: {
        true: "ring-destructive/20 dark:ring-destructive/40 border-destructive",
        false: "",
      },
    },
    defaultVariants: {
      size: "medium",
      error: false,
    },
  }
);

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
    Omit<VariantProps<typeof inputVariants>, "error"> {
  label?: string;
  error?: string;
  leftIcon?: React.JSX.Element;
  rightIcon?: React.JSX.Element;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type,
      size,
      label,
      error,
      leftIcon,
      rightIcon,
      required,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = React.useState(false);
    const isPasswordType = type === "password";
    const inputType = isPasswordType && showPassword ? "text" : type;

    const togglePasswordVisibility = () => {
      setShowPassword(!showPassword);
    };

    const endIcon = React.useMemo(() => {
      if (type === "password") {
        const IconSee = showPassword ? EyeOff : Eye;
        return (
          <div className="absolute text-muted-foreground cursor-pointer right-3 flex items-center">
            <IconSee
              className="hover:text-foreground"
              size={18}
              onClick={togglePasswordVisibility}
            />
          </div>
        );
      }

      if (!rightIcon) return null;

      return (
        <div className="absolute text-muted-foreground right-3 flex items-center">
          {rightIcon}
        </div>
      );
    }, [showPassword, type, rightIcon]);

    return (
      <div className="w-full flex flex-col gap-2">
        {label && (
          <Label htmlFor={props.id} className="gap-1">
            {label}
            {required && <span className="text-status-danger">*</span>}
          </Label>
        )}
        <div className="relative flex items-center">
          {!!leftIcon && (
            <div className="absolute left-3 flex items-center text-muted-foreground">
              {React.cloneElement(leftIcon, {
                size: 18,
              })}
            </div>
          )}
          <input
            ref={ref}
            type={inputType}
            data-slot="input"
            data-testid={`input-${props?.id}`}
            className={cn(
              inputVariants({
                size: size as "small" | "medium" | "large" | undefined,
                error: !!error,
              }),
              leftIcon && "pl-10",
              endIcon && "pr-10",
              className
            )}
            aria-invalid={!!error || undefined}
            {...props}
          />
          {endIcon}
        </div>
        {error && <p className="text-destructive text-sm">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";

export { Input, inputVariants };
