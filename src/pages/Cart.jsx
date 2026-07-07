import { Link, useNavigate } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { FaTrash } from "react-icons/fa";
import { useEffect } from "react";
import PageHeader from "../component/PageHeader";

export default function Cart() {
  const { cart, removeFromCart, user } = useShop();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  const total = cart.reduce((acc, item) => {
    const price = parseFloat(item.price.replace("₹", ""));
    return acc + price * item.qty;
  }, 0);

  return (
    <>
      <PageHeader title="Shopping Cart" />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-10 bg-gray-50 rounded-md">
            <p className="text-lg text-gray-500 mb-4">Your cart is empty.</p>
            <Link
              to="/product"
              className="text-indigo-600 hover:text-indigo-800 font-medium hover:underline text-lg"
            >
              Shop Product
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-10">
            <div className="flex-1">
              <div className="border border-gray-200 rounded-md overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-gray-100 border-b border-gray-200">
                    <tr>
                      <th className="py-4 px-4 sm:px-6 font-medium text-gray-600">Product</th>
                      <th className="py-4 px-4 sm:px-6 font-medium text-gray-600">Price</th>
                      <th className="py-4 px-4 sm:px-6 font-medium text-gray-600">Quantity</th>
                      <th className="py-4 px-4 sm:px-6 font-medium text-gray-600">Total</th>
                      <th className="py-4 px-4 sm:px-6 font-medium text-gray-600"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {cart.map((item) => {
                      const price = parseFloat(item.price.replace("₹", ""));
                      return (
                        <tr key={item.id} className="hover:bg-gray-50">
                          <td className="py-4 px-4 sm:px-6">
                            <div className="flex items-center gap-4">
                              <img src={item.img} alt={item.name} className="w-16 h-20 object-cover rounded" />
                              <span className="font-medium text-gray-800">{item.name}</span>
                            </div>
                          </td>
                          <td className="py-4 px-4 sm:px-6 text-gray-600">{item.price}</td>
                          <td className="py-4 px-4 sm:px-6 text-gray-600">{item.qty}</td>
                          <td className="py-4 px-4 sm:px-6 text-gray-800 font-medium">
                            ₹{(price * item.qty).toFixed(2)}
                          </td>
                          <td className="py-4 px-4 sm:px-6 text-right">
                            <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700 transition">
                              <FaTrash />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="w-full lg:w-1/3">
              <div className="border border-gray-200 rounded-md p-6 bg-gray-50">
                <h3 className="text-xl font-bold mb-6 border-b pb-4">Cart Totals</h3>
                <div className="flex justify-between mb-4 text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between mb-4 text-gray-600">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between mb-6 text-lg font-bold text-gray-800 border-t pt-4">
                  <span>Total</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
                <button onClick={() => navigate("/checkout")} className="w-full bg-black text-white py-3 rounded-full font-medium hover:bg-gray-800 transition uppercase tracking-wider">
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
}