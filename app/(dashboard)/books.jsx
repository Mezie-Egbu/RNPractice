import { StyleSheet } from "react-native";
import ThemedView from "../components/ThemedView";
import ThemedText from "../components/ThemedText";
import ThemedLink from "../components/ThemedLink";

export default function books() {
  return (
    <ThemedView style={styles.container} safe={true}>
      <ThemedText style={styles.title}>Your Books </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    // justifyContent: "center",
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
