import { Tabs } from "expo-router";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { View } from "react-native";
import { COLORS } from "../../../constants";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarInactiveTintColor: "#4A2C1D",
        tabBarActiveTintColor: "#D4A574", 
        tabBarShowLabel: true,
        tabBarStyle: {
          // backgroundColor: #FFFDF9,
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
      {/* Cart */}
      <Tabs.Screen
        name="cart"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "cart" : "cart-outline"}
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