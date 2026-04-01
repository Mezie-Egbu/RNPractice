import { StyleSheet, Text } from "react-native";
import ThemedView from "../components/ThemedView";
import ThemedText from "../components/ThemedText";
import ThemedLink from "../components/ThemedLink";
import ThemedBtn from "../components/ThemedBtn";
import { useColorScheme } from "react-native";
import { Colors } from "../constatnts/Color";

export default function Login() {
  const theme = useColorScheme();
  const currentTheme = Colors[theme] ?? theme.light;

  const handlelogin = () => {
    console.log("login succesfull");
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>Login</ThemedText>
      <ThemedBtn onPress={handlelogin}>
        <Text style={{ color: currentTheme.textColor }}>Login</Text>
      </ThemedBtn>
      <ThemedLink href={"/register"} style={styles.link}>
        Register Instead
      </ThemedLink>
      <ThemedLink href={"#"} style={styles.link}>
        Back to Preview
      </ThemedLink>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontWeight: "bold",
    fontSize: 18,
    padding: 15,
  },
  link: {
    marginTop: 30,
    fontWeight: "bold",
    fontSize: 20,
  },
});
