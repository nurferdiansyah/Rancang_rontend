import React, { useState, useEffect } from "react";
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
  ActivityIndicator,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather, AntDesign } from "@expo/vector-icons";

const GOLD_ACCENT = "#C49A5A";

const LoginScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState("login");
  const [passwordVisible, setPasswordVisible] = useState(true);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(true);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    const clearToken = async () => {
      await AsyncStorage.removeItem("auth_token");
      await AsyncStorage.removeItem("user_data");
    };
    clearToken();
  }, []);

  const resetForm = () => {
    setName("");
    setEmail("");
    setPhone("");
    setPassword("");
    setConfirmPassword("");
    setAgreed(false);
  };

  const handleSubmit = async () => {
    if (!email || !password) {
      Alert.alert("Perhatian", "Email dan kata sandi tidak boleh kosong.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert("Perhatian", "Format email tidak valid.");
      return;
    }

    if (activeTab === "signup") {
      if (!name) {
        Alert.alert("Perhatian", "Nama lengkap tidak boleh kosong.");
        return;
      }
      if (!phone) {
        Alert.alert("Perhatian", "Nomor HP tidak boleh kosong.");
        return;
      }
      if (password.length < 8) {
        Alert.alert("Perhatian", "Kata sandi minimal 8 karakter.");
        return;
      }
      if (password !== confirmPassword) {
        Alert.alert("Perhatian", "Kata sandi dan konfirmasi tidak cocok.");
        return;
      }
      if (!agreed) {
        Alert.alert("Perhatian", "Anda harus menyetujui syarat & ketentuan.");
        return;
      }
    }

    try {
      setLoading(true);

      if (activeTab === "login") {
        const response = await authAPI.login(email, password);
        await AsyncStorage.setItem("auth_token", response.token);
        await AsyncStorage.setItem("user_data", JSON.stringify(response.user));
        navigation.replace("MainApp");
      } else {
        await authAPI.register(name, email, phone, password, confirmPassword);
        Alert.alert(
          "Registrasi Berhasil! 🎉",
          "Akun kamu berhasil dibuat. Silakan login.",
          [
            {
              text: "Login Sekarang",
              onPress: () => {
                resetForm();
                setActiveTab("login");
              },
            },
          ],
        );
      }
    } catch (error) {
      const message = error.message || "";
      if (activeTab === "login") {
        if (
          message.toLowerCase().includes("password") ||
          message.toLowerCase().includes("kata sandi") ||
          message.toLowerCase().includes("salah")
        ) {
          Alert.alert("Login Gagal", "Email atau kata sandi salah.");
        } else if (
          message.toLowerCase().includes("not found") ||
          message.toLowerCase().includes("tidak terdaftar")
        ) {
          Alert.alert("Login Gagal", "Email tidak terdaftar.");
        } else {
          Alert.alert(
            "Login Gagal",
            message || "Terjadi kesalahan, coba lagi.",
          );
        }
      } else {
        if (message.toLowerCase().includes("email")) {
          Alert.alert("Registrasi Gagal", "Email sudah digunakan.");
        } else {
          Alert.alert(
            "Registrasi Gagal",
            message || "Terjadi kesalahan, coba lagi.",
          );
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const renderForm = () => {
    if (activeTab === "login") {
      return (
        <>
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
              editable={!loading}
            />
          </View>

          <View style={styles.inputContainer}>
            <Feather name="lock" size={20} color="rgba(255, 255, 255, 0.7)" />
            <TextInput
              style={styles.input}
              placeholder="Masukkan Kata Sandi"
              placeholderTextColor="#CCCCCC"
              secureTextEntry={passwordVisible}
              value={password}
              onChangeText={setPassword}
              editable={!loading}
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

          <TouchableOpacity
            style={styles.forgotPasswordContainer}
            onPress={() => navigation.navigate("ForgotPasswordScreen")}
          >
            <Text style={styles.forgotPassword}>Lupa Kata Sandi?</Text>
          </TouchableOpacity>
        </>
      );
    }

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
            editable={!loading}
          />
        </View>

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
            editable={!loading}
          />
        </View>

        <View style={styles.inputContainer}>
          <Feather name="phone" size={20} color="rgba(255, 255, 255, 0.7)" />
          <TextInput
            style={styles.input}
            placeholder="No HP"
            placeholderTextColor="#CCCCCC"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
            editable={!loading}
          />
        </View>

        <View style={styles.inputContainer}>
          <Feather name="lock" size={20} color="rgba(255, 255, 255, 0.7)" />
          <TextInput
            style={styles.input}
            placeholder="Kata Sandi"
            placeholderTextColor="#CCCCCC"
            secureTextEntry={passwordVisible}
            value={password}
            onChangeText={setPassword}
            editable={!loading}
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
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            editable={!loading}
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
            <Image
              source={require("../../assets/aruna_logo.png")}
              style={styles.headerLogo}
              resizeMode="contain"
            />

            <View style={styles.formCard}>
              <Text style={styles.title}>
                {activeTab === "login" ? "Masuk" : "Daftar"}
              </Text>
              <Text style={styles.subtitle}>
                Masuk untuk melihat koleksi terbaru kami
              </Text>

              <View style={styles.tabContainer}>
                <TouchableOpacity
                  style={[
                    styles.tab,
                    activeTab === "login" && styles.activeTab,
                  ]}
                  onPress={() => setActiveTab("login")}
                  disabled={loading}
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
                  disabled={loading}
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

              <TouchableOpacity
                style={[
                  styles.loginButton,
                  loading && styles.loginButtonDisabled,
                ]}
                onPress={handleSubmit}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color={GOLD_ACCENT} />
                ) : (
                  <Text style={styles.loginButtonText}>
                    {activeTab === "login" ? "Masuk" : "Daftar"}
                  </Text>
                )}
              </TouchableOpacity>

              <View style={styles.dividerContainer}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>
                  {activeTab === "login"
                    ? "Atau Masuk Dengan"
                    : "Atau Daftar Dengan"}
                </Text>
                <View style={styles.dividerLine} />
              </View>

              <View style={styles.socialContainer}>
                <TouchableOpacity
                  style={styles.socialButton}
                  onPress={() => navigation.navigate("GoogleLoginScreen")}
                  disabled={loading}
                >
                  <AntDesign name="google" size={24} color="#FFF" />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.socialButton}
                  onPress={() => navigation.navigate("FacebookLoginScreen")}
                  disabled={loading}
                >
                  <Feather name="facebook" size={24} color="#FFF" />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.socialButton}
                  onPress={() => navigation.navigate("TwitterLoginScreen")}
                  disabled={loading}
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
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 28,
    borderWidth: 1,
    borderColor: GOLD_ACCENT,
  },
  loginButtonDisabled: {
    opacity: 0.6,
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
