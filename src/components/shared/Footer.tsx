import freshCartLogo from "../../assets/images/freshcart-logo.svg";
import freshCartMiniLogo from "../../assets/images/mini-logo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faPinterestP,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";
import Link from "next/link";

export default function Footer() {
  return (
    <>
      <footer className="py-5">
        <div className="container">
          <div className="grid md:grid-cols-2 xl:grid-cols-5 py-5 gap-3">
            <div className="xl:col-span-2 space-y-3 p-2">
              <img src={freshCartLogo.src} alt="Freshcart" />
              <p>
                Freshcart is a versatile e-commerce platform offering a wide
                range of products, from clothing to electronics. It provides a
                user-friendly experience for seamless shopping across diverse
                categories.
              </p>

              <ul className="flex items-center gap-4 text-gray-500 *:hover:text-gray-600 *:transition-colors *:duration-200">
                <li>
                  <a href="">
                    <FontAwesomeIcon icon={faFacebookF} />
                  </a>
                </li>
                <li>
                  <a href="">
                    <FontAwesomeIcon icon={faTwitter} />
                  </a>
                </li>
                <li>
                  <a href="">
                    <FontAwesomeIcon icon={faInstagram} />
                  </a>
                </li>
                <li>
                  <a href="">
                    <FontAwesomeIcon icon={faPinterestP} />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-bold text-xl mb-2">Categories</h2>

              <ul className="space-y-3 *:hover:text-primary-600 *:transition-colors *:duration-200">
                <li>
                  <Link href={"/categories/6439d5b90049ad0b52b90048"}>Men's Fashion</Link>
                </li>
                <li>
                  <Link href={"/categories/6439d58a0049ad0b52b9003f"}>Women's Fashion</Link>
                </li>
                <li>
                  <Link href={"/categories/6439d40367d9aa4ca97064cc"}>Baby & Toys</Link>
                </li>
                <li>
                  <Link href={"/categories/6439d30b67d9aa4ca97064b1"}>Beauty & Health</Link>
                </li>
                <li>
                  <Link href={"/categories/6439d2d167d9aa4ca970649f"}>Electronics</Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-bold text-xl mb-2">Quick Links</h2>

              <ul className="space-y-3 *:hover:text-primary-600 *:transition-colors *:duration-200">
                <li>
                  <Link href={"/contact"}>Contact Us</Link>
                </li>
                <li>
                  <Link href={"/privacy-policy"}>Privacy Policy</Link>
                </li>
                <li>
                  <Link href={"/terms"}>Terms of Service</Link>
                </li>
                <li>
                  <Link href={"/shipping-policy"}>Shipping Policy</Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-bold text-xl mb-2">Customer Service</h2>

              <ul className="space-y-3 *:hover:text-primary-600 *:transition-colors *:duration-200">
                <li>
                  <Link href={"/account"}>My Account</Link>
                </li>
                <li>
                  <Link href={"/orders"}>My Orders</Link>
                </li>
                <li>
                  <Link href={"/wishlist"}>Wishlist</Link>
                </li>
                <li>
                  <Link href={"/returns-and-refunds"}>Returns & Refunds</Link>
                </li>
                <li>
                  <Link href={"/help-center"}>Help Center</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex justify-between items-center p-3 border-t border-t-gray-300/50">
            <p>
              &copy; {new Date().getFullYear()} Freshcart. All rights reserved.
            </p>
            <img src={freshCartMiniLogo.src} alt="Freshcart Mini Logo" className="w-8"/>
          </div>
        </div>
      </footer>
    </>
  );
}
