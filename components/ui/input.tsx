/**
 * Input component with label and optional error state
 */

import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import * as React from "react";
import { TextInput, TextInputProps, View } from "react-native";

interface InputProps extends TextInputProps {
  className?: string;
  containerClassName?: string;
  label?: string;
  error?: string;
  rightElement?: React.ReactNode;
}

const Input = React.forwardRef<TextInput, InputProps>(
  (
    {
      className,
      containerClassName,
      label,
      error,
      rightElement,
      editable = true,
      ...props
    },
    ref
  ) => {
    return (
      <View className={cn("gap-1.5", containerClassName)}>
        {label && (
          <Text className="text-sm font-medium text-foreground">{label}</Text>
        )}
        <View className="relative">
          <TextInput
            ref={ref}
            className={cn(
              "h-12 rounded-lg border bg-background px-4 text-base text-foreground",
              error ? "border-destructive" : "border-input",
              !editable && "bg-muted text-muted-foreground",
              rightElement && "pr-12",
              className
            )}
            placeholderTextColor="#71717a"
            editable={editable}
            {...props}
          />
          {rightElement && (
            <View className="absolute right-3 top-0 bottom-0 justify-center">
              {rightElement}
            </View>
          )}
        </View>
        {error && <Text className="text-sm text-destructive">{error}</Text>}
      </View>
    );
  }
);

Input.displayName = "Input";

export { Input };
