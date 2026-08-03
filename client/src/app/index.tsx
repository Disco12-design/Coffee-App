import { useEffect } from "react";
import { ImageBackground, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";

export default function SplashScreen() {
  const router = useRouter();
  useEffect(() => {
    const timer = setTimeout(() => router.replace("./welcome"), 2200);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <ImageBackground
      source={require("../../assets/banner/banner1.png")}
      style={styles.screen}
      resizeMode="cover"
    >
      <StatusBar style="light" />
      <View style={styles.shade} />
      <View style={styles.brand}>
        <Ionicons name="cafe-outline" size={112} color="#E7A34C" />
        <Text style={styles.name}>BREWED{`\n`}MOMENTS</Text>
        <Text style={styles.coffee}>— C O F F E E C O . —</Text>
      </View>
      <View style={styles.bottom}>
        <Ionicons name="leaf-outline" size={27} color="#D99540" />
        <Text style={styles.tagline}>Your coffee, your way.</Text>
        <View style={styles.dots}>
          <View style={[styles.dot, styles.activeDot]} />
          <View style={styles.dot} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  shade: { ...StyleSheet.absoluteFill, backgroundColor: "#180C07A8" },
  brand: { alignItems: "center", marginTop: "48%" },
  name: {
    color: "#FFF9F3",
    fontFamily: "serif",
    fontSize: 31,
    fontWeight: "700",
    letterSpacing: 3,
    lineHeight: 37,
    textAlign: "center",
  },
  coffee: {
    color: "#FFF9F3",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 3,
    marginTop: 9,
  },
  bottom: {
    alignItems: "center",
    bottom: 78,
    position: "absolute",
    width: "100%",
  },
  tagline: {
    color: "#FFF9F3",
    fontFamily: "serif",
    fontSize: 18,
    marginTop: 20,
  },
  dots: { flexDirection: "row", gap: 7, marginTop: 78 },
  dot: { backgroundColor: "#958278", borderRadius: 5, height: 10, width: 10 },
  activeDot: { backgroundColor: "#E7A34C" },
});
