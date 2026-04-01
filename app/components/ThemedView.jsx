import { View } from "react-native";
import { useColorScheme } from "react-native";
import { Colors } from "../constatnts/Color";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ThemedView({
  children,
  style,
  safe = false,
  ...props
}) {
  const theme = useColorScheme();
  const currentTheme = Colors[theme] ?? theme.light;

  if (!safe)
    return (
      <View
        style={[
          {
            backgroundColor: currentTheme.backgroundColor,
            color: currentTheme.textColor,
          },
          style,
        ]}
      >
        {children}
      </View>
    );

  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        {
          backgroundColor: currentTheme.backgroundColor,
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
          color: currentTheme.textColor,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
