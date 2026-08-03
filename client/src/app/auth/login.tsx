import { useState } from "react";
import {KeyboardAvoidingView,Platform,Pressable,ScrollView,StyleSheet,Text,TextInput,View,} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";

export default function LoginScreen() {
  const router = useRouter();
  const [hidden, setHidden] = useState(true);
  return (
    <SafeAreaView style={styles.screen} edges={["top", "bottom"]}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        style={styles.screen}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Pressable
            onPress={() => router.back()}
            hitSlop={12}
            style={styles.back}
          >
            <Ionicons name="chevron-back" size={27} color="#1E1714" />
          </Pressable>
          <View style={styles.hero}>
            <Ionicons name="cafe-outline" size={82} color="#91410E" />
            <Text style={styles.title}>
              Welcome Back <Text style={styles.heart}>♡</Text>
            </Text>
            <Text style={styles.subtitle}>Glad to see you again!</Text>
          </View>
          <View style={styles.form}>
            <Field
              label="Email Address"
              icon="mail-outline"
              placeholder="Enter your email"
              keyboardType="email-address"
            />
            <Text style={styles.label}>Password</Text>
            <View style={styles.input}>
              <Ionicons name="lock-closed-outline" size={19} color="#372F2C" />
              <TextInput
                style={styles.textInput}
                placeholder="Enter your password"
                placeholderTextColor="#998F8A"
                secureTextEntry={hidden}
              />
              <Pressable onPress={() => setHidden(!hidden)}>
                <Ionicons
                  name={hidden ? "eye-off-outline" : "eye-outline"}
                  size={19}
                  color="#372F2C"
                />
              </Pressable>
            </View>
            <Pressable style={styles.forgot}>
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </Pressable>
            <Pressable
              style={styles.primary}
              onPress={() => router.replace("/(tabs)")}
            >
              <Ionicons name="cafe-outline" size={20} color="#FFFFFF" />
              <Text style={styles.primaryText}>Log In</Text>
            </Pressable>
            <View style={styles.or}>
              <View style={styles.line} />
              <Text style={styles.orText}>or</Text>
              <View style={styles.line} />
            </View>
            <Pressable style={styles.google}>
              <Text style={styles.googleMark}>G</Text>
              <Text style={styles.googleText}>Continue with Google</Text>
            </Pressable>
          </View>
          <View style={styles.bottom}>
            <Text style={styles.bottomText}>Don’t have an account? </Text>
            <Pressable onPress={() => router.push("./signup")}>
              <Text style={styles.link}>Sign Up</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function Field({
  label,
  icon,
  ...props
}: {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  placeholder: string;
  keyboardType?: "email-address";
}) {
  return (
    <>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.input}>
        <Ionicons name={icon} size={20} color="#372F2C" />
        <TextInput
          style={styles.textInput}
          placeholderTextColor="#998F8A"
          {...props}
        />
      </View>
    </>
  );
}
const styles = StyleSheet.create({
  screen: { backgroundColor: "#FFF9F3", flex: 1 },
  content: { flexGrow: 1, paddingHorizontal: 25, paddingTop: 9 },
  back: { height: 42, justifyContent: "center", width: 42 },
  hero: { alignItems: "center", marginTop: 18 },
  title: {
    color: "#321B11",
    fontFamily: "serif",
    fontSize: 31,
    fontWeight: "700",
    marginTop: 14,
  },
  heart: { color: "#C57739" },
  subtitle: { color: "#817671", fontSize: 14, marginTop: 9 },
  form: { marginTop: 34 },
  label: { color: "#17120F", fontSize: 13, fontWeight: "700", marginBottom: 9 },
  input: {
    alignItems: "center",
    backgroundColor: "#FFFDFC",
    borderColor: "#D8C9BE",
    borderRadius: 10,
    borderWidth: 1,
    flexDirection: "row",
    height: 54,
    paddingHorizontal: 15,
  },
  textInput: { color: "#33211A", flex: 1, fontSize: 14, marginLeft: 13 },
  forgot: { alignItems: "flex-end", marginTop: 14 },
  forgotText: { color: "#884016", fontSize: 12, fontWeight: "600" },
  primary: {
    alignItems: "center",
    backgroundColor: "#843B14",
    borderRadius: 10,
    flexDirection: "row",
    height: 57,
    justifyContent: "center",
    marginTop: 46,
  },
  primaryText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
    marginLeft: 9,
  },
  or: {
    alignItems: "center",
    flexDirection: "row",
    gap: 13,
    marginVertical: 25,
  },
  line: { backgroundColor: "#DBCABE", flex: 1, height: 1 },
  orText: { color: "#4D403A", fontSize: 14 },
  google: {
    alignItems: "center",
    borderColor: "#C7783D",
    borderRadius: 10,
    borderWidth: 1,
    flexDirection: "row",
    height: 57,
    justifyContent: "center",
  },
  googleMark: {
    color: "#4285F4",
    fontSize: 21,
    fontWeight: "800",
    marginRight: 12,
  },
  googleText: { color: "#30211B", fontSize: 15, fontWeight: "600" },
  bottom: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    marginTop: "auto",
    paddingTop: 32,
    paddingBottom: 12,
  },
  bottomText: { color: "#3B312C", fontSize: 14 },
  link: { color: "#843B14", fontSize: 14, fontWeight: "700" },
});
