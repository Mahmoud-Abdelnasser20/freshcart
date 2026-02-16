import { useDispatch } from "react-redux";
import { getLoggedUserWishlist } from "../server/wishlist.actions";
import { setWishlistData } from "../store/wishlist.slice";

export function useWishlist() {
  const dispatch = useDispatch();

  const refreshWishlist = async () => {
    const response = await getLoggedUserWishlist();
    if (response.status === "success") {
      dispatch(
        setWishlistData({
          count: response.count,
          data: response.data,
        }),
      );
    }
  };

  return { refreshWishlist };
}
