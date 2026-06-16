import React, { useEffect } from "react";
import { View, StyleSheet, Image, StatusBar } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const SplashScreen = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace("OnboardingScreen");
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <LinearGradient
      colors={["#1A1310", "#000000", "#2D211A"]}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" backgroundColor="#1A1310" />
      <View style={styles.contentContainer}>
        <Image
          source={require("../../assets/aruna_logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    transform: [{ translateY: -40 }],
  },
  logo: {
    width: 150,
    height: 150,
  },
});

export default SplashScreen;
