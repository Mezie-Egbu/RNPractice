import { StyleSheet } from "react-native";
import ThemedView from "../components/ThemedView";
import ThemedText from "../components/ThemedText";
import ThemedLink from "../components/ThemedLink";

export default function Create() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>Add a New Book </ThemedText>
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
