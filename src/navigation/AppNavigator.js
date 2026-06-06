import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";

// Import semua screen yang akan digunakan
import SplashScreen from "../screens/SplashScreen";
import OnboardingScreen from "../screens/OnboardingScreen";
import LoginScreen from "../screens/LoginScreen";
import TwitterLoginScreen from "../screens/TwitterLoginScreen"; // Screen baru
import GoogleLoginScreen from "../screens/GoogleLoginScreen"; // Screen baru
import FacebookLoginScreen from "../screens/FacebookLoginScreen"; // Screen baru
import HomeScreen from "../screens/HomeScreen";
import FavoritesScreen from "../screens/FavoritesScreen";
import CartScreen from "../screens/CartScreen";
import AccountScreen from "../screens/AccountScreen";
import CheckoutScreen from "../screens/CheckoutScreen";
import OrderHistoryScreen from "../screens/OrderHistoryScreen";
import OrderDetailScreen from "../screens/OrderDetailScreen";
import AddressScreen from "../screens/AddressScreen";
import ChangePasswordScreen from "../screens/ChangePasswordScreen";
import ForgotPasswordScreen from "../screens/ForgotPasswordScreen";
import PaymentMethodsScreen from "../screens/PaymentMethodsScreen";
import AddEditPaymentMethodScreen from "../screens/AddEditPaymentMethodScreen";
import HelpCenterScreen from "../screens/HelpCenterScreen";
import LiveChatScreen from "../screens/LiveChatScreen";
import AboutUsScreen from "../screens/AboutUsScreen";
import TermsScreen from "../screens/TermsScreen";
import NotificationScreen from "../screens/NotificationScreen";
import SearchScreen from "../screens/SearchScreen"; // Screen baru
import PromoCollectionScreen from "../screens/PromoCollectionScreen"; // Screen baru
import ProductListScreen from "../screens/ProductListScreen"; // Screen baru
import ProductDetailScreen from "../screens/ProductDetailScreen"; // Screen baru
import AppGuideScreen from "../screens/AppGuideScreen"; // Screen baru
import PaymentSuccessScreen from "../screens/PaymentSuccessScreen";
import EditProfileScreen from "../screens/EditProfileScreen"; // Screen baru

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const GOLD_ACCENT = "#C49A5A";

// Komponen untuk Bottom Tab Navigator setelah login berhasil
const MainApp = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === "Beranda") iconName = "home";
          else if (route.name === "Favorit") iconName = "heart";
          else if (route.name === "Keranjang") iconName = "shopping-cart";
          else if (route.name === "Profil") iconName = "user";
          return <Feather name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: GOLD_ACCENT,
        tabBarInactiveTintColor: "gray",
        tabBarStyle: {
          backgroundColor: "#121212",
          borderTopColor: "rgba(255, 255, 255, 0.1)",
        },
      })}
    >
      <Tab.Screen name="Beranda" component={HomeScreen} />
      <Tab.Screen name="Favorit" component={FavoritesScreen} />
      <Tab.Screen name="Keranjang" component={CartScreen} />
      <Tab.Screen name="Profil" component={AccountScreen} />
    </Tab.Navigator>
  );
};

// Stack Navigator utama yang mengatur semua alur aplikasi
const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="SplashScreen"
        screenOptions={{ headerShown: false }}
      >
        {/* Alur sebelum login */}
        <Stack.Screen name="SplashScreen" component={SplashScreen} />
        <Stack.Screen name="OnboardingScreen" component={OnboardingScreen} />
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen
          name="TwitterLoginScreen"
          component={TwitterLoginScreen}
        />
        <Stack.Screen name="GoogleLoginScreen" component={GoogleLoginScreen} />
        <Stack.Screen
          name="FacebookLoginScreen"
          component={FacebookLoginScreen}
        />
        <Stack.Screen
          name="ForgotPasswordScreen"
          component={ForgotPasswordScreen}
        />

        {/* Alur setelah login */}
        <Stack.Screen name="MainApp" component={MainApp} />

        {/* Layar-layar lain yang bisa diakses dari MainApp */}
        <Stack.Screen name="SearchScreen" component={SearchScreen} />
        <Stack.Screen
          name="PromoCollectionScreen"
          component={PromoCollectionScreen}
        />
        <Stack.Screen name="ProductListScreen" component={ProductListScreen} />
        <Stack.Screen
          name="ProductDetailScreen"
          component={ProductDetailScreen}
          options={{
            headerShown: true,
            headerTransparent: false, // Header tidak lagi transparan
            headerTitle: "Detail Produk", // Menambahkan judul
            headerStyle: {
              backgroundColor: "#000000", // Warna latar belakang header
            },
            headerTintColor: "#FFFFFF", // Warna untuk tombol kembali (panah)
            headerTitleStyle: {
              color: "#FFFFFF", // Warna untuk teks judul
            },
          }}
        />
        <Stack.Screen name="CheckoutScreen" component={CheckoutScreen} />
        <Stack.Screen
          name="PaymentSuccessScreen"
          component={PaymentSuccessScreen}
        />
        <Stack.Screen name="OrderHistory" component={OrderHistoryScreen} />
        <Stack.Screen name="OrderDetail" component={OrderDetailScreen} />
        <Stack.Screen name="AddressScreen" component={AddressScreen} />
        <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} />
        <Stack.Screen name="PaymentMethods" component={PaymentMethodsScreen} />
        <Stack.Screen
          name="AddEditPaymentMethod"
          component={AddEditPaymentMethodScreen}
        />
        <Stack.Screen name="HelpCenter" component={HelpCenterScreen} />
        <Stack.Screen name="EditProfileScreen" component={EditProfileScreen} />
        <Stack.Screen name="AppGuideScreen" component={AppGuideScreen} />
        <Stack.Screen name="LiveChatScreen" component={LiveChatScreen} />
        <Stack.Screen name="AboutUs" component={AboutUsScreen} />
        <Stack.Screen name="Terms" component={TermsScreen} />
        <Stack.Screen
          name="NotificationScreen"
          component={NotificationScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
