import { View, Text, ActivityIndicator, ScrollView, Image, Dimensions, TouchableOpacity,} from "react-native";
import React, { useEffect, useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Product } from "../../../constants/types";
// import { useCart } from "@/context/CartContext";
// import { useWishlist } from "@/context/WishlistContext";
import { SafeAreaView } from "react-native-safe-area-context";
import { COLORS } from "../../../constants";
import { Ionicons } from "@expo/vector-icons";
import Toast from "react-native-toast-message";
import { POPULAR } from "@/assets/assets";


export default function ProductDetails() {
  const { width } = Dimensions.get("window");

  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [isLiked, setIsLiked] = useState(false)

  // const { addToCart, cartItems, itemCount } = useCart();
  // const { toggleWishlist, isInWishlist } = useWishlist();

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const sizes = ["S", "M", "L"]; 
  

 const fetchPopular = () => {
  setProduct(POPULAR.find((p) => p.id === id) ?? null);
  setLoading(false);
};
  useEffect(() => {
    fetchPopular();
  }, [id]);

  if (loading) {
    return (
      <SafeAreaView className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" color={COLORS.accent} />
      </SafeAreaView>
    );
  }

  if (!product) {
    return (
      <SafeAreaView className="flex-1 justify-center items-center">
        <Text>Product not found</Text>
      </SafeAreaView>
    );
  }

  // const isLiked = isInWishlist(product._id);
  // const handleAddToCart = () => {
  //   if(!selectedSize){
  //     Toast.show({type:'info', text1: 'No size selected', text2:'Please select size'})
  //     return;
  //   }

  //   addToCart(product, selectedSize)
  // }
  return (
    <SafeAreaView className="flex-1 bg-orange-100">
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Product Images */}
        <View className="relative h-[450px] bg-gray-600 mb-10 rounded-3xl overflow-hidden ">
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            scrollEventThrottle={16}
            onScroll={(e) => {
              const slide = Math.ceil(
                e.nativeEvent.contentOffset.x /
                  e.nativeEvent.layoutMeasurement.width,
              );

              setActiveImageIndex(slide);
            }}
          >
            {product.image.map((img, index) => (
              <Image
                key={index}
                source={img}
                style={{ width: width, height: 450 }}
                resizeMode="cover"
              />
            ))}
          </ScrollView>

          {/* Top Buttons */}
          <View className="absolute top-10 left-4 right-6 flex-row justify-between z-10">
            {/* Back Button */}
            <TouchableOpacity
              className="bg-black/40 rounded-full w-10 h-10 justify-center items-center"
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={24} color={COLORS.background} />
            </TouchableOpacity>

            {/* Wishlist Button */}
            <TouchableOpacity
              className="bg-black/40 rounded-full w-10 h-10 justify-center items-center"
              // onPress={() => toggleWishlist(product)}
            >
              <Ionicons
                name={isLiked ? "heart" : "heart-outline"}
                size={24}
                color={isLiked ? COLORS.accent : COLORS.primary}
              />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
      
      {/*the top menu section */}
      <View className=" absolute self-center w-[80%] top-1/2 mt-14  rounded-3xl px-5 pt-4 pb-5  bg-[#4A2C1D]">
        <View className="flex-row justify-between items-start">
            <Text className="text-white font-semibold text-xl">{product.name}</Text>
            <View className="flex-row gap-2">
            <Text className="text-white">{product.ratings.average}</Text>
            <Ionicons name="star" size={16} color="#E9AB17"/>
            </View>
        </View>

        {/*the description section */}

          <View className="absolute mt-20 -ml-2">
            <View className="mt-3">
              <Text className="text-2xl font-bold">Description</Text>
            </View>
             <View className="mt-3 ">
              <Text>{product.description}</Text>
            </View>
            </View>

           {/* Size section*/}
            
            <View className="absolute mt-52">
               <Text className="text-2xl font-bold">Size</Text>

                 <View className="flex-row -px-2 gap-3 mt-3">
          {sizes?.map((size) => (
            <TouchableOpacity
              key={size}
              onPress={() => setSelectedSize(size)}
              className={`w-28 h-12 p-2 rounded-2xl items-center justify-center border ${
                selectedSize === size
                  ? "bg-[#D9A066] border-[#D9A066]"
                  : "bg-transparent border-[#4A3B34]"
              }`}
            >
              <Text
                className={`font-semibold ${
                  selectedSize === size ? "text-[#fffefd]" : "text-[#1B1210]"
                }`}
              >
                {size}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
            
            {/*buying section */}
            <View className="mt-5 flex-row justify-between">
              <View className="gap-2" >
                <Text className="text-base">Price</Text>
                <Text className="text-2xl font-extrabold">R{product.price.toFixed(2)}</Text>
              </View>
              
              <TouchableOpacity className=" bg-[#4A2C1D] w-[50%] rounded-full items-center justify-center  ">
                <Text className="text-white font-semibold text-xl"> Buy Now</Text>
              </TouchableOpacity>

            </View>


            </View>


      </View>
    </SafeAreaView>
  );
}