import React, { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { authAPI } from "../services/api";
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
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather, AntDesign } from "@expo/vector-icons"; // Menggunakan Feather & AntDesign icons

const GOLD_ACCENT = "#C49A5A";

const LoginScreen = ({ navigation }) => {
  // State untuk mengontrol tab mana yang aktif: 'login' atau 'signup'
  const [activeTab, setActiveTab] = useState("login");

  // State untuk visibility password
  const [passwordVisible, setPasswordVisible] = useState(true);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(true);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const renderForm = () => {
    if (activeTab === "login") {
      return (
        <>
          {/* Input Email */}
          <View style={styles.inputContainer}>
            <Feather name="mail" size={20} color="rgba(255, 255, 255, 0.7)" />
            <TextInput
              style={styles.input}
              placeholder="Masukkan Email"
              placeholderTextColor="#CCCCCC"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          {/* Input Password */}
          <View style={styles.inputContainer}>
            <Feather name="lock" size={20} color="rgba(255, 255, 255, 0.7)" />
            <TextInput
              style={styles.input}
              placeholder="Masukkan Kata Sandi"
              placeholderTextColor="#CCCCCC"
              secureTextEntry={passwordVisible}
              value={password}
              onChangeText={setPassword}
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

          {/* Lupa Kata Sandi */}
          <TouchableOpacity
            style={styles.forgotPasswordContainer}
            onPress={() => navigation.navigate("ForgotPasswordScreen")}
          >
            <Text style={styles.forgotPassword}>Lupa Kata Sandi?</Text>
          </TouchableOpacity>
        </>
      );
    }

    // Jika activeTab adalah 'signup'
    return (
      <>
        <View style={styles.inputContainer}>
          <Feather name="user" size={20} color="rgba(255, 255, 255, 0.7)" />
          <TextInput
            style={styles.input}
            placeholder="Nama Lengkap"
            placeholderTextColor="#CCCCCC"
            value={name}
            onChangeText={setName}
          />
        </View>

        <View style={styles.inputContainer}>
          <Feather name="mail" size={20} color="rgba(255, 255, 255, 0.7)" />
          <TextInput
            style={styles.input}
            placeholder="Masukkan Email"
            placeholderTextColor="#CCCCCC"
            keyboardType="email-address"
          />
        </View>

        <View style={styles.inputContainer}>
          <Feather name="phone" size={20} color="rgba(255, 255, 255, 0.7)" />
          <TextInput
            style={styles.input}
            placeholder="No HP"
            placeholderTextColor="#CCCCCC"
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.inputContainer}>
          <Feather name="lock" size={20} color="rgba(255, 255, 255, 0.7)" />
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
          <Feather name="lock" size={20} color="rgba(255, 255, 255, 0.7)" />
          <TextInput
            style={styles.input}
            placeholder="Konfirmasi Kata Sandi"
            placeholderTextColor="#CCCCCC"
            secureTextEntry={confirmPasswordVisible}
          />
          <TouchableOpacity
            onPress={() => setConfirmPasswordVisible(!confirmPasswordVisible)}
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
            {agreed && <Feather name="check" size={14} color={GOLD_ACCENT} />}
          </TouchableOpacity>
          <View style={styles.checkboxLabelContainer}>
            <Text style={styles.checkboxLabel}>Saya setuju dengan </Text>
            <TouchableOpacity onPress={() => navigation.navigate("Terms")}>
              <Text style={[styles.checkboxLabel, styles.linkText]}>
                Syarat & Ketentuan
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </>
    );
  };

  return (
    <LinearGradient colors={["#000000", "#1A1108"]} style={styles.container}>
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
            {/* 1. Logo Header */}
            <Image
              source={require("../../assets/aruna_logo.png")}
              style={styles.headerLogo}
              resizeMode="contain"
            />

            {/* 2. Card Form */}
            <View style={styles.formCard}>
              {/* Title & Subtitle */}
              <Text style={styles.title}>
                {activeTab === "login" ? "Masuk" : "Daftar"}
              </Text>
              <Text style={styles.subtitle}>
                Masuk untuk melihat koleksi terbaru kami
              </Text>

              {/* Tab Switch */}
              <View style={styles.tabContainer}>
                <TouchableOpacity
                  style={[
                    styles.tab,
                    activeTab === "login" && styles.activeTab,
                  ]}
                  onPress={() => setActiveTab("login")}
                >
                  <Text
                    style={[
                      styles.tabText,
                      activeTab === "login" && styles.activeTabText,
                    ]}
                  >
                    Masuk
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.tab,
                    activeTab === "signup" && styles.activeTab,
                  ]}
                  onPress={() => setActiveTab("signup")}
                >
                  <Text
                    style={[
                      styles.tabText,
                      activeTab === "signup" && styles.activeTabText,
                    ]}
                  >
                    Daftar
                  </Text>
                </TouchableOpacity>
              </View>

              {renderForm()}

              {/* Tombol Masuk */}
              <TouchableOpacity
                style={styles.loginButton}
                onPress={async () => {
                  try {
                    setLoading(true);
                    if (activeTab === "login") {
                      const response = await authAPI.login(email, password);
                      console.log("=== LOGIN RESPONSE ===");
                      console.log("Token dari server:", response.token);
                      await AsyncStorage.setItem("auth_token", response.token);
                      const cekToken = await AsyncStorage.getItem("auth_token");
                      console.log("Token tersimpan:", cekToken);
                      await AsyncStorage.setItem(
                        "user_data",
                        JSON.stringify(response.user),
                      );
                    } else {
                      const response = await authAPI.register(
                        name,
                        email,
                        password,
                      );
                      await AsyncStorage.setItem("auth_token", response.token);
                      await AsyncStorage.setItem(
                        "user_data",
                        JSON.stringify(response.user),
                      );
                    }
                    navigation.replace("MainApp");
                  } catch (error) {
                    Alert.alert("Gagal", error.message);
                  } finally {
                    setLoading(false);
                  }
                }}
              >
                <Text style={styles.loginButtonText}>
                  {activeTab === "login" ? "Masuk" : "Daftar"}
                </Text>
              </TouchableOpacity>

              {/* Divider */}
              <View style={styles.dividerContainer}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>
                  {activeTab === "login"
                    ? "Atau Masuk Dengan"
                    : "Atau Daftar Dengan"}
                </Text>
                <View style={styles.dividerLine} />
              </View>

              {/* Social Login */}
              <View style={styles.socialContainer}>
                <TouchableOpacity
                  style={styles.socialButton}
                  onPress={() => navigation.navigate("GoogleLoginScreen")}
                >
                  <AntDesign name="google" size={24} color="#FFF" />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.socialButton}
                  onPress={() => navigation.navigate("FacebookLoginScreen")}
                >
                  <Feather name="facebook" size={24} color="#FFF" />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.socialButton}
                  onPress={() => navigation.navigate("TwitterLoginScreen")}
                >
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
    marginBottom: 30,
  },
  formCard: {
    width: "90%",
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.15)",
    padding: 28,
    alignItems: "center",
  },
  title: {
    fontFamily: "serif",
    fontSize: 24,
    color: "#FFFFFF",
    fontWeight: "500",
  },
  subtitle: {
    fontFamily: Platform.OS === "ios" ? "System" : "sans-serif",
    fontSize: 13,
    color: "#CCCCCC",
    marginTop: 8,
    textAlign: "center",
  },
  tabContainer: {
    flexDirection: "row",
    marginTop: 25,
    marginBottom: 25,
  },
  tab: {
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: GOLD_ACCENT,
  },
  tabText: {
    fontFamily: Platform.OS === "ios" ? "System" : "sans-serif",
    fontSize: 16,
    color: "rgba(255, 255, 255, 0.4)",
    fontWeight: "500",
  },
  activeTabText: {
    color: "#FFFFFF",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.4)",
    paddingVertical: 12,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 16,
    marginLeft: 12,
  },
  forgotPasswordContainer: {
    width: "100%",
    alignItems: "flex-end",
    marginTop: -10,
    marginBottom: 25,
  },
  forgotPassword: {
    color: GOLD_ACCENT,
    fontSize: 14,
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
    borderColor: GOLD_ACCENT,
    borderRadius: 3,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  checkboxLabelContainer: {
    flexDirection: "row",
    flex: 1,
  },
  checkboxLabel: {
    color: "#CCCCCC",
    fontSize: 13,
  },
  linkText: {
    color: GOLD_ACCENT,
    textDecorationLine: "underline",
  },
  loginButton: {
    width: "100%",
    height: 52,
    backgroundColor: "rgba(27, 27, 27, 0.85)",
    borderRadius: 100, // Bentuk pil
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 28,
    borderWidth: 1,
    borderColor: GOLD_ACCENT,
  },
  loginButtonText: {
    color: GOLD_ACCENT,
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

export default LoginScreen;
