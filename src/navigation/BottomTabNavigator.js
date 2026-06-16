import { View, Text } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";

// Import screens
import HomeScreen from "../screens/HomeScreen";
import { useCart } from "../screens/CartContext";
import FavoritesScreen from "../screens/FavoritesScreen";
import CartScreen from "../screens/CartScreen";
import AccountScreen from "../screens/AccountScreen";

const Tab = createBottomTabNavigator();
const GOLD_ACCENT = "#C49A5A";

const BottomTabNavigator = () => {
  const { cartItems, favoriteItems } = useCart();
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

          const badgeCount =
            route.name === "Keranjang"
              ? cartItems.length
              : route.name === "Favorit"
                ? favoriteItems.length
                : 0;

          return (
            <View>
              <Feather name={iconName} size={24} color={color} />

              {badgeCount > 0 && (
                <View
                  style={{
                    position: "absolute",
                    top: -6,
                    right: -10,
                    backgroundColor: "red",
                    minWidth: 18,
                    height: 18,
                    borderRadius: 9,
                    justifyContent: "center",
                    alignItems: "center",
                    paddingHorizontal: 4,
                  }}
                >
                  <Text
                    style={{
                      color: "#FFF",
                      fontSize: 10,
                      fontWeight: "bold",
                    }}
                  >
                    {badgeCount}
                  </Text>
                </View>
              )}
            </View>
          );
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
