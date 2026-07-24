import { View, Text, ScrollView,TouchableOpacity } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../../../components/Header";
import { useWishlist } from "../../../context/WishlistContext";
import { Color, useRouter } from "expo-router";
import ProductCard from "../../../components/ProductCard";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../../constants";

export default function favorite() {
  const { wishlist } = useWishlist();
  const router = useRouter();
  return (
    <SafeAreaView className="flex-1 bg-orange-100" edges={["top"]}>
      <Header title="Favorite" showCart />

      {wishlist.length > 0 ? (
        <ScrollView
          className="flex-1 px-4 mt-4"
          showsVerticalScrollIndicator={false}
        >
          <View className="flex-row flex-wrap justify-between">
          
            {wishlist.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </View>
        </ScrollView>
      ) : (
        <View className="flex-1 items-center justify-center " >
          <Text className="text-black text-xl">
            Your wishlist is empty
          </Text>
          <TouchableOpacity
            className=" rounded-full flex-row mt-4"
            onPress={() => router.push("/product/shop")}
          >
      
            <View className="flex-row gap-4 py-2 px-5 justify-center items-center rounded-lg" style={{backgroundColor : COLORS.primary}}>
              <Ionicons
                name="basket-outline"
                size={24}
                color={COLORS.accent}
              />
              <Text className="text-white">View shop</Text>{" "}
            </View>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}
