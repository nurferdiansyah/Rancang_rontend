import React, { createContext, useState, useEffect, useContext } from "react";
import { Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { cartAPI, orderAPI } from "../services/api";

const CartContext = createContext();

export const useCart = () => {
  return useContext(CartContext);
};

const initialCartItems = [];

const initialAddress = {
  name: "Bagas",
  phone: "(+62) 822 1010 2020",
  street: "Jl. Melati Putih No. 12, Kel. Cempaka, Kec. Mawar",
  city: "Kota Harum",
  zip: "12345",
};

export const CartProvider = ({ children }) => {
  const [user, setUser] = useState({
    name: "Bagas",
    email: "Bagas1000@gmail.com",
    image: null, // akan menyimpan URI gambar profil
  });

  // --- FAVORITES STATE ---
  const [favoriteItems, setFavoriteItems] = useState([]);

  const [cartItems, setCartItems] = useState(initialCartItems);
  const [subtotal, setSubtotal] = useState(0);
  const [total, setTotal] = useState(0);
  const [address, setAddress] = useState(initialAddress);
  const [paymentMethods, setPaymentMethods] = useState([
    {
      id: "1",
      cardType: "Visa",
      cardNumber: "4242424242424242",
      expiryDate: "12/25",
      cvv: "123",
      cardHolder: "Bagas",
    },
    {
      id: "2",
      cardType: "Mastercard",
      cardNumber: "5555555555555555",
      expiryDate: "08/26",
      cvv: "456",
      cardHolder: "Bagas Saputra",
    },
  ]);
  const [orderHistory, setOrderHistory] = useState([]);

  useEffect(() => {
    const loadCartFromAPI = async () => {
      try {
        const token = await AsyncStorage.getItem("auth_token");
        if (!token) return;
        const response = await cartAPI.getCart();
        if (response.data && response.data.length > 0) {
          const formatted = response.data.map((item) => ({
            ...item.product,
            quantity: item.quantity,
            cartId: item.id,
          }));
          setCartItems(formatted);
        }
      } catch (error) {
        console.log("Gagal load cart dari API:", error.message);
      }
    };

    const loadOrdersFromAPI = async () => {
      try {
        const token = await AsyncStorage.getItem("auth_token");
        if (!token) return;
        const response = await orderAPI.getOrders();
        console.log("=== ORDER HISTORY ===");
        console.log(JSON.stringify(response));
        if (response.data && response.data.length > 0) {
          setOrderHistory(response.data);
        }
      } catch (error) {
        console.log("Gagal load orders dari API:", error.message);
      }
    };

    loadCartFromAPI();
    loadOrdersFromAPI();
  }, []);

  const shippingCost = 12000;

  const calculateSubtotal = (items) => {
    return items.reduce((total, item) => {
      const rawPrice =
        typeof item.price === "string"
          ? parseFloat(item.price.replace(/[^0-9.]/g, ""))
          : parseFloat(item.price);
      return total + rawPrice * item.quantity;
    }, 0);
  };

  const handleUpdateQuantity = (itemId, amount) => {
    const updatedCartItems = cartItems
      .map((item) => {
        if (item.id === itemId) {
          const newQuantity = item.quantity + amount;
          return { ...item, quantity: Math.max(1, newQuantity) };
        }
        return item;
      })
      .filter((item) => item.quantity > 0);
    setCartItems(updatedCartItems);
  };

  const handleRemoveItem = (itemId) => {
    const updatedCartItems = cartItems.filter((item) => item.id !== itemId);
    setCartItems(updatedCartItems);
  };

  const addToCart = async (product) => {
    try {
      console.log("=== ADD TO CART ===");
      console.log("Product ID:", product.id);

      const result = await cartAPI.addItem(product.id, 1);
      console.log("Cart API result:", JSON.stringify(result));

      // Update state lokal setelah API sukses
      setCartItems((prevItems) => {
        const existingItem = prevItems.find((item) => item.id === product.id);
        if (existingItem) {
          return prevItems.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          );
        } else {
          return [
            ...prevItems,
            { ...product, quantity: 1, size: product.size || "50 ml" },
          ];
        }
      });
    } catch (error) {
      console.log("=== ADD TO CART ERROR ===");
      console.log("Error:", error.message);
      console.log("Response:", JSON.stringify(error.response?.data));
    }
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const updateAddress = (newAddress) => {
    setAddress(newAddress);
  };

  // --- USER FUNCTIONS ---
  const updateUser = (newUserData) => {
    setUser((prevUser) => ({ ...prevUser, ...newUserData }));
  };

  const addOrderToHistory = (order) => {
    setOrderHistory((prevHistory) => [order, ...prevHistory]);
  };

  const addPaymentMethod = (method) => {
    setPaymentMethods((prev) => [
      ...prev,
      { ...method, id: `CARD-${Date.now()}` },
    ]);
  };

  const updatePaymentMethod = (updatedMethod) => {
    setPaymentMethods((prev) =>
      prev.map((method) =>
        method.id === updatedMethod.id ? updatedMethod : method,
      ),
    );
  };

  // --- FAVORITE FUNCTIONS ---
  const isFavorite = (productId) => {
    return favoriteItems.some((item) => item.id === productId);
  };

  const toggleFavorite = (product) => {
    setFavoriteItems((prevFavorites) => {
      if (isFavorite(product.id)) {
        // Hapus dari favorit
        return prevFavorites.filter((item) => item.id !== product.id);
      } else {
        // Tambah ke favorit
        return [...prevFavorites, product];
      }
    });
  };

  const deletePaymentMethod = (methodId) => {
    setPaymentMethods((prev) =>
      prev.filter((method) => method.id !== methodId),
    );
  };

  useEffect(() => {
    const newSubtotal = calculateSubtotal(cartItems);
    if (cartItems.length === 0) {
      setSubtotal(0);
      setTotal(0);
      return;
    }
    setSubtotal(newSubtotal);
    setTotal(newSubtotal + shippingCost);
  }, [cartItems]);

  const value = {
    cartItems,
    subtotal,
    total,
    shippingCost,
    handleUpdateQuantity,
    addToCart,
    handleRemoveItem,
    address,
    updateAddress,
    user,
    updateUser,
    clearCart,
    orderHistory,
    addOrderToHistory,
    paymentMethods,
    addPaymentMethod,
    updatePaymentMethod,
    deletePaymentMethod,
    favoriteItems,
    toggleFavorite,
    isFavorite,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
