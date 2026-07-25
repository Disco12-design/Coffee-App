import { View, Text, Image, TouchableOpacity, ScrollView } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../../../components/Header";
import { useCart } from "../../../context/CartContext";
import { COLORS } from "../../../constants";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function Cart() {
  const { cartItems, cartTotal } = useCart();
  const router = useRouter();
  const shipping = 35.0;
  const total = cartTotal + shipping;

  return (
    <SafeAreaView className="flex-1 bg-orange-100" edges={["top"]}>
      <Header title="cart" />

      {cartItems.length === 0 ? (
        <View className="flex-1 justify-center items-center gap-2">
          <TouchableOpacity
            onPress={() => router.push("/product/shop")}
            className="flex-row gap-2 items-center rounded-xl py-3 px-2 "
            style={{ backgroundColor: COLORS.secondary }}
          >
            <Ionicons name="cart" size={24} color={COLORS.surface} />
            <Text className="text-black text-xl font-medium">
              Your cart is empty.
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <ScrollView
            className="flex-1"
            showsVerticalScrollIndicator={false}
          >
            {cartItems.map((item) => (
              <View
                key={item.id}
                className="flex-row py-2 mt-2"
                style={{ backgroundColor: COLORS.primary }}
              >
                <Image
                  source={item.product.image[0]}
                  resizeMode="cover"
                  className="w-28 h-28 rounded-xl ml-3"
                />

                <View className="ml-3 flex-1">
                  <Text
                    className="font-medium text-xl"
                    style={{ color: COLORS.accent }}
                  >
                    {item.product.name}
                  </Text>

                  <Text
                    className="font-medium text-sm"
                    style={{ color: COLORS.surface }}
                  >
                    {item.product.description}
                  </Text>

                  <View
                    className="w-[30%] rounded-s-md items-center mt-2"
                    style={{ backgroundColor: COLORS.accent }}
                  >
                    <Text
                      className="font-medium text-xl"
                      style={{ color: COLORS.surface }}
                    >
                      R{item.product.price.toFixed(2)}
                    </Text>
                  </View>
                </View>
                {/* the delete button */}
                <TouchableOpacity className="mr-2 w-8 h-8 items-center">
                  <Ionicons
                    name="close"
                    size={24}
                    color={COLORS.accent}
                    style={{ backgroundColor: COLORS.surface }}
                    className="rounded-full"
                  />
                </TouchableOpacity>
                {/* the add to cart buttons */}
                <View className="absolute bottom-2 right-2 flex-row gap-3">
                  <TouchableOpacity
                    className="w-8 h-8 items-center justify-center rounded-s-md"
                    style={{ backgroundColor: COLORS.secondary }}
                  >
                    <Text className="text-xl text-white font-semibold">-</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    className="w-8 h-8 items-center justify-center rounded-s-md"
                    style={{ backgroundColor: COLORS.secondary }}
                  >
                    <Text className="text-xl text-white font-semibold">+</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </ScrollView>

          <View className="p-4 rounded-t-3xl shadow-sm" style={{backgroundColor:COLORS.primary}}>
            {/*subtotal*/}
            <View className="flex-row justify-between mb-2">
              <Text className="text-white text-xl" style={{color:COLORS.surface}}>Subtotal</Text>
              <Text className="text-xl font-bold " style={{color:COLORS.accent}}>R{cartTotal.toFixed(2)}</Text>
            </View>

            {/*shipping*/}
            <View className="flex-row justify-between mb-2">
              <Text className="text-white text-xl" style={{color:COLORS.surface}}>Shipping</Text>
              <Text className="text-xl font-bold"  style={{color:COLORS.accent}}>R{shipping.toFixed(2)}</Text>
            </View>
            {/*border*/}
            <View className=" border-b border-double mb-4 text-white" />
            {/*total*/}
            <View className="flex-row justify-between mb-2">
              <Text className="text-white text-xl" style={{color:COLORS.surface}}>Total</Text>
              <Text className="text-xl font-bold"  style={{color:COLORS.accent}}> {total.toFixed(2)}</Text>
            </View>

            <TouchableOpacity
              className="w-full py-4 items-center justify-center rounded-full" style={{backgroundColor:COLORS.secondary}}
              onPress={() => router.push("/product/checkout")}
            >
              <Text className="text-white text-xl">Checkout</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}