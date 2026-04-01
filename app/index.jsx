import { StyleSheet, Text, View, Image } from "react-native";
import Logo from "../assets/img/logo.jpg";
import ThemedView from "./components/ThemedView";
import ThemedText from "./components/ThemedText";
import ThemedLink from "./components/ThemedLink";

export default function Home() {
  return (
    <ThemedView style={styles.container}>
      <Image style={styles.logo} source={Logo} />
      <ThemedText style={styles.title}>Royalty</ThemedText>
      <ThemedLink href="/login" style={styles.link}>
        Login
      </ThemedLink>
      <ThemedLink href="/register" style={styles.link}>
        Register
      </ThemedLink>

      <View style={styles.card}>
        <Text>Best Experience</Text>
      </View>
      <ThemedLink style={styles.link} href={"/profile"}>
        Profile
      </ThemedLink>
      <ThemedLink style={styles.link} href={"/create"}>
        Create a Book
      </ThemedLink>
      <ThemedLink style={styles.link} href={"/books"}>
        Your Books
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
  },

  card: {
    backgroundColor: "#eeeeee",
    padding: 20,
    borderRadius: 10,
    boxShadow: "2px 4px 6px rgba(0,0,0,0.1)",
    marginTop: 20,
  },
  logo: {
    width: "60%",
    height: "29%",
    borderRadius: 20,
    marginBottom: 19,
  },
  link: {
    marginTop: 30,
    fontWeight: "bold",
    fontSize: 20,
  },
});
