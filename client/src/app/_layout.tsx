import { Stack } from "expo-router";
import "../../global.css";
import { WishlistProvider } from "../../context/WishlistContext";

export default function RootLayout() {
  return (
    <WishlistProvider>
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    />
    </WishlistProvider>
  );
}