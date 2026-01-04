'use client'

import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import { productAPI, cartAPI, orderAPI } from "@/lib/api";

export const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppContextProvider = (props) => {
  const currency = process.env.NEXT_PUBLIC_CURRENCY || "₹";
  const router = useRouter();

  const [products, setProducts] = useState([]);
  const [user, setUser] = useState(null);
  const [isSeller, setIsSeller] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [cartItems, setCartItems] = useState({});
  const [loading, setLoading] = useState(false);

  // Check if user is authenticated
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (e) {
        console.error('Error parsing user data:', e);
      }
    }

    // Check admin/seller status
    const adminToken = localStorage.getItem('adminToken');
    const sellerToken = localStorage.getItem('sellerToken');
    setIsAdmin(!!adminToken);
    setIsSeller(!!sellerToken);
  }, []);

  // Fetch products from Product Service
  const fetchProductData = async () => {
    try {
      setLoading(true);
      const data = await productAPI.getAll();
      setProducts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching products:", error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch cart from Cart Service
  const fetchCart = async (userId) => {
    if (!userId) return;
    
    try {
      const data = await cartAPI.get(userId);
      if (data.success && data.cart && data.cart.items) {
        const cartMap = {};
        data.cart.items.forEach(item => {
          cartMap[item.product._id || item.product] = item.quantity;
        });
        setCartItems(cartMap);
      }
    } catch (error) {
      console.error("Error fetching cart:", error);
    }
  };

  // Add item to cart
  const addToCart = async (itemId, quantity = 1) => {
    if (!user) {
      router.push('/login');
      return;
    }

    try {
      await cartAPI.add(user._id || user.id, itemId, quantity);
      await fetchCart(user._id || user.id);
    } catch (error) {
      console.error("Error adding to cart:", error);
      throw error;
    }
  };

  // Update cart quantity
  const updateCartQuantity = async (itemId, quantity) => {
    if (!user) return;

    try {
      if (quantity === 0) {
        await cartAPI.remove(user._id || user.id, itemId);
      } else {
        await cartAPI.update(user._id || user.id, itemId, quantity);
      }
      await fetchCart(user._id || user.id);
    } catch (error) {
      console.error("Error updating cart:", error);
      throw error;
    }
  };

  // Get total items in cart
  const getCartCount = () => {
    let totalCount = 0;
    for (const id in cartItems) {
      if (cartItems[id] > 0) totalCount += cartItems[id];
    }
    return totalCount;
  };

  // Calculate total price
  const getCartAmount = () => {
    let totalAmount = 0;
    for (const id in cartItems) {
      const itemInfo = products.find((p) => (p._id || p.id) === id);
      if (!itemInfo) continue;
      totalAmount += (itemInfo.offerPrice || itemInfo.price) * cartItems[id];
    }
    return Math.floor(totalAmount * 100) / 100;
  };

  // Login user
  const login = async (email, password) => {
    try {
      const data = await authAPI.login(email, password);
      if (data.success && data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        setUser(data.user);
        await fetchCart(data.user._id || data.user.id);
        return { success: true };
      }
      return { success: false, message: data.message || 'Login failed' };
    } catch (error) {
      return { success: false, message: error.message || 'Login failed' };
    }
  };

  // Register user
  const register = async (userData) => {
    try {
      const data = await authAPI.register(userData);
      if (data.success && data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        setUser(data.user);
        return { success: true };
      }
      return { success: false, message: data.message || 'Registration failed' };
    } catch (error) {
      return { success: false, message: error.message || 'Registration failed' };
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('adminToken');
    localStorage.removeItem('sellerToken');
    setUser(null);
    setCartItems({});
    setIsSeller(false);
    setIsAdmin(false);
    router.push('/');
  };

  // Load cart when user is available
  useEffect(() => {
    if (user) {
      fetchCart(user._id || user.id);
    }
  }, [user]);

  // Fetch products on mount
  useEffect(() => {
    fetchProductData();
  }, []);

  const value = {
    user,
    setUser,
    currency,
    router,
    isSeller,
    setIsSeller,
    isAdmin,
    setIsAdmin,
    products,
    fetchProductData,
    cartItems,
    setCartItems,
    addToCart,
    updateCartQuantity,
    getCartCount,
    getCartAmount,
    login,
    register,
    logout,
    loading,
    fetchCart,
  };

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};

