import { View, Text, TextInput, TouchableOpacity, Image, ScrollView, ActivityIndicator, Dimensions } from "react-native";
import React, { useState } from "react";
import { Product } from "../../../constants/types";
import Header from "../../../components/Header";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../../constants";
import { CATEGORY } from "@/assets/assets";
import ProductCard from "../../../components/ProductCard";
import { POPULAR } from "@/assets/assets";

const { width } = Dimensions.get("window");

export default function shop() {
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(2);
  const [searchProduct, setSearchProduct] = useState("");

  const filteredProducts = POPULAR.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchProduct.toLowerCase());

    const matchesCategory =
      selectedCategory === 1 || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <SafeAreaView className="flex-1 bg-orange-100">
      <Header title="Menu" showBack showCart />

      <View className="items-center">
        <View className="flex-row items-center bg-slate-50 mt-4 py-2 px-2 rounded-full w-[95%] gap-2">
          <Ionicons
            name="search"
            size={20}
            color={COLORS.primary}
            className="text-xl"
          />
          <TextInput
            placeholder="Search"
            placeholderTextColor={COLORS.secondary}
            className="font-medium text-xl flex-1"
            value={searchProduct}
            onChangeText={setSearchProduct}
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingRight: 6 }}
          className="w-full"
        >
          {CATEGORY.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              onPress={() => setSelectedCategory(cat.id)}
              className="mr-4 items-center mt-3"
            >
              <View
                className="w-20 h-20 rounded-xl justify-center items-center"
                style={{
                  backgroundColor:
                    selectedCategory === cat.id ? COLORS.accent : COLORS.surface,
                }}
              >
                <Image
                  source={cat.image}
                  style={{ width: 40, height: 40 }}
                  resizeMode="contain"
                />
              </View>

              <Text
                className="mt-2 font-medium"
                style={{
                  color: selectedCategory === cat.id ? COLORS.secondary : "#555",
                }}
              >
                {cat.name}
              </Text>

              {/* the underline section of the app */}
              <View
                className="mt-1 w-10 h-[2px] rounded-full"
                style={{
                  width: selectedCategory === cat.id ? 64 : 0,
                  backgroundColor: COLORS.background,
                }}
              />
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="">
          {loading ? (
            <ActivityIndicator size="large" color={COLORS.primary} className="top-72" />
          ) : filteredProducts.length === 0 ? (
            <Text className="text-center mt-10 text-gray-400">No products found</Text>
          ) : (
            <View className="mt-5 flex-row flex-wrap justify-between px-2">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}