import React from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

const FACEBOOK_BLUE = "#1877F2";

const FacebookLoginScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F0F2F5" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardAvoiding}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Feather name="arrow-left" size={24} color="#1c1e21" />
        </TouchableOpacity>

        <View style={styles.content}>
          <Feather
            name="facebook"
            size={50}
            color={FACEBOOK_BLUE}
            style={styles.logo}
          />

          <TextInput
            style={styles.input}
            placeholder="Nomor ponsel atau email"
            placeholderTextColor="#606770"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TextInput
            style={styles.input}
            placeholder="Kata Sandi"
            placeholderTextColor="#606770"
            secureTextEntry
          />

          <TouchableOpacity
            style={styles.loginButton}
            onPress={() => navigation.replace("MainApp")}
          >
            <Text style={styles.loginButtonText}>Masuk</Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <Text style={styles.forgotPasswordText}>Lupa Kata Sandi?</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.createAccountButton}>
            <Text style={styles.createAccountButtonText}>Buat Akun Baru</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0F2F5",
  },
  keyboardAvoiding: {
    flex: 1,
  },
  backButton: {
    position: "absolute",
    top: 20,
    left: 20,
    zIndex: 1,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
  },
  logo: {
    marginBottom: 30,
  },
  input: {
    width: "100%",
    height: 50,
    backgroundColor: "#FFFFFF",
    borderColor: "#dddfe2",
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 16,
    fontSize: 16,
    marginBottom: 12,
  },
  loginButton: {
    width: "100%",
    height: 50,
    backgroundColor: FACEBOOK_BLUE,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 4,
  },
  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },
  forgotPasswordText: {
    color: FACEBOOK_BLUE,
    fontSize: 14,
    fontWeight: "500",
    marginTop: 16,
  },
  footer: {
    paddingHorizontal: 32,
    paddingBottom: 40,
  },
  createAccountButton: {
    width: "100%",
    height: 40,
    backgroundColor: "#E7F3FF",
    borderColor: "#1877F2",
    borderWidth: 1,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
  },
  createAccountButtonText: {
    color: FACEBOOK_BLUE,
    fontSize: 15,
    fontWeight: "bold",
  },
});

export default FacebookLoginScreen;
