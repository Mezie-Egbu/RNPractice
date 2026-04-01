import { Text, View, StyleSheet } from "react-native";
import ThemedView from "../components/ThemedView";
import ThemedText from "../components/ThemedText";
import ThemedLink from "../components/ThemedLink";
import ThemedBtn from "../components/ThemedBtn";
import { useColorScheme } from "react-native";
import { Colors } from "../constatnts/Color";

export default function Register() {
  const theme = useColorScheme();
  const currentTheme = Colors[theme] ?? theme.light;

  const handleRegister = () => {
    console.log("Registration succesfull");
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>Register</ThemedText>
      <ThemedBtn onPress={handleRegister}>
        <Text style={{ color: currentTheme.textColor }}>Register</Text>
      </ThemedBtn>
      <ThemedLink href={"/login"} style={styles.link}>
        Login Instead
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
