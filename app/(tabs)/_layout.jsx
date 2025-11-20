import { Tabs } from "expo-router";
import { AntDesign, FontAwesome, Ionicons } from "@expo/vector-icons";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#A52A2A",
        tabBarInactiveTintColor: "#6C757D",
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="LegalComplianceInformation"
        options={{
          title: "Legal Info",
          tabBarIcon: ({ color, size }) => (
            // <Ionicons name="home" size={size} color={color} />
            <FontAwesome name="legal" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="UserTutorial"
        options={{
          title: "Tutorial",
          tabBarIcon: ({ color, size }) => (
            // <Ionicons name="home" size={size} color={color} />
            <AntDesign name="customerservice" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="Settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
