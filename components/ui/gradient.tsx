import { LinearGradient } from "expo-linear-gradient";
import * as React from "react";
import { ColorValue, StyleSheet, ViewProps } from "react-native";

interface GradientProps extends ViewProps {
  colors?: readonly [ColorValue, ColorValue, ...ColorValue[]];
  start?: { x: number; y: number };
  end?: { x: number; y: number };
  children?: React.ReactNode;
}

export function Gradient({
  colors = ["hsl(199, 65%, 50%)", "hsl(199, 65%, 55%)"],
  start = { x: 0, y: 0 },
  end = { x: 1, y: 1 },
  style,
  children,
  ...props
}: GradientProps) {
  return (
    <LinearGradient
      colors={colors}
      start={start}
      end={end}
      style={[styles.gradient, style]}
      {...props}
    >
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    borderRadius: 8,
  },
});
