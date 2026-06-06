import React from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  FlatList,
  Image,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useCart } from "./CartContext";

const GOLD_ACCENT = "#C49A5A";

const FavoriteItem = ({ item }) => {
  const { toggleFavorite } = useCart();
  return (
    <TouchableOpacity style={styles.productCard}>
      <Image source={item.image} style={styles.productImage} />
      <View style={styles.productDetails}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productType}>{item.type}</Text>
        <Text style={styles.productPrice}>{item.price}</Text>
      </View>
      <TouchableOpacity
        style={styles.favoriteButton}
        onPress={() => toggleFavorite(item)}
      >
        <Feather name="heart" size={20} color={GOLD_ACCENT} />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const FavoritesScreen = ({ navigation }) => {
  const { favoriteItems } = useCart();
  return (
    <LinearGradient colors={["#000000", "#1A1108"]} style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Favorit</Text>
        </View>

        <FlatList
          data={favoriteItems}
          renderItem={({ item }) => <FavoriteItem item={item} />}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Feather name="heart" size={60} color="rgba(255,255,255,0.3)" />
              <Text style={styles.emptyText}>
                Anda belum memiliki produk favorit.
              </Text>
              <Text style={styles.emptySubText}>
                Tekan ikon hati pada produk untuk menambahkannya.
              </Text>
            </View>
          }
        />
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.1)",
  },
  headerTitle: { color: "#FFFFFF", fontSize: 20, fontWeight: "bold" },
  listContainer: { padding: 20, flexGrow: 1 },
  productCard: {
    flexDirection: "row",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 18,
    padding: 12,
    marginBottom: 16,
    alignItems: "center",
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    marginRight: 16,
    resizeMode: "contain",
    backgroundColor: "rgba(0,0,0,0.2)",
  },
  productDetails: { flex: 1 },
  productName: { color: "#FFFFFF", fontSize: 16, fontWeight: "bold" },
  productType: { color: "#CFCFCF", fontSize: 13, marginVertical: 4 },
  productPrice: { color: GOLD_ACCENT, fontSize: 15, fontWeight: "bold" },
  favoriteButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(196, 154, 90, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },
  emptyText: {
    color: "rgba(255,255,255,0.8)",
    marginTop: 20,
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  emptySubText: {
    color: "rgba(255,255,255,0.5)",
    marginTop: 8,
    fontSize: 14,
    textAlign: "center",
  },
});

export default FavoritesScreen;
