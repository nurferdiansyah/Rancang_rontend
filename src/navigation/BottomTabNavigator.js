import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";

// Import screens
import HomeScreen from "../screens/HomeScreen";
import FavoritesScreen from "../screens/FavoritesScreen";
import CartScreen from "../screens/CartScreen";
import AccountScreen from "../screens/AccountScreen";

const Tab = createBottomTabNavigator();
const GOLD_ACCENT = "#C49A5A";

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: {
          backgroundColor: "#000000",
          borderTopColor: "rgba(196, 154, 90, 0.3)",
          height: 70,
          paddingBottom: 10,
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === "Beranda") iconName = "home";
          else if (route.name === "Favorit") iconName = "heart";
          else if (route.name === "Keranjang") iconName = "shopping-cart";
          else if (route.name === "Akun") iconName = "user";

          return <Feather name={iconName} size={24} color={color} />;
        },
        tabBarActiveTintColor: GOLD_ACCENT,
        tabBarInactiveTintColor: "#FFFFFF",
        tabBarLabelStyle: {
          fontSize: 12,
          marginTop: -5,
        },
      })}
    >
      <Tab.Screen name="Beranda" component={HomeScreen} />
      <Tab.Screen name="Favorit" component={FavoritesScreen} />
      <Tab.Screen name="Keranjang" component={CartScreen} />
      <Tab.Screen name="Akun" component={AccountScreen} />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;
