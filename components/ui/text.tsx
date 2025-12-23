import { cn } from "@/lib/utils";
import * as React from "react";
import { Text as RNText, TextProps as RNTextProps } from "react-native";

interface TextProps extends RNTextProps {
  className?: string;
}

const Text = React.forwardRef<RNText, TextProps>(
  ({ className, ...props }, ref) => {
    return (
      <RNText
        ref={ref}
        className={cn("text-base text-foreground", className)}
        {...props}
      />
    );
  }
);

Text.displayName = "Text";

export { Text };
export type { TextProps };
