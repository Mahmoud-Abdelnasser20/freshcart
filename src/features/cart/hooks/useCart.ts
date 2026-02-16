import { useDispatch } from "react-redux";
import { setCartData, setCartError, setCartLoading } from "../store/cart.slice";
import { getLoggedUserCart } from "../server/cart.actions";

export function useCart() {
  const dispatch = useDispatch();

  const refreshCart = async () => {
    try {
      dispatch(setCartLoading(true));
      const response = await getLoggedUserCart();

      if (response.status === "success") {
        dispatch(
          setCartData({
            numOfCartItems: response.numOfCartItems,
            cartId: response.cartId,
            products: response.data.products,
            totalCartPrice: response.data.totalCartPrice,
          }),
        );
      } else {
        dispatch(setCartError("Failed to fetch cart"));
      }
    } catch (error) {
      dispatch(setCartError("Failed to fetch cart"));
      console.error("Error fetching cart:", error);
    }
  };

  return { refreshCart };
}
