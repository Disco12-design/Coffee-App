import { useState } from "react";
import {KeyboardAvoidingView,Platform,  Pressable, ScrollView, StyleSheet,Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";

export default function SignupScreen() {
  const router = useRouter();
  const [agreed, setAgreed] = useState(false);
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
              Create Your Account <Text style={styles.heart}>♡</Text>
            </Text>
            <Text style={styles.subtitle}>Let’s get you started!</Text>
          </View>
          <View style={styles.form}>
            <Field
              label="Full Name"
              icon="person-outline"
              placeholder="Enter your full name"
            />
            <Field
              label="Email Address"
              icon="mail-outline"
              placeholder="Enter your email"
              keyboardType="email-address"
            />
            <Password
              label="Password"
              placeholder="Create a password"
              hidden={hidden}
              toggle={() => setHidden(!hidden)}
            />
            <Password
              label="Confirm Password"
              placeholder="Confirm your password"
              hidden={hidden}
              toggle={() => setHidden(!hidden)}
            />
            <Pressable style={styles.agree} onPress={() => setAgreed(!agreed)}>
              <Ionicons
                name={agreed ? "checkbox" : "square-outline"}
                size={22}
                color="#853C16"
              />
              <Text style={styles.agreeText}>
                I agree to the{" "}
                <Text style={styles.terms}>Terms & Conditions</Text>
              </Text>
            </Pressable>
            <Pressable
              style={[styles.primary, !agreed && styles.primaryDisabled]}
              onPress={() => agreed && router.replace("/(tabs)")}
            >
              <Ionicons name="cafe-outline" size={20} color="#FFFFFF" />
              <Text style={styles.primaryText}>Create Account</Text>
            </Pressable>
          </View>
          <View style={styles.bottom}>
            <Text style={styles.bottomText}>Already have an account? </Text>
            <Pressable onPress={() => router.replace("./login")}>
              <Text style={styles.link}>Log In</Text>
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
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.input}>
        <Ionicons name={icon} size={20} color="#372F2C" />
        <TextInput
          style={styles.textInput}
          placeholderTextColor="#998F8A"
          {...props}
        />
      </View>
    </View>
  );
}
function Password({
  label,
  placeholder,
  hidden,
  toggle,
}: {
  label: string;
  placeholder: string;
  hidden: boolean;
  toggle: () => void;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.input}>
        <Ionicons name="lock-closed-outline" size={19} color="#372F2C" />
        <TextInput
          style={styles.textInput}
          placeholder={placeholder}
          placeholderTextColor="#998F8A"
          secureTextEntry={hidden}
        />
        <Pressable onPress={toggle}>
          <Ionicons
            name={hidden ? "eye-off-outline" : "eye-outline"}
            size={19}
            color="#372F2C"
          />
        </Pressable>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  screen: { backgroundColor: "#FFF9F3", flex: 1 },
  content: { flexGrow: 1, paddingHorizontal: 25, paddingTop: 9 },
  back: { height: 42, justifyContent: "center", width: 42 },
  hero: { alignItems: "center", marginTop: 2 },
  title: {
    color: "#321B11",
    fontFamily: "serif",
    fontSize: 29,
    fontWeight: "700",
    marginTop: 9,
  },
  heart: { color: "#C57739" },
  subtitle: { color: "#817671", fontSize: 14, marginTop: 8 },
  form: { marginTop: 26 },
  field: { marginBottom: 16 },
  label: { color: "#17120F", fontSize: 13, fontWeight: "700", marginBottom: 8 },
  input: {
    alignItems: "center",
    backgroundColor: "#FFFDFC",
    borderColor: "#D8C9BE",
    borderRadius: 10,
    borderWidth: 1,
    flexDirection: "row",
    height: 51,
    paddingHorizontal: 15,
  },
  textInput: { color: "#33211A", flex: 1, fontSize: 14, marginLeft: 13 },
  agree: { alignItems: "center", flexDirection: "row", marginTop: -2 },
  agreeText: { color: "#342A26", fontSize: 12, marginLeft: 9 },
  terms: { color: "#873B15", fontWeight: "700" },
  primary: {
    alignItems: "center",
    backgroundColor: "#843B14",
    borderRadius: 10,
    flexDirection: "row",
    height: 56,
    justifyContent: "center",
    marginTop: 19,
  },
  primaryDisabled: { opacity: 0.55 },
  primaryText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
    marginLeft: 9,
  },
  bottom: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    marginTop: "auto",
    paddingTop: 23,
    paddingBottom: 8,
  },
  bottomText: { color: "#3B312C", fontSize: 14 },
  link: { color: "#843B14", fontSize: 14, fontWeight: "700" },
});
