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
import { Feather, AntDesign } from "@expo/vector-icons";

const GOOGLE_BLUE = "#4285F4";

const GoogleLoginScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardAvoiding}
      >
        <View style={styles.content}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Feather name="arrow-left" size={24} color="#5f6368" />
          </TouchableOpacity>

          <AntDesign name="google" size={32} color={GOOGLE_BLUE} />

          <Text style={styles.title}>Masuk</Text>
          <Text style={styles.subtitle}>Gunakan Akun Google Anda</Text>

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Email atau ponsel"
              placeholderTextColor="#5f6368"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <TouchableOpacity>
            <Text style={styles.linkText}>Lupa email?</Text>
          </TouchableOpacity>

          <View style={styles.footer}>
            <TouchableOpacity>
              <Text style={styles.linkText}>Buat akun</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.nextButton}
              onPress={() => navigation.replace("MainApp")}
            >
              <Text style={styles.nextButtonText}>Berikutnya</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  keyboardAvoiding: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },
  backButton: {
    position: "absolute",
    top: 20,
    left: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#202124",
    marginTop: 16,
  },
  subtitle: {
    fontSize: 16,
    color: "#202124",
    marginTop: 8,
    marginBottom: 32,
  },
  inputContainer: {
    width: "100%",
    marginBottom: 8,
  },
  input: {
    height: 56,
    borderColor: "#dadce0",
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  linkText: {
    color: GOOGLE_BLUE,
    fontWeight: "bold",
    fontSize: 14,
  },
  footer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 32,
  },
  nextButton: {
    backgroundColor: GOOGLE_BLUE,
    borderRadius: 4,
    paddingVertical: 10,
    paddingHorizontal: 24,
  },
  nextButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },
});

export default GoogleLoginScreen;
