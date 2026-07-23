import { Stack } from "expo-router";
import "../../global.css";
import { WishlistProvider } from "../../context/WishlistContext";
import Toast from "react-native-toast-message";

export default function RootLayout() {
  return (
    <WishlistProvider>
      <>
      <Stack
      screenOptions={{
        headerShown: false,
      }}
    />
    <Toast/>
      </>
    

    </WishlistProvider>
  );
}