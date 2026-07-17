// import { dummyCart } from "@/assets/assets";
// import { Product } from "@/constants/types";

// // React hooks and utilities
// import {createContext, ReactNode, useContext, useEffect,useState} from "react";

// /*
// |--------------------------------------------------------------------------
// | CartItem Type
// |--------------------------------------------------------------------------
// | This defines the structure of a single cart item.
// |
// | Every product added to cart will follow this format.
// */

// export type CartItem = {
//   id: string; // unique cart item id

//   productId: string; // product database id

//   product: Product; // full product object

//   quantity: number; // number of products added

//   size: string; // selected product size

//   price: number; // product price
// };

// /*
// |--------------------------------------------------------------------------
// | CartContextType
// |--------------------------------------------------------------------------
// | Defines everything that will be available globally
// | inside the Cart Context.
// */

// type CartContextType = {
  
//   // all cart products
//   cartItems: CartItem[];

//   // add product to cart
//   addToCart: (
//     product: Product,
//     size: string
//   ) => Promise<void>;

//   // remove product from cart
//   removeFromCart: (
//     productId: string,
//     size: string
//   ) => Promise<void>;

//   // update product quantity
//   updateQuantity: (
//     productId: string,
//     quantity: number,
//     size: string
//   ) => Promise<void>;

//   // remove all products from cart
//   clearCart: () => Promise<void>;

//   // total cart price
//   cartTotal: number;

//   // total number of items
//   itemCount: number;

//   // loading state
//   isLoading: boolean;
// };

// /*
// |--------------------------------------------------------------------------
// | Creating Cart Context
// |--------------------------------------------------------------------------
// | This creates a global cart context.
// |
// | "undefined" helps us later check if provider exists.
// */

// const CartContext = createContext<CartContextType | undefined>(
//   undefined
// );

// /*
// |--------------------------------------------------------------------------
// | Cart Provider Component
// |--------------------------------------------------------------------------
// | Wraps the app and gives all child components
// | access to cart data and cart functions.
// */

// export function CartProvider({
//   children,
// }: {
//   children: ReactNode;
// }) {

//   /*
//   --------------------------------------------------------------------------
//   | cartItems State
//   --------------------------------------------------------------------------
//   | Stores all products inside cart.
//   */

//   const [cartItems, setCartItems] = useState<CartItem[]>([]);

//   /*
//   --------------------------------------------------------------------------
//   | isLoading State
//   --------------------------------------------------------------------------
//   | Used while fetching cart data.
//   */

//   const [isLoading, setIsLoading] = useState(false);

//   /*
//   --------------------------------------------------------------------------
//   | cartTotal State
//   --------------------------------------------------------------------------
//   | Stores total cart price.
//   */

//   const [cartTotal, setCartTotal] = useState(0);

//   /*
//   --------------------------------------------------------------------------
//   | fetchCart()
//   --------------------------------------------------------------------------
//   | Simulates fetching cart data from backend/API.
//   |
//   | Currently using dummy data.
//   */

//   const fetchCart = async () => {

//     // start loading
//     setIsLoading(true);

//     // dummy backend response
//     const serverCart = dummyCart;

//     /*
//     ------------------------------------------------------------------------
//     | Mapping Backend Data
//     ------------------------------------------------------------------------
//     | Converts backend cart structure into frontend CartItem format.
//     */

//     const mappedItems: CartItem[] = serverCart.items.map(
//       (item: any) => ({
        
//         // unique id
//         id: item.product._id,

//         // product id
//         productId: item.product._id,

//         // full product object
//         product: item.product,

//         // selected quantity
//         quantity: item.quantity,

//         // selected size
//         size: item?.size || "M",

//         // product price
//         price: item.price,
//       })
//     );

//     // saving mapped products into cart
//     setCartItems(mappedItems);

//     // saving total cart amount
//     setCartTotal(serverCart.totalAmount);

//     // stop loading
//     setIsLoading(false);
//   };

//   /*
//   --------------------------------------------------------------------------
//   | useEffect()
//   --------------------------------------------------------------------------
//   | Runs once when app/component loads.
//   | Automatically fetches cart data.
//   */

//   useEffect(() => {
//     fetchCart();
//   }, []);

//   /*
//   --------------------------------------------------------------------------
//   | addToCart()
//   --------------------------------------------------------------------------
//   | Adds a new product into cart.
//   |
//   | Parameters:
//   | - product -> product object
//   | - size    -> selected size
//   */

//   const addToCart = async (
//     product: Product,
//     size: string
//   ) => {};

//   /*
//   --------------------------------------------------------------------------
//   | removeFromCart()
//   --------------------------------------------------------------------------
//   | Removes a product from cart using:
//   | - product id
//   | - size
//   */

//   const removeFromCart = async (
//     productId: string,
//     size: string
//   ) => {};

//   /*
//   --------------------------------------------------------------------------
//   | updateQuantity()
//   --------------------------------------------------------------------------
//   | Updates the quantity of a product already in cart.
//   */

//   const updateQuantity = async (
//     productId: string,
//     quantity: number,
//     size: string = "M"
//   ) => {};

//   /*
//   --------------------------------------------------------------------------
//   | clearCart()
//   --------------------------------------------------------------------------
//   | Removes all products from cart.
//   */

//   const clearCart = async () => {};

//   /*
//   --------------------------------------------------------------------------
//   | itemCount
//   --------------------------------------------------------------------------
//   | Calculates total number of items inside cart.
//   |
//   | Example:
//   | Product A = 2
//   | Product B = 1
//   |
//   | Total = 3
//   */

//   const itemCount = cartItems.reduce(
//     (sum, item) => sum + item.quantity,
//     0
//   );

//   /*
//   --------------------------------------------------------------------------
//   | Provider Return
//   --------------------------------------------------------------------------
//   | Makes cart data/functions available globally.
//   */

//   return (
//     <CartContext.Provider
//       value={{
//         cartItems,
//         addToCart,
//         removeFromCart,
//         updateQuantity,
//         clearCart,
//         cartTotal,
//         itemCount,
//         isLoading,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// }

// /*
// |--------------------------------------------------------------------------
// | useCart() Custom Hook
// |--------------------------------------------------------------------------
// | Makes accessing cart context easier.
// |
// | Example:
// | const { cartItems } = useCart()
// */

// export function useCart() {

//   // getting context data
//   const context = useContext(CartContext);

//   /*
//   --------------------------------------------------------------------------
//   | Safety Check
//   --------------------------------------------------------------------------
//   | Prevents using useCart outside CartProvider.
//   */

//   if (context === undefined) {
//     throw new Error(
//       "useCart must be used within a CartProvider"
//     );
//   }

//   // return cart data/functions
//   return context;
// }

// // we also have the code in the _layout.tsx in the(tabs folder)