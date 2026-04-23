import * as React from "react";

import { cn } from "@/lib/utils";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "secondary" | "ghost" | "outline" | "destructive";
  size?: "default" | "sm" | "lg" | "icon";
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant = "default", size = "default", type = "button", ...props },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius)] text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
          size === "default" && "h-11 px-5",
          size === "sm" && "h-9 px-3",
          size === "lg" && "h-12 px-6 text-base",
          size === "icon" && "size-10",
          variant === "default" &&
            "bg-primary text-primary-foreground hover:opacity-90",
          variant === "secondary" &&
            "bg-secondary text-secondary-foreground hover:opacity-90",
          variant === "ghost" && "hover:bg-accent hover:text-accent-foreground",
          variant === "outline" &&
            "border border-input bg-transparent hover:bg-accent hover:text-accent-foreground",
          variant === "destructive" &&
            "bg-destructive text-destructive-foreground hover:opacity-90",
          className,
        )}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

