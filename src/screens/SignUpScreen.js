import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  StatusBar,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

// Untuk efek glass/frosted, Anda bisa menggunakan Expo BlurView
// import { BlurView } from 'expo-blur';
// Jalankan: npx expo install expo-blur

const SignUpScreen = ({ navigation }) => {
  const [passwordVisible, setPasswordVisible] = useState(true);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(true);
  const [agreed, setAgreed] = useState(false);

  return (
    <LinearGradient
      colors={["#000000", "#1A1108"]}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContainer}
            showsVerticalScrollIndicator={false}
          >
            {/* Logo Header */}
            <Image
              source={require("../../assets/aruna_logo.png")}
              style={styles.headerLogo}
              resizeMode="contain"
            />

            {/* Card Form (Gunakan BlurView di sini jika ingin efek frosted) */}
            <View style={styles.formCard}>
              {/* Judul & Subjudul */}
              <Text style={styles.title}>Daftar</Text>
              <Text style={styles.subtitle}>
                Masuk untuk melihat koleksi terbaru kami
              </Text>

              <TouchableOpacity onPress={() => navigation.navigate("LoginScreen")}>
                <Text style={styles.loginLink}>
                  Sudah punya akun? <Text style={{ color: "#C49A5A" }}>Masuk</Text>
                </Text>
              </TouchableOpacity>

              {/* Input Fields */}
              <View style={styles.inputContainer}>
                <Feather
                  name="user"
                  size={20}
                  color="rgba(255, 255, 255, 0.7)"
                />
                <TextInput
                  style={styles.input}
                  placeholder="Nama Lengkap"
                  placeholderTextColor="#CCCCCC"
                />
              </View>

              <View style={styles.inputContainer}>
                <Feather
                  name="mail"
                  size={20}
                  color="rgba(255, 255, 255, 0.7)"
                />
                <TextInput
                  style={styles.input}
                  placeholder="Masukkan Email"
                  placeholderTextColor="#CCCCCC"
                  keyboardType="email-address"
                />
              </View>

              <View style={styles.inputContainer}>
                <Feather
                  name="phone"
                  size={20}
                  color="rgba(255, 255, 255, 0.7)"
                />
                <TextInput
                  style={styles.input}
                  placeholder="No HP"
                  placeholderTextColor="#CCCCCC"
                  keyboardType="phone-pad"
                />
              </View>

              <View style={styles.inputContainer}>
                <Feather
                  name="lock"
                  size={20}
                  color="rgba(255, 255, 255, 0.7)"
                />
                <TextInput
                  style={styles.input}
                  placeholder="Kata Sandi"
                  placeholderTextColor="#CCCCCC"
                  secureTextEntry={passwordVisible}
                />
                <TouchableOpacity
                  onPress={() => setPasswordVisible(!passwordVisible)}
                >
                  <Feather
                    name={passwordVisible ? "eye-off" : "eye"}
                    size={20}
                    color="rgba(255, 255, 255, 0.7)"
                  />
                </TouchableOpacity>
              </View>

              <View style={styles.inputContainer}>
                <Feather
                  name="lock"
                  size={20}
                  color="rgba(255, 255, 255, 0.7)"
                />
                <TextInput
                  style={styles.input}
                  placeholder="Konfirmasi Kata Sandi"
                  placeholderTextColor="#CCCCCC"
                  secureTextEntry={confirmPasswordVisible}
                />
                <TouchableOpacity
                  onPress={() =>
                    setConfirmPasswordVisible(!confirmPasswordVisible)
                  }
                >
                  <Feather
                    name={confirmPasswordVisible ? "eye-off" : "eye"}
                    size={20}
                    color="rgba(255, 255, 255, 0.7)"
                  />
                </TouchableOpacity>
              </View>

              {/* Checkbox */}
              <View style={styles.checkboxContainer}>
                <TouchableOpacity
                  style={styles.checkbox}
                  onPress={() => setAgreed(!agreed)}
                >
                  {agreed && <Feather name="check" size={14} color="#C49A5A" />}
                </TouchableOpacity>
                <Text style={styles.checkboxLabel}>
                  Saya setuju dengan{" "}
                  <Text style={styles.linkText}>Syarat & Ketentuan</Text>
                </Text>
              </View>

              {/* Tombol Daftar */}
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={() => {
                  /* Logika Daftar */
                }}
              >
                <Text style={styles.primaryButtonText}>Daftar</Text>
              </TouchableOpacity>

              {/* Divider */}
              <View style={styles.dividerContainer}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>Atau Daftar Dengan</Text>
                <View style={styles.dividerLine} />
              </View>

              {/* Social Login */}
              <View style={styles.socialContainer}>
                <TouchableOpacity style={styles.socialButton}>
                  <Feather name="chrome" size={24} color="#FFF" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialButton}>
                  <Feather name="facebook" size={24} color="#FFF" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialButton}>
                  <Feather name="twitter" size={24} color="#FFF" />
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 40,
  },
  headerLogo: {
    height: 60,
    width: 120,
    resizeMode: "contain",
    marginBottom: 24,
  },
  formCard: {
    width: "90%",
    backgroundColor: "rgba(255, 255, 255, 0.08)", // Efek glass
    borderRadius: 32,
    borderWidth: 1,
    borderColor: "rgba(200, 154, 90, 0.3)", // Border abu-abu ke-emasan
    padding: 28,
    alignItems: "center",
  },
  title: {
    fontFamily: "serif",
    fontSize: 22,
    color: "#FFFFFF",
    fontWeight: "500",
  },
  subtitle: {
    fontFamily: Platform.OS === "ios" ? "System" : "sans-serif",
    fontSize: 13,
    color: "#CCCCCC",
    marginTop: 8,
    textAlign: "center",
    marginBottom: 25,
  },
  loginLink: {
    color: "#CCCCCC",
    fontSize: 14,
    marginTop: 16,
    marginBottom: 24,
    textAlign: "center",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.4)",
    paddingVertical: 12,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 15,
    marginLeft: 12,
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    marginTop: 0,
    marginBottom: 24,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 1.5,
    borderColor: "#C49A5A",
    borderRadius: 3,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  checkboxLabel: {
    color: "#CCCCCC",
    fontSize: 13,
  },
  linkText: {
    color: "#C49A5A",
    textDecorationLine: "underline",
  },
  primaryButton: {
    width: "100%",
    height: 50,
    backgroundColor: "rgba(27, 27, 27, 0.85)",
    borderRadius: 100, // Bentuk pil
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 28,
  },
  primaryButtonText: {
    color: "#C49A5A",
    fontSize: 16,
    fontWeight: "500",
    textTransform: "uppercase",
    letterSpacing: 1.2,
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    marginBottom: 28,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
  },
  dividerText: {
    color: "#CCCCCC",
    fontSize: 13,
    marginHorizontal: 10,
  },
  socialContainer: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    width: "80%",
  },
  socialButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
});

export default SignUpScreen;
