import { Stack } from "expo-router";
import "../../global.css";
import { WishlistProvider } from "../../context/WishlistContext";
import Toast from "react-native-toast-message";
import { CartProvider } from "../../context/CartContext";

export default function RootLayout() {
  return (
    <WishlistProvider>
      <CartProvider>
      <>
      <Stack
      screenOptions={{
        headerShown: false,
      }}
    />
    <Toast/>
      </>
      </CartProvider>
    </WishlistProvider>
  );
}