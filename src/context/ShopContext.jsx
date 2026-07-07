import { createContext, useState, useContext, useEffect } from "react";
import toast from "react-hot-toast";

const ShopContext = createContext();

export const useShop = () => useContext(ShopContext);

export const ShopProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [cart, setCart] = useState(() => {
    if (user) {
      const savedCart = localStorage.getItem(`${user.email}_cart`);
      return savedCart ? JSON.parse(savedCart) : [];
    }
    return [];
  });

  const [wishlist, setWishlist] = useState(() => {
    if (user) {
      const savedWishlist = localStorage.getItem(`${user.email}_wishlist`);
      return savedWishlist ? JSON.parse(savedWishlist) : [];
    }
    return [];
  });

  const [orders, setOrders] = useState(() => {
    if (user) {
      const savedOrders = localStorage.getItem(`${user.email}_orders`);
      return savedOrders ? JSON.parse(savedOrders) : [];
    }
    return [];
  });

  // Save changes to localStorage whenever data updates
  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem(`${user.email}_cart`, JSON.stringify(cart));
      localStorage.setItem(`${user.email}_wishlist`, JSON.stringify(wishlist));
      localStorage.setItem(`${user.email}_orders`, JSON.stringify(orders));
    } else {
      localStorage.removeItem("user");
    }
  }, [cart, wishlist, user, orders]);

  // Load user data when user logs in/out
  useEffect(() => {
    if (user) {
      const savedCart = localStorage.getItem(`${user.email}_cart`);
      setCart(savedCart ? JSON.parse(savedCart) : []);

      const savedWishlist = localStorage.getItem(`${user.email}_wishlist`);
      setWishlist(savedWishlist ? JSON.parse(savedWishlist) : []);

      const savedOrders = localStorage.getItem(`${user.email}_orders`);
      setOrders(savedOrders ? JSON.parse(savedOrders) : []);
    } else {
      setCart([]);
      setWishlist([]);
      setOrders([]);
    }
  }, [user?.email]); // Only re-run if the specific user email changes (or logout)

  const login = (userData) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };

  const addToCart = (product) => {
    if (!user) {
      toast.error("Please login to add to cart");
      return;
    }
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    toast.success("Added to cart");
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const addToWishlist = (product) => {
    if (!user) {
      toast.error("Please login to add to wishlist");
      return;
    }
    setWishlist((prev) => {
      if (prev.find((item) => item.id === product.id)) return prev;
      return [...prev, product];
    });
    toast.success("Added to wishlist");
  };

  const removeFromWishlist = (id) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  const placeOrder = (orderData) => {
    const newOrder = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      ...orderData,
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
  };

  return (
    <ShopContext.Provider
      value={{ cart, wishlist, user, orders, login, logout, addToCart, removeFromCart, addToWishlist, removeFromWishlist, placeOrder }}
    >
      {children}
    </ShopContext.Provider>
  );
};