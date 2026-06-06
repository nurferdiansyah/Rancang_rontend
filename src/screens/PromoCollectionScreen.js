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
import { useNavigation } from "@react-navigation/native";
import { useCart } from "./CartContext";
import { allProducts } from "../data/products";

const GOLD_ACCENT = "#C49A5A";

const exclusiveProducts = allProducts.slice(0, 4); // Mengambil 4 produk pertama sebagai koleksi eksklusif

const ProductCard = ({ item }) => {
  const { toggleFavorite, isFavorite, addToCart } = useCart();
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      style={styles.productCardGrid}
      onPress={() =>
        navigation.navigate("ProductDetailScreen", { productId: item.id })
      }
    >
      <Image source={item.image} style={styles.productImageGrid} />
      <TouchableOpacity
        style={styles.favoriteIconGrid}
        onPress={() => toggleFavorite(item)}
      >
        <Feather
          name="heart"
          size={20}
          color={isFavorite(item.id) ? GOLD_ACCENT : "rgba(255,255,255,0.5)"}
        />
      </TouchableOpacity>
      <View style={styles.detailsContainer}>
        <View style={{ flex: 1 }}>
          <Text style={styles.productName}>{item.name}</Text>
          <Text style={styles.productType}>{item.type}</Text>
          <Text style={styles.productPrice}>{item.price}</Text>
        </View>
        <TouchableOpacity
          style={styles.cartButton}
          onPress={() => addToCart(item)}
        >
          <Feather name="plus" size={16} color="#000" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const PromoCollectionScreen = ({ navigation }) => {
  const { favoriteItems } = useCart(); // Untuk re-render saat favorit berubah
  return (
    <LinearGradient colors={["#000000", "#1A1108"]} style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Feather name="arrow-left" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Koleksi Eksklusif</Text>
          <View style={{ width: 40 }} />
        </View>

        <FlatList
          data={exclusiveProducts}
          extraData={favoriteItems} // Memastikan FlatList re-render saat favorit berubah
          renderItem={({ item }) => <ProductCard item={item} />}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.listContainer}
          columnWrapperStyle={styles.row}
        />
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.1)",
  },
  backButton: { padding: 4 },
  headerTitle: { color: "#FFFFFF", fontSize: 20, fontWeight: "bold" },
  listContainer: {
    paddingHorizontal: 12,
    paddingTop: 20,
  },
  row: {
    justifyContent: "space-between",
  },
  productCardGrid: {
    width: "48%",
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  productImageGrid: {
    width: "100%",
    height: 120,
    borderRadius: 10,
    marginBottom: 10,
    resizeMode: "contain",
  },
  favoriteIconGrid: {
    position: "absolute",
    top: 8,
    right: 8,
    padding: 8,
  },
  detailsContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
  },
  productName: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "500",
  },
  productType: {
    color: "#CFCFCF",
    fontSize: 12,
    marginVertical: 2,
  },
  productPrice: {
    color: GOLD_ACCENT,
    fontSize: 14,
    fontWeight: "bold",
    marginTop: 4,
  },
  cartButton: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: GOLD_ACCENT,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },
});

export default PromoCollectionScreen;
