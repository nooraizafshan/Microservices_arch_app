"use client";
import React from "react";
import { assets } from "@/assets/assets";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useAppContext } from "@/context/AppContext";

const Navbar = () => {
  const router = useRouter();
  const { user, isSeller, isAdmin, getCartCount, logout } = useAppContext();

  return (
    <nav className="flex items-center justify-between px-6 md:px-16 lg:px-32 py-3 border-b border-gray-300 text-gray-700">
      <Image
        className="cursor-pointer w-28 md:w-32"
        onClick={() => router.push("/")}
        src={assets.logo}
        alt="Logo"
      />
      <div className="flex items-center gap-4 lg:gap-8 max-md:hidden">
        <Link href="/" className="hover:text-gray-900 transition">
          Home
        </Link>
        <Link href="/all-products" className="hover:text-gray-900 transition">
          Shop
        </Link>
        <Link href="/" className="hover:text-gray-900 transition">
          About Us
        </Link>
        <Link href="/" className="hover:text-gray-900 transition">
          Contact
        </Link>

        {isSeller && (
          <button
            onClick={() => router.push("/seller")}
            className="text-xs border px-4 py-1.5 rounded-full"
          >
            Seller Dashboard
          </button>
        )}

        {isAdmin && (
          <button
            onClick={() => router.push("/admin/dashboard")}
            className="text-xs border px-4 py-1.5 rounded-full"
          >
            Admin Dashboard
          </button>
        )}
      </div>

      <ul className="hidden md:flex items-center gap-4">
        <Image className="w-4 h-4" src={assets.search_icon} alt="Search Icon" />
        {user ? (
          <>
            <button
              onClick={() => router.push("/cart")}
              className="relative flex items-center gap-2 hover:text-gray-900 transition"
            >
              <Image src={assets.cart_icon} alt="Cart Icon" className="w-6 h-6" />
              {getCartCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {getCartCount()}
                </span>
              )}
            </button>
            <div className="relative group">
              <button className="flex items-center gap-2 hover:text-gray-900 transition">
                <Image src={assets.user_icon} alt="User Icon" className="w-6 h-6" />
                <span className="text-sm">{user.fullName || user.email}</span>
              </button>
              <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">
                <button
                  onClick={() => router.push("/my-orders")}
                  className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm"
                >
                  My Orders
                </button>
                <button
                  onClick={logout}
                  className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm"
                >
                  Logout
                </button>
              </div>
            </div>
          </>
        ) : (
          <button
            onClick={() => router.push("/login")}
            className="flex items-center gap-2 hover:text-gray-900 transition"
          >
            <Image src={assets.user_icon} alt="User Icon" className="w-6 h-6" />
            Account
          </button>
        )}
      </ul>

      <div className="flex items-center md:hidden gap-3">
        {isSeller && (
          <button
            onClick={() => router.push("/seller")}
            className="text-xs border px-4 py-1.5 rounded-full"
          >
            Seller
          </button>
        )}
        {user ? (
          <>
            <button
              onClick={() => router.push("/cart")}
              className="relative"
            >
              <Image src={assets.cart_icon} alt="Cart Icon" className="w-6 h-6" />
              {getCartCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  {getCartCount()}
                </span>
              )}
            </button>
            <button
              onClick={() => router.push("/my-orders")}
              className="text-xs"
            >
              Orders
            </button>
          </>
        ) : (
          <button
            onClick={() => router.push("/login")}
            className="flex items-center gap-2"
          >
            <Image src={assets.user_icon} alt="User Icon" className="w-6 h-6" />
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

