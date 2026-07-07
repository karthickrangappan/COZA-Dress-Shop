import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { products } from "./Product";
import { useShop } from "../context/ShopContext";

export default function QuickView() {
  const { addToCart } = useShop();
  const { id } = useParams();
  const pid = parseInt(id, 10);
  const product = products.find((p) => p.id === pid);

  const [size, setSize] = useState("S");
  const [color, setColor] = useState(product ? product.color : "White");
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <section className="max-w-7xl mx-auto px-4 py-20">
        <p className="text-lg">Product not found.</p>
        <Link to="/product" className="text-blue-600 underline mt-4 block">
          Back to products
        </Link>
      </section>
    );
  }

  return (
    <section className="w-full bg-[#f9fafb] py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="w-full md:w-1/2 bg-white p-4 shadow">
            <img src={product.img} alt={product.name} className="w-full h-auto object-cover" />
          </div>

          <div className="w-full md:w-1/2">
            <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
            <p className="text-xl font-medium text-gray-700 mb-4">{product.price}</p>
            <p className="text-sm text-gray-600 mb-4">Category: {product.category}</p>
            <p className="text-gray-700 mb-6">This is a placeholder description for the product. Replace with real product details as needed.</p>

            <div className="mb-4">
              <span className="font-bold text-gray-700 mr-2">Size:</span>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value)}
                className="border p-2 rounded"
              >
                <option>S</option>
                <option>M</option>
                <option>L</option>
                <option>XL</option>
              </select>
            </div>

            <div className="mb-4">
              <span className="font-bold text-gray-700 mr-2">Color:</span>
              <select
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="border p-2 rounded"
              >
                <option value={product.color}>{product.color}</option>
                <option value="Black">Black</option>
                <option value="Blue">Blue</option>
                <option value="Red">Red</option>
              </select>
            </div>

            <div className="mb-6 flex items-center">
              <span className="font-bold text-gray-700 mr-2">Quantity:</span>
              <div className="flex items-center border rounded">
                <button
                  className="px-3 py-1 border-r hover:bg-gray-100"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  -
                </button>
                <span className="px-4 py-1">{quantity}</span>
                <button
                  className="px-3 py-1 border-l hover:bg-gray-100"
                  onClick={() => setQuantity((q) => q + 1)}
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex gap-3">
              <button onClick={() => addToCart({ ...product, size, color, quantity })} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded">Add to cart</button>
              <Link to="/product" className="px-4 py-2 border rounded">Back</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
