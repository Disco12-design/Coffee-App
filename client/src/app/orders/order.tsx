import { FlatList, Image, Pressable, Text, View } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../../../components/Header";
import { useOrders } from "../../../context/OrderContext";
import { COLORS } from "../../../constants";
import { useRouter } from "expo-router";

export default function OrderScreen() {
  const { orders } = useOrders();
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-orange-100">
      <Header showBack title="My orders" />
      <FlatList
        data={orders}
        keyExtractor={(item) => item._id}
        contentContainerStyle={{ padding: 20, gap: 14, flexGrow: 1 }}
        ListEmptyComponent={
          <View className="flex-1 items-center justify-center">
            <Text className="text-lg font-semibold">No orders yet</Text>
            <Text className="mt-1 text-gray-500">Your placed orders will appear here.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <Pressable
            onPress={() => router.push(`/orders/${item._id}` as never)}
            className="rounded-2xl bg-white p-4"
          >
            <View className="mb-3 flex-row items-center justify-between">
              <View>
                <Text className="font-bold text-base">{item.orderNumber}</Text>
                <Text className="mt-1 text-xs text-gray-500">
                  {new Date(item.createdAt).toLocaleDateString()}
                </Text>
              </View>
              <View className="rounded-full bg-orange-100 px-3 py-1">
                <Text
                  className="text-xs font-semibold capitalize"
                  style={{ color: COLORS.primary }}
                >
                  {item.orderStatus}
                </Text>
              </View>
            </View>

            {item.items.map((orderItem, index) => (
              <View key={`${item._id}-${index}`} className="mb-3 flex-row items-center">
                {typeof orderItem.product !== "string" && orderItem.product.image?.[0] ? (
                  <Image
                    source={orderItem.product.image[0]}
                    className="mr-3 h-14 w-14 rounded-xl bg-orange-50"
                    resizeMode="cover"
                  />
                ) : (
                  <View className="mr-3 h-14 w-14 rounded-xl bg-orange-50" />
                )}
                <Text className="flex-1 text-gray-700" numberOfLines={1}>
                  {orderItem.quantity} x {orderItem.name}
                  {orderItem.size ? ` (${orderItem.size})` : ""}
                </Text>
                <Text className="font-medium">
                  R{(orderItem.price * orderItem.quantity).toFixed(2)}
                </Text>
              </View>
            ))}

            <View className="mt-2 flex-row justify-between border-t border-gray-200 pt-3">
              <Text className="font-bold">Total</Text>
              <Text className="font-bold" style={{ color: COLORS.primary }}>
                R{item.totalAmount.toFixed(2)}
              </Text>
            </View>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}
