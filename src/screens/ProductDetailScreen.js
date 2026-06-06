import React, { useLayoutEffect, useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Image,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import { useCart } from "./CartContext";
import { allProducts } from "../data/products";
import { productAPI } from "../services/api";

const GOLD_ACCENT = "#C49A5A";

const StarRating = ({ rating }) => {
  const totalStars = 5;
  return (
    <View style={styles.starContainer}>
      {[...Array(totalStars)].map((_, index) => {
        const starName =
          index < Math.floor(rating)
            ? "star"
            : index < rating
              ? "star" // Could be 'star-half' with a different icon set
              : "star";
        return (
          <Feather
            key={index}
            name={starName}
            size={16}
            color={index < rating ? GOLD_ACCENT : "rgba(255,255,255,0.3)"}
            style={{
              opacity: index < rating ? 1 : 0.5,
            }}
          />
        );
      })}
    </View>
  );
};

const ProductDetailScreen = ({ route, navigation }) => {
  const { productId } = route.params;
  const { toggleFavorite, isFavorite, addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await productAPI.getById(productId);
        setProduct(response.data);
      } catch (error) {
        console.log("Gagal load produk:", error.message);
        // fallback ke data lokal
        const localProduct = allProducts.find((p) => p.id === productId);
        setProduct(localProduct);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [productId]);

  // Menggunakan useLayoutEffect untuk mengatur opsi header sebelum layar ditampilkan
  useLayoutEffect(() => {
    if (product) {
      navigation.setOptions({
        headerLeft: () => (
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.headerButton}
          >
            <Feather name="arrow-left" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        ),
      });
      navigation.setOptions({
        headerRight: () => (
          <TouchableOpacity
            onPress={() => toggleFavorite(product)}
            style={styles.headerButton}
          >
            <Feather
              name="heart"
              size={24}
              color={isFavorite(product.id) ? GOLD_ACCENT : "#FFFFFF"}
            />
          </TouchableOpacity>
        ),
      });
    }
  }, [
    navigation,
    product,
    isFavorite,
    toggleFavorite,
    isFavorite(product?.id),
  ]);

  if (loading) {
    return (
      <LinearGradient colors={["#000000", "#1A1108"]} style={styles.container}>
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <Text style={{ color: "#FFFFFF" }}>Memuat produk...</Text>
        </View>
      </LinearGradient>
    );
  }

  if (!product) {
    return (
      <LinearGradient colors={["#000000", "#1A1108"]} style={styles.container}>
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <Text style={{ color: "#FFFFFF" }}>Produk tidak ditemukan.</Text>
        </View>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={["#000000", "#1A1108"]} style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.imageContainer}>
          <Image
            source={
              typeof product.image === "string"
                ? { uri: product.image }
                : product.image
            }
            style={styles.productImage}
          />
        </View>

        <View style={styles.detailsContainer}>
          <Text style={styles.productType}>{product.type}</Text>
          <Text style={styles.productName}>{product.name}</Text>
          <Text style={styles.productPrice}>
            Rp {parseFloat(product.price).toLocaleString("id-ID")}
          </Text>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Deskripsi</Text>
          <Text style={styles.description}>
            {product.description ||
              "Deskripsi untuk produk ini belum tersedia."}
          </Text>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Rating & Ulasan</Text>
          <View style={styles.ratingSummary}>
            <StarRating rating={product.rating || 0} />
            <Text style={styles.ratingText}>
              {product.rating || 0} ({(product.reviews || []).length} ulasan)
            </Text>
          </View>

          {(product.reviews || []).length > 0 ? (
            product.reviews.map((review) => (
              <View key={review.id} style={styles.reviewCard}>
                <View style={styles.reviewHeader}>
                  <Text style={styles.reviewUser}>{review.user}</Text>
                  <StarRating rating={review.rating} />
                </View>
                <Text style={styles.reviewComment}>{review.comment}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.description}>
              Belum ada ulasan untuk produk ini.
            </Text>
          )}
        </View>
      </ScrollView>

      {/* Footer Tombol Beli */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.buyButton}
          onPress={() => {
            addToCart(product);
            navigation.navigate("MainApp", { screen: "Keranjang" });
          }}
        >
          <Feather name="shopping-cart" size={20} color="#000" />
          <Text style={styles.buyButtonText}>Tambah ke Keranjang</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: {
    paddingBottom: 100, // Memberi ruang agar tidak tertutup tombol beli
  },
  headerButton: {
    backgroundColor: "rgba(0,0,0,0.4)",
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
  },
  imageContainer: {
    height: 400,
    backgroundColor: "rgba(255,255,255,0.05)",
    justifyContent: "center",
    alignItems: "center",
  },
  productImage: {
    width: "70%",
    height: "70%",
    resizeMode: "contain",
  },
  detailsContainer: {
    padding: 24,
  },
  productType: { color: "#CFCFCF", fontSize: 14, marginBottom: 4 },
  productName: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "bold",
    lineHeight: 34,
  },
  productPrice: {
    color: GOLD_ACCENT,
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 8,
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.1)",
    marginVertical: 24,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
  },
  description: {
    color: "#CFCFCF",
    fontSize: 15,
    lineHeight: 24,
  },
  ratingSummary: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  starContainer: { flexDirection: "row" },
  ratingText: {
    color: "#CFCFCF",
    marginLeft: 8,
    fontSize: 14,
  },
  reviewCard: {
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  reviewHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  reviewUser: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  reviewComment: {
    color: "#CFCFCF",
    fontSize: 14,
  },
  footer: {
    padding: 20,
    backgroundColor: "#000",
    borderTopWidth: 1,
    borderTopColor: "rgba(255, 255, 255, 0.1)",
  },
  buyButton: {
    flexDirection: "row",
    backgroundColor: GOLD_ACCENT,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  buyButtonText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 10,
  },
});

export default ProductDetailScreen;
