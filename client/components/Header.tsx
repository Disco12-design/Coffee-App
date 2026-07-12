import { View, Text, TouchableOpacity, Image } from "react-native";
import React from "react";
import { HeaderProps } from "../constants/types";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { COLORS } from "../constants";

export default function Header({ title,showBack,showSearch,showCart,showMenu,showLogo,}: HeaderProps) {
  const router = useRouter();
  const { itemCount } = { itemCount: 6 };

  return (
    <View className="flex-row items-center justify-between px-4 py-3 bg-white">
      {/*left side of the page */}
      <View className="flex-row items-center flex-1">
        {showBack && (
          <TouchableOpacity onPress={() => router.back()} className="mr-4">
            <Ionicons name="arrow-back" size={24} color="black" />
          </TouchableOpacity>
        )}

        {showMenu && (
          <TouchableOpacity
            onPress={() => router.push("/(tabs)/profile")}
            className="mr-4"
          >
            <Ionicons name="menu-outline" size={30} color={COLORS.primary} />
          </TouchableOpacity>
        )}

        {showLogo ? (
          <View className="flex-row items-center justify-between px-4 py-3 bg-white relative">
            <Image
              source={require("@/assets/coffee-logo.png")}
              style={{ width: "100%", height: 60 }}
              resizeMode="contain"
            />
          </View>
        ) : (
          title && (
            <Text className="text-xl font-bold text-black text-center flex-1 mr-8">
              {title}
            </Text>
          )
        )}
        {!title && !showSearch ? <View className="flex-1" /> : null}
      </View>

      {/*right side of the page */}
      <View className="flex-row items-center gap-4">
        {showSearch && (
          <TouchableOpacity>
            <Ionicons name="search-outline" size={24} color={COLORS.primary} />
          </TouchableOpacity>
        )}

        {showCart && (
          <TouchableOpacity onPress={() => router.push("/(tabs)/cart")}> 
            {/* this is how you navigate to a different page */}
            <View className="relative">
              <Ionicons name="bag-outline" size={28} color={COLORS.primary} />
              <View className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-red-500 items-center justify-center">
                <Text className="text-xs text-white font-bold">
                  {itemCount}
                </Text>
              </View>
            
            </View>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}
