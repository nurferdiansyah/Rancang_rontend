import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

const GOLD_ACCENT = "#C49A5A";

const InputField = ({ label, value, onChangeText, ...props }) => (
  <View style={styles.inputGroup}>
    <Text style={styles.label}>{label}</Text>
    <View style={styles.inputContainer}>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholderTextColor="#888"
        {...props}
      />
    </View>
  </View>
);

const ForgotPasswordScreen = ({ navigation }) => {
  const [email, setEmail] = useState("");

  const handleSendLink = () => {
    if (!email) {
      Alert.alert("Error", "Silakan masukkan alamat email Anda.");
      return;
    }
    // Logika untuk mengirim email reset
    Alert.alert(
      "Tautan Terkirim",
      `Jika email ${email} terdaftar, kami telah mengirimkan tautan untuk mengatur ulang kata sandi Anda.`,
      [{ text: "OK", onPress: () => navigation.goBack() }]
    );
  };

  return (
    <LinearGradient colors={["#000000", "#1A1108"]} style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Feather name="arrow-left" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Lupa Kata Sandi</Text>
          <View style={{ width: 40 }} />
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <View style={styles.contentContainer}>
            <Feather
              name="mail"
              size={60}
              color="rgba(255,255,255,0.3)"
              style={{ marginBottom: 24 }}
            />
            <Text style={styles.infoText}>
              Masukkan email Anda yang terdaftar. Kami akan mengirimkan tautan
              untuk mengatur ulang kata sandi Anda.
            </Text>
            <InputField
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="Masukkan email Anda"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
        </KeyboardAvoidingView>

        {/* Tombol Kirim */}
        <View style={styles.footer}>
          <TouchableOpacity style={styles.sendButton} onPress={handleSendLink}>
            <Text style={styles.sendButtonText}>Kirim Tautan Reset</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.1)",
  },
  backButton: { padding: 4 },
  headerTitle: { color: "#FFFFFF", fontSize: 20, fontWeight: "bold" },
  contentContainer: {
    flex: 1,
    padding: 20,
    alignItems: "center",
    paddingTop: 40,
  },
  infoText: {
    color: "#CFCFCF",
    fontSize: 15,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 30,
  },
  inputGroup: { width: "100%", marginBottom: 20 },
  label: { color: "#CFCFCF", fontSize: 14, marginBottom: 8 },
  inputContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  input: {
    color: "#FFFFFF",
    fontSize: 15,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "rgba(255, 255, 255, 0.1)",
  },
  sendButton: {
    backgroundColor: GOLD_ACCENT,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  sendButtonText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "bold",
    textTransform: "uppercase",
  },
});

export default ForgotPasswordScreen;
