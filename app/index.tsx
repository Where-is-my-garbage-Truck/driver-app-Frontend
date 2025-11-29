import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function LoginScreen() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"phone" | "otp">("phone");

  const handleGetOtp = () => {
    if (phone.length >= 10) setStep("otp");
  };

  const handleLogin = () => {
    if (otp.length === 4) {
      router.replace("/(tabs)/Dashboard"); // ✅ correct tab navigation
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Icon */}
        <View style={styles.iconContainer}>
          <Text style={styles.iconText}>🚛</Text>
        </View>

        {/* Title */}
        <Text style={styles.title}>Driver Login</Text>
        <Text style={styles.subtitle}>Smart Garbage Driver App</Text>

        {/* Form */}
        <View style={styles.form}>
          {step === "phone" ? (
            <>
              <Text style={styles.label}>Phone Number</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your phone"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
              />

              <TouchableOpacity
                style={[styles.button, phone.length < 10 && styles.buttonDisabled]}
                disabled={phone.length < 10}
                onPress={handleGetOtp}
              >
                <Text style={styles.buttonText}>Get OTP</Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <Text style={styles.label}>Enter OTP</Text>
              <TextInput
                style={styles.input}
                placeholder="4-digit OTP"
                keyboardType="number-pad"
                maxLength={4}
                value={otp}
                onChangeText={setOtp}
              />

              <TouchableOpacity
                style={[styles.button, otp.length < 4 && styles.buttonDisabled]}
                disabled={otp.length < 4}
                onPress={handleLogin}
              >
                <Text style={styles.buttonText}>Login</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => setStep("phone")}>
                <Text style={styles.link}>Change phone number</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footerContainer}>
        <Text style={styles.footerMain}>Powered by Smart City</Text>
        <Text style={styles.footerSub}>Version 1.0</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "space-between" },
  content: { flex: 1, justifyContent: "center", alignItems: "center" },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#e8ffe8",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },
  iconText: { fontSize: 40 },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 8 },
  subtitle: { fontSize: 16, color: "#666", marginBottom: 30 },
  form: { width: "100%", maxWidth: 320 },
  label: { fontSize: 14, fontWeight: "600", marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 14,
    borderRadius: 10,
    marginBottom: 16,
  },
  button: {
    backgroundColor: "#2ECC71",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonDisabled: {
    backgroundColor: "#b5eac2",
  },
  buttonText: { color: "white", fontWeight: "600", fontSize: 16 },
  link: {
    textAlign: "center",
    marginTop: 16,
    fontSize: 14,
    color: "#666",
  },
  footerContainer: { alignItems: "center", padding: 20 },
  footerMain: { fontSize: 13, color: "#333", fontWeight: "600" },
  footerSub: { fontSize: 11, color: "#999" },
});
