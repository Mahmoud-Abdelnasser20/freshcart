import { ReactNode } from "react";
import Navbar from "../components/shared/Navbar";
import Footer from "../components/shared/Footer";
import "../styles/globals.css";
import { Exo } from "next/font/google";
import Providers from "../components/providers/Providers";
import "../lib/fontawesome";
import { verifyToken } from "../features/auth/server/auth.actions";
import { getLoggedUserCart } from "../features/cart/server/cart.actions";
import { CartState } from "../features/cart/store/cart.slice";
import { WishlistState } from "../features/wishlist/store/wishlist.slice";
import { getLoggedUserWishlist } from "../features/wishlist/server/wishlist.actions";

const exo = Exo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-exo",
});

let defaultCartState: CartState = {
  cartId: null,
  numOfCartItems: 0,
  totalCartPrice: 0,
  products: [],
  error: null,
  isLoading: false,
};

let defaultWishlistState: WishlistState = {
  count: 0,
  data: [],
  error: null,
  isLoading: false,
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const authValues = await verifyToken();
  let cartState = defaultCartState;
  let wishlistState = defaultWishlistState;
  if (authValues.isAuthenticated) {
    try {
      const cartResponse = await getLoggedUserCart();
      const wishlistResponse = await getLoggedUserWishlist();
      cartState = {
        cartId: cartResponse.cartId,
        totalCartPrice: cartResponse.data.totalCartPrice,
        products: cartResponse.data.products,
        numOfCartItems: cartResponse.numOfCartItems,
        isLoading: false,
        error: null,
      };
      wishlistState = {
        count: wishlistResponse.count,
        data: wishlistResponse.data,
        error: null,
        isLoading: false
      }
    } catch (error) {
      cartState = defaultCartState;
    }
  }
  return (
    <html>
      <body className={`${exo.className} font-medium`}>
        <Providers preLoadedState={{ auth: authValues, cart: cartState, wishlist:wishlistState }}>
          <Navbar />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
