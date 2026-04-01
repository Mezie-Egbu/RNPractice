import { Tabs } from "expo-router";
import { useColorScheme } from "react-native";
import { Colors } from "../constatnts/Color";
import { Ionicons } from "@expo/vector-icons";

export default function Dashboardlayout() {
  const theme = useColorScheme();
  const currentTheme = Colors[theme] ?? theme.light;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: currentTheme.backgroundColor,
        },
        tabBarActiveTintColor: theme === "light" ? "black" : "white",
        tabBarInactiveTintColor: "gray",
      }}
    >
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ focused }) => (
            <Ionicons
              size={24}
              name={focused ? "person" : "person-outline"}
              color={theme === "light" ? "black" : "white"}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="books"
        options={{
          title: "My Books",
          tabBarIcon: ({ focused }) => (
            <Ionicons
              size={24}
              name={focused ? "book" : "book-outline"}
              color={theme === "light" ? "black" : "white"}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="create"
        options={{
          title: "Create Books",
          tabBarIcon: ({ focused }) => (
            <Ionicons
              size={24}
              name={focused ? "create" : "create-outline"}
              color={theme === "light" ? "black" : "white"}
            />
          ),
        }}
      />
    </Tabs>
  );
}
