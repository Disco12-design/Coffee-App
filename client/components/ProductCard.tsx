import { View, Text, TouchableOpacity, Image } from "react-native";
import React from "react";
import { ProductCardProps } from "../constants/types";
import { Link } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants";
import { useWishlist } from "../context/WishlistContext";


export default function ProductCard({ product }: ProductCardProps) {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isLiked = isInWishlist(product.id);

  return (
    <Link href={`/product/${product.id}`} asChild>
      <TouchableOpacity
        className="w-[48%] mb-4 bg-white rounded-lg overflow-hidden"
        onPress={(e) => {
          e.stopPropagation();
        }}
      >
        <View className="relative h-56">
          <Image
            source={product.image[0]}
            className="w-full h-full"
            resizeMode="cover"
          />

          {/* Favorite Icon */}
          <TouchableOpacity
            className="absolute top-2 right-2 bg-white rounded-full p-2"
            onPress={(e) => {
              e.stopPropagation();
              toggleWishlist(product);
            }}
          >
            <Ionicons
              name={isLiked ? "heart" : "heart-outline"}
              size={20}
              color={isLiked ? COLORS.error : COLORS.primary}
            />
          </TouchableOpacity>

          {/* Product Tag */}
          {product.tag && (
            <View
              className="absolute top-2 left-2 px-2 py-1 rounded-full"
              style={{ backgroundColor: COLORS.primary }}
            >
              <Text className="text-white text-xs font-semibold">
                {product.tag}
              </Text>
            </View>
          )}
        </View>

        <View className="p-3">
          <View className="flex-row gap-2 items-center">
            <Ionicons name="star" size={16} color="#FFD700" />

            <Text className="text-black font-bold text-sm">
              {product.ratings.average.toFixed(1)}
            </Text>

            <Text
              className="text-sm font-medium mb-1 flex-1"
              numberOfLines={1}
            >
              {product.name}
            </Text>
          </View>

          <View className="flex-row justify-center">
            <Text className="font-bold text-gray-600">
              R{product.price.toFixed(2)}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    </Link>
  );
}