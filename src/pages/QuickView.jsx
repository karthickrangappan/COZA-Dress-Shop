import { useState } from "react";
import {
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
  FaHeart,
  FaFacebookF,
  FaTwitter,
  FaGooglePlusG,
} from "react-icons/fa";

function QuickView({ product, onClose }) {
  const images = product?.gallery || [product?.img];
  const [index, setIndex] = useState(0);
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const prev = () => setIndex((index - 1 + images.length) % images.length);
  const next = () => setIndex((index + 1) % images.length);

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-6xl rounded-md relative overflow-y-auto max-h-[95vh]">

        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-600 hover:text-black text-xl"
        >
          <FaTimes />
        </button>

        <div className="grid lg:grid-cols-2 gap-6 p-6 sm:p-8">

          <div className="flex gap-4">

            <div className="hidden sm:flex flex-col gap-3">
              {images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  onClick={() => setIndex(i)}
                  className={`w-20 h-24 object-cover border cursor-pointer ${
                    index === i ? "border-black" : "border-gray-200"
                  }`}
                />
              ))}
            </div>

            <div className="relative flex-1 bg-gray-100 flex items-center justify-center">
              <img
                src={images[index]}
                className="max-h-[420px] object-contain"
              />

              <button
                onClick={prev}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white p-2 shadow"
              >
                <FaChevronLeft />
              </button>

              <button
                onClick={next}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white p-2 shadow"
              >
                <FaChevronRight />
              </button>
            </div>
          </div>

          <div className="flex flex-col">

            <h2 className="text-2xl sm:text-3xl font-semibold">
              {product.name}
            </h2>

            <p className="text-xl font-medium mt-2">{product.price}</p>

            <p className="text-gray-500 mt-4 text-sm sm:text-base">
              {product.description ||
                "Nulla eget sem vitae eros pharetra viverra. Nam vitae luctus ligula. Mauris consequat ornare feugiat."}
            </p>

            <div className="mt-6 space-y-4">

              <div className="flex items-center gap-4">
                <span className="w-16 text-gray-600">Size</span>
                <select className="border px-4 py-2 w-full">
                  <option>Choose an option</option>
                  <option>S</option>
                  <option>M</option>
                  <option>L</option>
                </select>
              </div>

              <div className="flex items-center gap-4">
                <span className="w-16 text-gray-600">Color</span>
                <select className="border px-4 py-2 w-full">
                  <option>Choose an option</option>
                  <option>Black</option>
                  <option>Blue</option>
                </select>
              </div>

              <div className="flex items-center gap-4 mt-4">
                <div className="flex items-center border">
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="px-4 py-2"
                  >
                    −
                  </button>
                  <span className="px-4">{qty}</span>
                  <button
                    onClick={() => setQty(qty + 1)}
                    className="px-4 py-2"
                  >
                    +
                  </button>
                </div>

                <button className="bg-indigo-500 hover:bg-indigo-600 text-white px-8 py-3 rounded-full font-medium">
                  ADD TO CART
                </button>
              </div>

              <div className="flex items-center gap-4 mt-6 text-gray-600">
                <FaHeart className="cursor-pointer" />
                <FaFacebookF className="cursor-pointer" />
                <FaTwitter className="cursor-pointer" />
                <FaGooglePlusG className="cursor-pointer" />
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default QuickView;
