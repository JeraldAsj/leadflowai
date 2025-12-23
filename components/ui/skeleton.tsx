/**
 * Skeleton - Animated loading placeholder
 * @module Skeleton
 */

import { cn } from "@/lib/utils";
import * as React from "react";
import { Animated, View, type ViewProps } from "react-native";

/** Props for Skeleton component */
export interface SkeletonProps extends ViewProps {
  /** Width of skeleton (number for pixels, string for %) */
  width?: number | string;
  /** Height of skeleton (number for pixels, string for %) */
  height?: number | string;
  /** Border radius (default: 12) */
  borderRadius?: number;
  /** Whether to show shimmer animation (default: true) */
  shimmer?: boolean;
}

/**
 * Animated skeleton placeholder for loading states.
 * Shows a pulsing animation to indicate content is loading.
 *
 * @example
 * <Skeleton width={200} height={20} />
 * <Skeleton width="100%" height={100} borderRadius={24} />
 */
export const Skeleton = React.memo(function Skeleton({
  width = "100%",
  height = 20,
  borderRadius = 12,
  shimmer = true,
  className,
  style,
  ...props
}: SkeletonProps) {
  const opacity = React.useRef(new Animated.Value(0.3)).current;

  React.useEffect(() => {
    if (!shimmer) return;

    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.6,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );

    animation.start();

    return () => animation.stop();
  }, [opacity, shimmer]);

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius,
          backgroundColor: "rgba(255, 255, 255, 0.1)",
          opacity,
        },
        style,
      ]}
      className={cn("overflow-hidden", className)}
      {...props}
    />
  );
});

/** Props for SkeletonText component */
export interface SkeletonTextProps {
  /** Number of lines to show (default: 1) */
  lines?: number;
  /** Width of last line (default: "60%") */
  lastLineWidth?: number | string;
  /** Line height (default: 16) */
  lineHeight?: number;
  /** Gap between lines (default: 8) */
  gap?: number;
}

/**
 * Multi-line text skeleton for paragraphs.
 *
 * @example
 * <SkeletonText lines={3} />
 */
export const SkeletonText = React.memo(function SkeletonText({
  lines = 1,
  lastLineWidth = "60%",
  lineHeight = 16,
  gap = 8,
}: SkeletonTextProps) {
  return (
    <View style={{ gap }}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          height={lineHeight}
          width={i === lines - 1 && lines > 1 ? lastLineWidth : "100%"}
        />
      ))}
    </View>
  );
});

/** Props for SkeletonCircle component */
export interface SkeletonCircleProps {
  /** Diameter of circle (default: 48) */
  size?: number;
}

/**
 * Circular skeleton for avatars and icons.
 *
 * @example
 * <SkeletonCircle size={64} />
 */
export const SkeletonCircle = React.memo(function SkeletonCircle({
  size = 48,
}: SkeletonCircleProps) {
  return <Skeleton width={size} height={size} borderRadius={size / 2} />;
});
