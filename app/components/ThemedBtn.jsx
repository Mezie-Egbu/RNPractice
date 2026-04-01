import { Pressable } from "react-native";
import { useColorScheme } from "react-native";
import { Colors } from "../constatnts/Color";

export default function ThemedBtn({ style, ...props }) {
  const theme = useColorScheme();
  const currentTheme = Colors[theme] ?? theme.light;

  return (
    <Pressable
      style={({ pressed }) => [
        {
          backgroundColor: currentTheme.backgroundColor,
          borderWidth: 3,
          borderColor: theme === "light" ? "black" : "white",
          padding: 8,
          paddingHorizontal: 15,
          borderRadius: 10,
        },
        pressed && { backgroundColor: "grey" },
        style,
      ]}
      {...props}
    />
  );
}

//`3px solid ${theme === "light" ? "black" : "white"}`
