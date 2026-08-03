import { View, Text, Image, TouchableOpacity } from "react-native";
import React from "react";
import { COLORS } from "../../constants";
import { useRouter } from "expo-router";

// Turns a "#rrggbb" hex string into an "rgba(r,g,b,a)" string so we can
// layer a translucent coffee-colored fill behind the hero image.
function hexToRgba(hex: string, alpha: number) {
  const clean = hex.replace("#", "");
  const bigint = parseInt(clean, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default function Welcome() {

  const router = useRouter()
  return (
    <View
      className="flex-1"
      style={{ backgroundColor: COLORS.surface }}
    >
      {/* Logo / Top Image */}
      <View className="items-center pt-8">
        <Image
          source={require("../../assets/welcome/welcome-1.png")}
          style={{
            width: 220,
            height: 220,
          }}
          resizeMode="contain"
        />
      </View>

      {/* Main Heading */}
      <View className="absolute top-[32%] left-0">
        <Text
          className="text-4xl font-extrabold ml-5"
          style={{ color: COLORS.primary }}
        >
          Good Coffee.
        </Text>

        <Text
          className="text-4xl font-extrabold ml-5"
          style={{ color: COLORS.primary }}
        >
          Good moments.
        </Text>
      </View>

      {/* Description */}
      <View className="absolute top-[50%] left-0 ml-5">
        <Text
          className="text-xl font-light"
          style={{ color: COLORS.primary }}
        >
          Discover your favorite coffee{"\n"}
          and order it exactly how{"\n"}
          you like it.
        </Text>
      </View>

      {/* Coffee Image - Bottom Right, with a coffee "fill" behind it */}
      <View className=" flex-1 items-end mr-2 justify-end mb-30 ">
        <View style={{ width: 200, height: 200 }}>
          {/* Coffee fill glow, clipped to a mug shape */}
          <View
            style={{
              position: "absolute",
              bottom: 6,
              alignSelf: "center",
              width: 130,
              height: 130,
              borderRadius: 65,
              overflow: "hidden",
              backgroundColor: hexToRgba(COLORS.primary, 0.06),
              borderWidth: 2,
              borderColor: hexToRgba(COLORS.primary, 0.15),
            }}
          >
            <View
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "75%",
                backgroundColor: hexToRgba(COLORS.primary, 0.85),
              }}
            />
          </View>

          {/* Actual coffee image on top */}
          <Image
            source={require("../../assets/welcome/welcome-4.png")}
            style={{ width: 200, height: 200 }}
            resizeMode="cover"
          />
        </View>
      </View>

      <TouchableOpacity onLongPress={()=> router.push("/auth/login")}
        className="py-4 mx-5 rounded-2xl items-center"
        style={{ backgroundColor: COLORS.primary }}
      >
        <Text
          className="text-base font-semibold"
          style={{ color: COLORS.surface }}
        >
          Login in
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/auth/signup")}
        className="py-4 mx-5 mt-3 mb-6 rounded-2xl items-center"
        style={{ borderWidth: 1.5, borderColor: COLORS.primary }}
      >
        <Text
          className="text-base font-semibold"
          style={{ color: COLORS.primary }}
        >
          Create account
        </Text>
      </TouchableOpacity>
    </View>
  );
}
