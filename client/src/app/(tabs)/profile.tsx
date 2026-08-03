import { View, Text, ScrollView, Image, TouchableOpacity } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../../../components/Header";
import { dummyUser } from "@/assets/assets";
import { COLORS, PROFILE_MENU } from "../../../constants";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function profile() {
  return (
    <SafeAreaView className="flex-1 bg-orange-100" edges={["top"]}>
      <Header title="Profile" />
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View
          className="w-full h-[120%] items-center flex-1"
          style={{ backgroundColor: COLORS.secondary }}
        >
          <View className="mt-10 border-2 border-white rounded-2xl py-4 px-4">
            <Image source={{ uri: dummyUser.imageUrl }} className="w-36 h-36" />
          </View>
          <View className="flex-row gap-2 mt-2">
            <Text
              className="text-2xl font-bold"
              style={{ color: COLORS.border }}
            >
              {dummyUser.firstName}
            </Text>
            <Text
              className="text-2xl font-bold"
              style={{ color: COLORS.border }}
            >
              {dummyUser.lastName}
            </Text>
          </View>
          <View>
            <Text
              className="text-xl font-bold"
              style={{ color: COLORS.background }}
            >
              {dummyUser.email}
            </Text>
          </View>
        </View>

        {/*menu section of the show */}
        <View
          className="  border mt-24 border-gray-600  "
          style={{ backgroundColor: COLORS.surface }}
        >
          {PROFILE_MENU.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              className={`flex-row items-center p-4 ${
                index !== PROFILE_MENU.length - 1
                  ? "border-b border-gray-100"
                  : ""
              }`}
              onPress={() => router.push(item.route as any)}
            >
              <View className="w-10 h-10 items-center justify-center">
                <Ionicons
                  name={item.icon as any}
                  size={20}
                  color={COLORS.accent}
                />
              </View>

              <View className="flex-row items-center justify-between flex-1">
                <Text>{item.title}</Text>

                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={COLORS.primary}
                />
              </View>
            </TouchableOpacity>
          ))}

          {/* Logout */}
          <TouchableOpacity
            className="items-center mt-2"
            onPress={() => router.replace("/")}
            accessibilityRole="button"
            accessibilityLabel="Log out"
          >
            <Text className="bg-black px-5 py-3 rounded-full text-white font-medium">
              Logout
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
