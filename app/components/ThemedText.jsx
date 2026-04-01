import { Text } from "react-native";
import { useColorScheme } from "react-native";
import { Colors } from "../constatnts/Color";

export default function ThemedText({ children, style, ...props }) {
  const theme = useColorScheme();
  const currentTheme = Colors[theme] ?? theme.light;

  return (
    <Text
      style={[
        {
          color: currentTheme.textColor,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}
