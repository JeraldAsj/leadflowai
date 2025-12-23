/**
 * Badge component for status indicators, scores, confidence levels
 */

import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { View } from "react-native";

const badgeVariants = cva(
  "items-center justify-center rounded-full px-2.5 py-0.5",
  {
    variants: {
      variant: {
        default: "bg-primary",
        secondary: "bg-secondary",
        success: "bg-green-500",
        warning: "bg-yellow-500",
        destructive: "bg-destructive",
        outline: "border border-border bg-transparent",
        muted: "bg-muted",
      },
      size: {
        sm: "px-2 py-0.5",
        default: "px-2.5 py-0.5",
        lg: "px-3 py-1",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

const badgeTextVariants = cva("font-medium", {
  variants: {
    variant: {
      default: "text-primary-foreground",
      secondary: "text-secondary-foreground",
      success: "text-white",
      warning: "text-black",
      destructive: "text-destructive-foreground",
      outline: "text-foreground",
      muted: "text-muted-foreground",
    },
    size: {
      sm: "text-xs",
      default: "text-xs",
      lg: "text-sm",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

interface BadgeProps extends VariantProps<typeof badgeVariants> {
  className?: string;
  textClassName?: string;
  children: React.ReactNode;
}

const Badge = ({
  className,
  textClassName,
  variant,
  size,
  children,
}: BadgeProps) => (
  <View className={cn(badgeVariants({ variant, size }), className)}>
    <Text className={cn(badgeTextVariants({ variant, size }), textClassName)}>
      {children}
    </Text>
  </View>
);

/**
 * Score badge with automatic color based on value
 */
interface ScoreBadgeProps {
  score: number;
  showPercentage?: boolean;
  className?: string;
}

const ScoreBadge = ({
  score,
  showPercentage = true,
  className,
}: ScoreBadgeProps) => {
  const variant: BadgeProps["variant"] =
    score >= 80 ? "success" : score >= 60 ? "warning" : "destructive";

  return (
    <Badge variant={variant} className={className}>
      {score}
      {showPercentage && "%"}
    </Badge>
  );
};

/**
 * Confidence badge for OCR results
 */
interface ConfidenceBadgeProps {
  confidence: number;
  className?: string;
}

const ConfidenceBadge = ({ confidence, className }: ConfidenceBadgeProps) => {
  const variant: BadgeProps["variant"] =
    confidence >= 0.8
      ? "success"
      : confidence >= 0.5
      ? "warning"
      : "destructive";

  const label =
    confidence >= 0.8 ? "High" : confidence >= 0.5 ? "Medium" : "Low";

  return (
    <Badge variant={variant} size="sm" className={className}>
      {label} ({Math.round(confidence * 100)}%)
    </Badge>
  );
};

export { Badge, badgeVariants, ConfidenceBadge, ScoreBadge };
