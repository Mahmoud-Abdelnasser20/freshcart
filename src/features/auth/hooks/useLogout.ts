import { useDispatch } from "react-redux";
import { setAuthInfo } from "../store/auth.slice";
import { deleteToken } from "../server/auth.actions";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { clearCart } from "../../cart/store/cart.slice";
import { clearWishlist } from "../../wishlist/store/wishlist.slice";


export default function useLogout() {
  const dispatch = useDispatch();
  const router = useRouter();

  const logout = async () => {
    await deleteToken();
    dispatch(setAuthInfo({ isAuthenticated: false, userInfo: null }));
    dispatch(clearCart());
    dispatch(clearWishlist());
    toast.success("Logged out successfully");
    router.push("/login");
    router.refresh();
  };

  return { logout };
}
