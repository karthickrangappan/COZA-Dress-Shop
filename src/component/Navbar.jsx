import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaUser, FaShoppingCart, FaHeart, FaBars, FaTimes } from "react-icons/fa";
import { useShop } from "../context/ShopContext";

export default function Navbar() {
  const { cart, wishlist, user, logout } = useShop();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${isScrolled ? "bg-[#1f1f1f] text-white shadow-md" : "bg-transparent shadow-none"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          <Link to="/">
            COZA <span className="font-light">STORE</span>
          </Link>

          <nav className="hidden md:flex space-x-8 font-medium">
            <Link to="/product" className="hover:text-blue-600 transition">Shop</Link>
            <Link to="/features" className="hover:text-blue-600 transition">Features</Link>
            <Link to="/blog" className="hover:text-blue-600 transition">Blog</Link>
            <Link to="/about" className="hover:text-blue-600 transition">About</Link>
            <Link to="/contact" className="hover:text-blue-600 transition">Contact</Link>
          </nav>

          <div className="flex items-center space-x-5 text-xl z-50">
            {user ? (
              <div className="relative group">
                <div className="flex items-center cursor-pointer hover:text-blue-600 transition">
                  <FaUser className="mr-2" />
                  <span className="text-base font-medium hidden lg:inline">{user.name}</span>
                </div>
                <div className="absolute right-0 top-full pt-2 w-48 bg-white text-black shadow-lg rounded-md hidden group-hover:block border">
                  <div className="py-2">
                    <Link to="/profile" className="block px-4 py-2 hover:bg-gray-100 text-sm">My Profile</Link>
                    <Link to="/orders" className="block px-4 py-2 hover:bg-gray-100 text-sm">My Orders</Link>
                    <button onClick={logout} className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm text-red-600">Logout</button>
                  </div>
                </div>
              </div>
            ) : (
              <Link to="/login" className="cursor-pointer hover:text-blue-600 transition">
                <FaUser />
              </Link>
            )}

            <Link to="/cart" className="relative cursor-pointer hover:text-blue-600 transition">
              <FaShoppingCart />
              <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cart.length}
              </span>
            </Link>

            <Link to="/wishlist" className="relative cursor-pointer hover:text-red-500 transition">
              <FaHeart />
              <span className="absolute -top-2 -right-2 bg-gray-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {wishlist.length}
              </span>
            </Link>

            <button
              className="md:hidden focus:outline-none ml-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </div>

      <div className={`md:hidden absolute top-0 left-0 w-full h-screen bg-white text-black flex flex-col items-center justify-center space-y-8 text-2xl font-medium transition-transform duration-300 ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-blue-600">Home</Link>
        <Link to="/product" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-blue-600">Shop</Link>
        <Link to="/features" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-blue-600">Features</Link>
        <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-blue-600">About</Link>
        <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-blue-600">Contact</Link>
      </div>
    </header>
  );
}
