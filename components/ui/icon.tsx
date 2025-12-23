/**
 * Icon wrapper component for Lucide icons
 * Usage: <Icon as={LayoutDashboard} size={24} className="text-foreground" />
 *
 * This follows the React Native Reusables pattern for wrapping Lucide icons
 * to avoid importing each icon individually with custom props.
 */

import type { LucideIcon } from "lucide-react-native";
import { cssInterop } from "nativewind";

// Apply NativeWind className support to icon components
function interopIcon(icon: LucideIcon) {
  cssInterop(icon, {
    className: {
      target: "style",
      nativeStyleToProp: {
        color: true,
        opacity: true,
      },
    },
  });
}

export { interopIcon };

interface IconProps {
  as: LucideIcon;
  size?: number;
  className?: string;
  strokeWidth?: number;
  color?: string;
}

/**
 * Generic Icon wrapper component
 * Allows using className for styling with NativeWind
 */
export function Icon({
  as: IconComponent,
  size = 24,
  className,
  strokeWidth = 2,
  color,
}: IconProps) {
  // Apply interop on first render
  interopIcon(IconComponent);

  return (
    <IconComponent
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      color={color}
    />
  );
}
