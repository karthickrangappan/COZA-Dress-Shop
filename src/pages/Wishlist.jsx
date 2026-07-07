import { Link, useNavigate } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { FaTrash, FaShoppingCart } from "react-icons/fa";
import { useEffect } from "react";
import PageHeader from "../component/PageHeader";

export default function Wishlist() {
  const { wishlist, removeFromWishlist, addToCart, user } = useShop();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  return (
    <>
      <PageHeader title="My Wishlist" />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {wishlist.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-10 bg-gray-50 rounded-md">
            <p className="text-lg text-gray-500 mb-4">Your wishlist is empty.</p>
            <Link
              to="/product"
              className="text-indigo-600 hover:text-indigo-800 font-medium hover:underline text-lg"
            >
              Shop Product
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {wishlist.map((item) => (
              <div key={item.id} className="border p-4 rounded shadow-sm bg-white">
                <img src={item.img} alt={item.name} className="w-full h-64 object-cover mb-4 rounded" />
                <h3 className="font-semibold text-lg">{item.name}</h3>
                <p className="text-gray-600 mb-4">{item.price}</p>
                <div className="flex justify-between items-center">
                  <button onClick={() => addToCart(item)} className="text-indigo-600 hover:text-indigo-800 flex items-center gap-2 font-medium">
                    <FaShoppingCart /> Add
                  </button>
                  <button onClick={() => removeFromWishlist(item.id)} className="text-red-500 hover:text-red-700">
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}