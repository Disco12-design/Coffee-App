import { View, Text, Image } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../../../components/Header";
import { useCart } from "../../../context/CartContext";
import { COLORS } from "../../../constants";

export default function cart() {
  const { cartItems } = useCart();
  return (
    <SafeAreaView className="flex-1 bg-orange-100" edges={["top"]}>
      <Header title="cart" />

      {cartItems.map((item) => (
        <View className="flex-row py-2 mt-2 " key={item.id} style={{backgroundColor:COLORS.primary}}>
          <Image source={item.product.image[0]} resizeMode="cover" className="flex-row w-28 h-28 rounded-xl ml-3 m" />
          <View className="ml-3 flex-1">
            <Text className="font-medium text-xl" style={{color:COLORS.accent}}>{item.product.name}</Text>
            <Text className="font-medium text-sm" style={{color:COLORS.surface}}>{item.product.description}</Text>
          </View>
          </View>
         
      ))}
    </SafeAreaView>
  );
}
