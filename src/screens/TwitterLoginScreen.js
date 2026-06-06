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

const TWITTER_BLUE = "#00ADEF";

const TwitterLoginScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardAvoiding}
      >
        <View style={styles.content}>
          {/* Tombol kembali */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Feather name="x" size={28} color="#14171A" />
          </TouchableOpacity>

          {/* Ikon Twitter */}
          <Feather name="twitter" size={40} color={TWITTER_BLUE} />

          <Text style={styles.title}>Masuk ke Twitter</Text>

          {/* Form Input */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Email atau nama pengguna"
              placeholderTextColor="#657786"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Kata sandi"
              placeholderTextColor="#657786"
              secureTextEntry
            />
          </View>

          {/* Tombol Masuk */}
          <TouchableOpacity
            style={styles.loginButton}
            onPress={() => navigation.replace("MainApp")}
          >
            <Text style={styles.loginButtonText}>Masuk</Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <Text style={styles.forgotPasswordText}>Lupa kata sandi?</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  keyboardAvoiding: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
  },
  backButton: {
    position: "absolute",
    top: 20,
    left: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#14171A",
    marginVertical: 24,
  },
  inputContainer: {
    width: "100%",
    backgroundColor: "#E1E8ED",
    borderRadius: 8,
    marginBottom: 16,
  },
  input: {
    width: "100%",
    height: 55,
    paddingHorizontal: 16,
    fontSize: 16,
    color: "#14171A",
  },
  loginButton: {
    width: "100%",
    height: 55,
    backgroundColor: TWITTER_BLUE,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 20,
  },
  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  forgotPasswordText: {
    color: TWITTER_BLUE,
    fontSize: 15,
    fontWeight: "500",
  },
});

export default TwitterLoginScreen;
