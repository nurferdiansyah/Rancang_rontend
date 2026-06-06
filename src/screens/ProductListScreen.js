import React, { useMemo, useState, useEffect } from "react";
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
import { productAPI } from "../services/api";

const GOLD_ACCENT = "#C49A5A";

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
      <Image
        source={
          typeof item.image === "string" ? { uri: item.image } : item.image
        }
        style={styles.productImageGrid}
      />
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
          <Text style={styles.productPrice}>
            Rp {parseFloat(item.price).toLocaleString("id-ID")}
          </Text>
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

const ProductListScreen = ({ route, navigation }) => {
  const { category } = route.params;
  const { favoriteItems } = useCart();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productAPI.getAll({ category });
        setProducts(response.data);
      } catch (error) {
        console.log("Gagal load produk:", error.message);
        // fallback ke data lokal
        const local = allProducts.filter((p) => p.category === category);
        setProducts(local);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [category]);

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
          <Text style={styles.headerTitle}>{category}</Text>
          <View style={{ width: 40 }} />
        </View>

        <FlatList
          data={products}
          extraData={favoriteItems}
          renderItem={({ item }) => <ProductCard item={item} />}
          keyExtractor={(item) => String(item.id)}
          numColumns={2}
          contentContainerStyle={styles.listContainer}
          columnWrapperStyle={styles.row}
          ListEmptyComponent={
            <View
              style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                paddingTop: 60,
              }}
            >
              <Text style={{ color: "rgba(255,255,255,0.5)", fontSize: 16 }}>
                {loading
                  ? "Memuat produk..."
                  : "Tidak ada produk di kategori ini"}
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

export default ProductListScreen;
