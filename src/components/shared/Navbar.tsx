"use client";
import Link from "next/link";
import Image from "next/image";
import freshCartLogo from "../../assets/images/freshcart-logo.svg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBabyCarriage,
  faBars,
  faBolt,
  faCartShopping,
  faChevronDown,
  faEllipsis,
  faPerson,
  faPersonDress,
  faPhone,
  faRightFromBracket,
  faSearch,
  faShoppingBasket,
  faSuitcaseMedical,
  faUserPlus,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import {
  faAddressCard,
  faHeart,
  faEnvelope,
  faUser,
} from "@fortawesome/free-regular-svg-icons";
import { usePathname } from "next/navigation";
import React from "react";
import { useAppSelector } from "@/src/store/store";
import useLogout from "@/src/features/auth/hooks/useLogout";

export default function Navbar() {
  const { logout } = useLogout();
  const pathname = usePathname();
  const [menuIsOpen, setMenuIsOpen] = React.useState(false);

  function toggleMenu() {
    setMenuIsOpen(!menuIsOpen);
  }

  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const { numOfCartItems } = useAppSelector((state) => state.cart);
  const { count: wishlistCount } = useAppSelector((state) => state.wishlist);

  return (
    <>
      <header>
        <div className="container">
          {/* top nav */}
          <div className="hidden lg:flex justify-between items-center border-b border-gray-300/50 py-2 text-sm">
            <ul className="flex gap-5 *:flex *:gap-2 *:items-center">
              <li>
                <FontAwesomeIcon icon={faPhone} />
                <a href="tel:+1 (800) 123-4567">+1 (800) 123-4567</a>
              </li>
              <li>
                <FontAwesomeIcon icon={faEnvelope} />
                <a href="mailto:support@freshcart.com">support@freshcart.com</a>
              </li>
            </ul>

            <ul className="flex gap-5">
              <li>
                <Link href={"/orders"}>Track Orders</Link>
              </li>
              <li>
                <Link href={"/contact"}>Contact</Link>
              </li>
              <li>
                <select defaultValue={"egp"}>
                  <option value={"egp"}>EGP</option>
                  <option value={"sar"}>SAR</option>
                  <option value={"aed"}>AED</option>
                </select>
              </li>
              <li>
                <select defaultValue={"ar"}>
                  <option value="ar">العربية</option>
                  <option value="en">English</option>
                </select>
              </li>
            </ul>
          </div>
          {/* middle nav */}
          <nav className="flex justify-between items-center py-5">
            <h1>
              <Link href={"/"}>
                <Image src={freshCartLogo} alt="FreshCart Logo" />
              </Link>
            </h1>

            <search className="relative hidden lg:block">
              <input
                type="text"
                placeholder="Search for products..."
                className="form-control xl:min-w-96 lg:min-w-64"
              />
              <FontAwesomeIcon
                icon={faSearch}
                className="absolute right-2 top-1/2 -translate-y-1/2"
              />
            </search>

            <ul className="hidden lg:flex justify-between items-center gap-8 ">
              <li>
                <Link
                  href={"/wishlist"}
                  className={`flex flex-col items-center hover:text-primary-600 transform:color duration-200 ${pathname === "/wishlist" ? "text-primary-600" : ""}`}
                >
                  <div className="relative">
                    <FontAwesomeIcon className="text-xl" icon={faHeart} />
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-semibold rounded-full px-1.5">
                      {wishlistCount > 9 ? "9+" : wishlistCount}
                    </span>
                  </div>
                  <span className="text-sm">Wishlist</span>
                </Link>
              </li>
              <li>
                <Link
                  href={"/cart"}
                  className={`flex flex-col items-center hover:text-primary-600 transform:color duration-200 ${pathname === "/cart" ? "text-primary-600" : ""}`}
                >
                  <div className="relative">
                    <FontAwesomeIcon
                      className="text-xl"
                      icon={faCartShopping}
                    />
                    <span className="absolute -top-2 -right-2 bg-primary-600 text-white text-xs font-semibold rounded-full px-1.5">
                      {numOfCartItems > 9 ? "9+" : numOfCartItems}
                    </span>
                  </div>
                  <span className="text-sm">Cart</span>
                </Link>
              </li>
              {isAuthenticated && (
                <li>
                  <Link
                    href={"/orders"}
                    className={`flex flex-col items-center hover:text-primary-600 transform:color duration-200 ${pathname === "/orders" ? "text-primary-600" : ""}`}
                  >
                    <div className="relative">
                      <FontAwesomeIcon
                        className="text-xl"
                        icon={faShoppingBasket}
                      />
                    </div>
                    <span className="text-sm">Orders</span>
                  </Link>
                </li>
              )}

              <li>
                <Link
                  href={"/account"}
                  className={`flex flex-col items-center hover:text-primary-600 transform:color duration-200 ${pathname === "/account" ? "text-primary-600" : ""}`}
                >
                  <div>
                    <FontAwesomeIcon className="text-xl" icon={faUser} />
                  </div>
                  <span className="text-sm">Account</span>
                </Link>
              </li>

              {isAuthenticated ? (
                <>
                  <li
                    className={`flex flex-col items-center hover:text-primary-600 transform:color duration-200 cursor-pointer ${pathname === "/logout" ? "text-primary-600" : ""}`}
                    onClick={logout}
                  >
                    <div>
                      <FontAwesomeIcon
                        className="text-xl"
                        icon={faRightFromBracket}
                      />
                    </div>

                    <span className="text-sm">Logout</span>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link
                      href={"/signup"}
                      className={`flex flex-col items-center hover:text-primary-600 transform:color duration-200 ${pathname === "/signup" ? "text-primary-600" : ""}`}
                    >
                      <div>
                        <FontAwesomeIcon
                          className="text-xl"
                          icon={faUserPlus}
                        />
                      </div>

                      <span className="text-sm">Sign up</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={"/login"}
                      className={`flex flex-col items-center hover:text-primary-600 transform:color duration-200 ${pathname === "/login" ? "text-primary-600" : ""}`}
                    >
                      <div>
                        <FontAwesomeIcon
                          className="text-xl"
                          icon={faAddressCard}
                        />
                      </div>

                      <span className="text-sm">Login</span>
                    </Link>
                  </li>
                </>
              )}
            </ul>

            <button
              className="lg:hidden btn bg-primary-600 text-white"
              onClick={toggleMenu}
            >
              {menuIsOpen ? (
                <FontAwesomeIcon icon={faXmark} />
              ) : (
                <FontAwesomeIcon icon={faBars} />
              )}
            </button>
          </nav>
        </div>
        {/* bottom (categories) */}
        <nav className="hidden lg:block bg-gray-100 py-3">
          <div className="container flex gap-8 items-center">
            <div className="relative group">
              <button className="btn flex items-center gap-3 bg-primary-600 text-white hover:bg-primary-700 transform:color duration-200">
                <FontAwesomeIcon icon={faBars} />
                <span>All Categories</span>
                <FontAwesomeIcon icon={faChevronDown} />
              </button>

              <menu className="absolute z-50 bg-white shadow rounded-lg divide-y-2 divide-gray-300/30 *:p-2 w-full hidden group-hover:block *:hover:bg-gray-300 *:transition-colors *:duration-200">
                <li>
                  <Link
                    className="flex gap-2 items-center"
                    href={"/categories/6439d5b90049ad0b52b90048"}
                  >
                    <FontAwesomeIcon icon={faPerson} />
                    <span>Men's Fashion</span>
                  </Link>
                </li>
                <li>
                  <Link
                    className="flex gap-2 items-center"
                    href={"/categories/6439d58a0049ad0b52b9003f"}
                  >
                    <FontAwesomeIcon icon={faPersonDress} />
                    <span>Women's Fashion</span>
                  </Link>
                </li>
                <li>
                  <Link
                    className="flex gap-2 items-center"
                    href={"/categories/6439d40367d9aa4ca97064cc"}
                  >
                    <FontAwesomeIcon icon={faBabyCarriage} />
                    <span>Baby & Toys</span>
                  </Link>
                </li>
                <li>
                  <Link
                    className="flex gap-2 items-center"
                    href={"/categories/6439d30b67d9aa4ca97064b1"}
                  >
                    <FontAwesomeIcon icon={faSuitcaseMedical} />
                    <span>Beauty & Health</span>
                  </Link>
                </li>
                <li>
                  <Link
                    className="flex gap-2 items-center"
                    href={"/categories/6439d2d167d9aa4ca970649f"}
                  >
                    <FontAwesomeIcon icon={faBolt} />
                    <span>Electronics</span>
                  </Link>
                </li>
                <li>
                  <Link
                    className="flex gap-2 items-center"
                    href={"/categories"}
                  >
                    <FontAwesomeIcon icon={faEllipsis} />
                    <span>View All Categories</span>
                  </Link>
                </li>
              </menu>
            </div>

            <ul className="flex gap-5 ">
              <li>
                <Link
                  href={"/"}
                  className={`hover:text-primary-500 transition-colors duration-200 ${pathname === "/" ? "text-primary-600" : ""}`}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href={"/#featured-products"}
                  className={`hover:text-primary-500 transition-colors duration-200 ${pathname === "/featured-products" ? "text-primary-600" : ""}`}
                >
                  Featured Products
                </Link>
              </li>
              <li>
                <Link
                  href={"/brands"}
                  className={`hover:text-primary-500 transition-colors duration-200 ${pathname === "/brands" ? "text-primary-600" : ""}`}
                >
                  Brands
                </Link>
              </li>
            </ul>
          </div>
        </nav>
        {/* offcanvas menu */}

        <div
          className={`fixed inset-0 z-30 bg-black/50 transition-opacity duration-300 cursor-pointer
                    ${menuIsOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
          onClick={toggleMenu}
        ></div>
        <div
          className={`offcanvas fixed z-40 bg-white p-4 min-h-screen w-80 top-0
                            transition-all duration-300 ease-in-out
                            ${menuIsOpen ? "left-0" : "-left-full"}`}
        >
          <div className="flex justify-between items-center py-3 border-b border-b-gray-300 mb-3">
            <Image src={freshCartLogo} alt="FreshCart Logo" />
            <button className="btn rounded-full px-2 py-2" onClick={toggleMenu}>
              <FontAwesomeIcon icon={faXmark} />
            </button>
          </div>
          <search className="relative">
            <input
              type="text"
              placeholder="Search for products..."
              className="form-control w-full"
            />
            <FontAwesomeIcon
              icon={faSearch}
              className="absolute right-2 top-1/2 -translate-y-1/2"
            />
          </search>
          <div className="border-b border-b-gray-300">
            <h2 className="text-lg font-semibold py-2">Main Menu</h2>
            <ul className="*:py-3 *:px-2 *:hover:bg-gray-100 *:transition-colors *:duration-200">
              <li
                className={`${pathname === "/wishlist" ? "bg-gray-100" : ""}`}
              >
                <Link
                  href={"/wishlist"}
                  className={`flex gap-2 items-center hover:text-primary-600 transform:color duration-200 ${pathname === "/wishlist" ? "text-primary-600" : ""}`}
                >
                  <div className="relative">
                    <FontAwesomeIcon className="text-xl" icon={faHeart} />
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-semibold rounded-full px-1.5">
                      {wishlistCount > 9 ? "9+" : wishlistCount}
                    </span>
                  </div>
                  <span className="">Wishlist</span>
                </Link>
              </li>
              <li className={`${pathname === "/cart" ? "bg-gray-100" : ""}`}>
                <Link
                  href={"/cart"}
                  className={`flex gap-2 items-center hover:text-primary-600 transform:color duration-200 ${pathname === "/cart" ? "text-primary-600" : ""}`}
                >
                  <div className="relative">
                    <FontAwesomeIcon className="text-xl" icon={faCartShopping} />
                    <span className="absolute -top-2 -right-2 bg-primary-600 text-white text-xs font-semibold rounded-full px-1.5">
                      {numOfCartItems > 9 ? "9+" : numOfCartItems}
                    </span>
                  </div>
                  <span className="">Cart</span>
                </Link>
              </li>
              <li className={`${pathname === "/account" ? "bg-gray-100" : ""}`}>
                <Link
                  href={"/account"}
                  className={`flex gap-2 items-center hover:text-primary-600 transform:color duration-200 ${pathname === "/account" ? "text-primary-600" : ""}`}
                >
                  <FontAwesomeIcon className="text-xl" icon={faUser} />
                  <span className="">Account</span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-semibold py-2">Account</h2>
            <ul className="*:py-3 *:px-2 *:hover:bg-gray-100 *:transition-colors *:duration-200">
              {isAuthenticated ? (
                <>
                  <li
                    className={`flex gap-2 items-center hover:text-primary-600 transform:color duration-200 cursor-pointer ${pathname === "/logout" ? "text-primary-600 bg-gray-100" : ""}`}
                  >
                    <FontAwesomeIcon
                      className="text-xl"
                      icon={faRightFromBracket}
                    />
                    <span className="">Logout</span>
                  </li>
                </>
              ) : (
                <>
                  <li
                    className={`${pathname === "/signup" ? "bg-gray-100" : ""}`}
                  >
                    <Link
                      href={"/signup"}
                      className={`flex gap-2 items-center hover:text-primary-600 transform:color duration-200 ${pathname === "/signup" ? "text-primary-600" : ""}`}
                    >
                      <FontAwesomeIcon className="text-xl" icon={faUserPlus} />
                      <span className="">Sign up</span>
                    </Link>
                  </li>
                  <li
                    className={`${pathname === "/login" ? "bg-gray-100" : ""}`}
                  >
                    <Link
                      href={"/login"}
                      className={`flex gap-2 items-center hover:text-primary-600 transform:color duration-200 ${pathname === "/login" ? "text-primary-600" : ""}`}
                    >
                      <FontAwesomeIcon
                        className="text-xl"
                        icon={faAddressCard}
                      />
                      <span className="">Login</span>
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </header>
    </>
  );
}