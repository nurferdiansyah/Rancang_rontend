import React from "react";
import AppNavigator from "./src/navigation/AppNavigator";
import { CartProvider } from "./src/screens/CartContext";

export default function App() {
  // AppNavigator sekarang menjadi entry point dari tampilan aplikasi Anda
  return (
    <CartProvider>
      <AppNavigator />
    </CartProvider>
  );
}
