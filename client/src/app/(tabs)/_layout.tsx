import { Tabs } from "expo-router";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { View } from "react-native";
import { COLORS } from "../../../constants";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarInactiveTintColor: COLORS.background,
        tabBarActiveTintColor: COLORS.accent, 
        tabBarShowLabel: true,
        tabBarStyle: {
          backgroundColor: COLORS.primary,
          borderTopWidth: 1,
          borderTopColor: "#EBECF0",
          height: 70,
          paddingTop: 8,
        },
      }}
    >
      {/* Home */}
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              size={26}
              color={COLORS.accent}
            />
          ),
        }}
      />

      {/* Menu / Shop */}
     <Tabs.Screen
  name="shop"
  options={{
    title: "Shop",
    tabBarIcon: ({ color, focused }) => (
      <View className="relative">
        <MaterialCommunityIcons
          name={focused ? "coffee" : "coffee-outline"}
          size={28}
          color={COLORS.accent}
        />

        {/* Notification Dot */}
        <View className="absolute -top-2 -right-2 h-3 w-3 rounded-full bg-accent" />
      </View>
    ),
  }}
/>

      {/* Favorites */}
      <Tabs.Screen
        name="favorite"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "heart" : "heart-outline"}
              size={26}
              color={COLORS.accent}
            />
          ),
        }}
      />

      {/* Profile */}
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "person-circle" : "person-circle-outline"}
              size={28}
              color={COLORS.accent}
            />
          ),
        }}
      />
    </Tabs>
  );
}