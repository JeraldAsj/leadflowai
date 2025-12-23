/**
 * Card component - container for lead cards, OCR results, etc.
 * Follows compound component pattern
 */

import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import * as React from "react";
import { Pressable, PressableProps, View, ViewProps } from "react-native";

interface CardProps extends ViewProps {
  className?: string;
  variant?: "default" | "highlighted" | "muted";
}

const Card = React.forwardRef<View, CardProps>(
  ({ className, variant = "default", ...props }, ref) => {
    const variants = {
      default: "bg-white/5 border-white/10 shadow-sm",
      highlighted: "bg-primary/5 border-primary/30 shadow-md",
      muted: "bg-muted/50 border-muted shadow-none",
    };

    return (
      <View
        ref={ref}
        className={cn("rounded-[48px] border", variants[variant], className)}
        {...props}
      />
    );
  }
);

Card.displayName = "Card";

interface CardHeaderProps extends ViewProps {
  className?: string;
}

const CardHeader = React.forwardRef<View, CardHeaderProps>(
  ({ className, ...props }, ref) => (
    <View
      ref={ref}
      className={cn("flex-row items-center justify-between mb-3", className)}
      {...props}
    />
  )
);

CardHeader.displayName = "CardHeader";

interface CardTitleProps {
  className?: string;
  children: React.ReactNode;
}

const CardTitle = ({ className, children }: CardTitleProps) => (
  <Text className={cn("text-lg font-semibold text-foreground", className)}>
    {children}
  </Text>
);

interface CardContentProps extends ViewProps {
  className?: string;
}

const CardContent = React.forwardRef<View, CardContentProps>(
  ({ className, ...props }, ref) => (
    <View ref={ref} className={cn("gap-2", className)} {...props} />
  )
);

CardContent.displayName = "CardContent";

interface CardFooterProps extends ViewProps {
  className?: string;
}

const CardFooter = React.forwardRef<View, CardFooterProps>(
  ({ className, ...props }, ref) => (
    <View
      ref={ref}
      className={cn(
        "flex-row items-center gap-2 mt-3 pt-3 border-t border-border",
        className
      )}
      {...props}
    />
  )
);

CardFooter.displayName = "CardFooter";

interface PressableCardProps extends PressableProps {
  className?: string;
  variant?: "default" | "highlighted" | "muted";
}

const PressableCard = React.forwardRef<View, PressableCardProps>(
  ({ className, variant = "default", ...props }, ref) => {
    const variants = {
      default:
        "bg-white/5 border-white/10 shadow-sm active:bg-accent/10 active:scale-[0.98]",
      highlighted:
        "bg-primary/5 border-primary/30 shadow-md active:bg-primary/10 active:scale-[0.98]",
      muted:
        "bg-muted/50 border-muted shadow-none active:bg-muted/80 active:scale-[0.98]",
    };

    return (
      <Pressable
        ref={ref}
        className={cn(
          "rounded-[48px] border p-5 transition-transform",
          variants[variant],
          className
        )}
        {...props}
      />
    );
  }
);

PressableCard.displayName = "PressableCard";

export { Card, CardContent, CardFooter, CardHeader, CardTitle, PressableCard };
