import { Link } from "expo-router";
import { useColorScheme } from "react-native";
import { Colors } from "../constatnts/Color";

export default function ThemedLink({ children, style, href, ...props }) {
  const theme = useColorScheme();
  const currentTheme = Colors[theme] ?? theme.light;

  return (
    <Link
      href={href}
      style={[
        {
          color: currentTheme.textColor,
        },
        style,
      ]}
    >
      {children}
    </Link>
  );
}
