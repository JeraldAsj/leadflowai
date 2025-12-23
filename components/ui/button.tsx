import { Gradient } from "@/components/ui/gradient";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { Pressable, PressableProps, View } from "react-native";

const buttonVariants = cva(
  "flex-row items-center justify-center gap-2 rounded-2xl",
  {
    variants: {
      variant: {
        default: "bg-primary active:opacity-90",
        destructive: "bg-destructive active:opacity-90",
        outline: "border border-input bg-background active:bg-accent",
        secondary: "bg-secondary active:opacity-80",
        ghost: "active:bg-accent",
        link: "",
        premium: "overflow-hidden",
      },
      size: {
        default: "h-14 px-6 py-4",
        sm: "h-10 px-4",
        lg: "h-16 px-10",
        icon: "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

const buttonTextVariants = cva("text-base font-bold tracking-tight", {
  variants: {
    variant: {
      default: "text-primary-foreground",
      destructive: "text-destructive-foreground",
      outline: "text-foreground",
      secondary: "text-secondary-foreground",
      ghost: "text-foreground",
      link: "text-primary underline",
      premium: "text-primary-foreground",
    },
    size: {
      default: "",
      sm: "text-sm",
      lg: "text-lg",
      icon: "",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

interface ButtonProps
  extends PressableProps,
    VariantProps<typeof buttonVariants> {
  className?: string;
  textClassName?: string;
  children?: React.ReactNode;
}

const Button = React.forwardRef<View, ButtonProps>(
  (
    { className, textClassName, variant, size, children, disabled, ...props },
    ref
  ) => {
    const isPremium = variant === "premium";

    const content =
      typeof children === "string" ? (
        <Text
          className={cn(buttonTextVariants({ variant, size }), textClassName)}
        >
          {children}
        </Text>
      ) : (
        children
      );

    return (
      <Pressable
        ref={ref}
        className={cn(
          buttonVariants({ variant, size }),
          !isPremium && "shadow-sm",
          disabled && "opacity-50",
          className
        )}
        disabled={disabled}
        {...props}
      >
        {isPremium ? (
          <Gradient
            style={{
              ...StyleSheet.absoluteFillObject,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {content}
          </Gradient>
        ) : (
          content
        )}
      </Pressable>
    );
  }
);

import { StyleSheet } from "react-native";

Button.displayName = "Button";

export { Button, buttonTextVariants, buttonVariants };
export type { ButtonProps };
