import { useState } from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaShoppingCart, FaFilter, FaSearch, FaTimes } from "react-icons/fa";
import { useShop } from "../context/ShopContext";
import PageHeader from "../component/PageHeader";


import p1 from "../assets/images/product-01.jpg";
import p2 from "../assets/images/product-02.jpg";
import p3 from "../assets/images/product-03.jpg";
import p4 from "../assets/images/product-04.jpg";
import p5 from "../assets/images/product-05.jpg";
import p6 from "../assets/images/product-06.jpg";
import p7 from "../assets/images/product-07.jpg";
import p8 from "../assets/images/product-08.jpg";
import p9 from "../assets/images/product-09.jpg";
import p10 from "../assets/images/product-10.jpg";
import p11 from "../assets/images/product-11.jpg";
import p12 from "../assets/images/product-12.jpg";
import p13 from "../assets/images/product-13.jpg";
import p14 from "../assets/images/product-14.jpg";
import p15 from "../assets/images/product-15.jpg";
import p16 from "../assets/images/product-16.jpg";
import p17 from "../assets/images/product-min-01.jpg";
import p18 from "../assets/images/product-min-02.jpg";
import p19 from "../assets/images/product-min-03.jpg";

const products = [
  { id: 1, img: p1, name: "White Cotton T-Shirt", price: "₹16.64", category: "Women", color: "White", tags: ["Fashion", "Casual"] },
  { id: 2, img: p2, name: "Elegant Blouse Shirt", price: "₹35.31", category: "Women", color: "White", tags: ["Fashion", "Elegant"] },
  { id: 3, img: p3, name: "Slim Fit Check Shirt", price: "₹25.50", category: "Men", color: "Red", tags: ["Formal", "Check"] },
  { id: 4, img: p4, name: "Classic Wool Trench Coat", price: "₹75.00", category: "Women", color: "Beige", tags: ["Winter", "Coat"] },
  { id: 5, img: p5, name: "Casual Knit Sweater", price: "₹34.75", category: "Women", color: "Grey", tags: ["Winter", "Casual"] },
  { id: 6, img: p6, name: "Minimalist Wrist Watch", price: "₹58.90", category: "Watches", color: "Silver", tags: ["Accessories", "Minimalist"] },
  { id: 7, img: p7, name: "Striped Casual Shirt", price: "₹29.99", category: "Women", color: "Blue", tags: ["Casual", "Striped"] },
  { id: 8, img: p8, name: "Light Summer Blouse", price: "₹22.40", category: "Women", color: "White", tags: ["Summer", "Casual"] },
  { id: 9, img: p9, name: "Leather Running Shoes", price: "₹85.00", category: "Shoes", color: "Black", tags: ["Sport", "Leather"] },
  { id: 10, img: p10, name: "Relaxed Fit Hoodie", price: "₹41.20", category: "Women", color: "Green", tags: ["Casual", "Comfort"] },
  { id: 11, img: p11, name: "Modern Formal Shirt", price: "₹27.80", category: "Men", color: "Blue", tags: ["Formal", "Modern"] },
  { id: 12, img: p12, name: "Classic Leather Handbag", price: "₹64.50", category: "Bag", color: "Brown", tags: ["Accessories", "Leather"] },
  { id: 13, img: p13, name: "Sport Casual Sneakers", price: "₹72.30", category: "Women", color: "White", tags: ["Sport", "Casual"] },
  { id: 14, img: p14, name: "Long Winter Coat", price: "₹120.00", category: "Women", color: "Black", tags: ["Winter", "Coat"] },
  { id: 15, img: p15, name: "Comfort Walking Watches", price: "₹68.75", category: "Watches", color: "Gold", tags: ["Accessories", "Comfort"] },
  { id: 16, img: p16, name: "Classic Canvas Sneakers", price: "₹54.60", category: "Women", color: "Blue", tags: ["Casual", "Sneakers"] },

  {
    id: 17,
    img: p17,
    name: "Lightweight Navy Jacket",
    price: "₹58.79",
    category: "Men",
    color: "Navy Blue",
    tags: ["Jacket", "Casual", "Lightweight"]
  },
  {
    id: 18,
    img: p18,
    name: "Modern Windbreaker Jacket",
    price: "₹62.40",
    category: "Men",
    color: "Navy Blue",
    tags: ["Windbreaker", "Sport", "Outerwear"]
  },
  {
    id: 19,
    img: p19,
    name: "Classic Snap Button Jacket",
    price: "₹54.20",
    category: "Men",
    color: "Navy Blue",
    tags: ["Jacket", "Classic", "Minimal"]
  },
];
export { products };

function Product() {
  const { addToCart, addToWishlist } = useShop();
  const [filter, setFilter] = useState("All Products");
  const [showFilter, setShowFilter] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("default");
  const [priceRange, setPriceRange] = useState("All");
  const [selectedColor, setSelectedColor] = useState("All");
  const [selectedTag, setSelectedTag] = useState("All");

  const handlePriceFilter = (price) => {
    const p = parseFloat(price.replace("₹", ""));
    if (priceRange === "All") return true;
    if (priceRange === "₹0.00 - ₹50.00") return p >= 0 && p <= 50;
    if (priceRange === "₹50.00 - ₹100.00") return p > 50 && p <= 100;
    if (priceRange === "₹100.00 - ₹150.00") return p > 100 && p <= 150;
    if (priceRange === "₹150.00 - ₹200.00") return p > 150 && p <= 200;
    if (priceRange === "₹200.00+") return p > 200;
    return true;
  };

  const filteredProducts = products
    .filter((item) => {
      if (filter !== "All Products" && item.category !== filter) return false;

      if (searchQuery && !item.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;

      if (!handlePriceFilter(item.price)) return false;

      if (selectedColor !== "All" && item.color !== selectedColor) return false;

      if (selectedTag !== "All" && !item.tags.includes(selectedTag)) return false;

      return true;
    })
    .sort((a, b) => {
      const priceA = parseFloat(a.price.replace("₹", ""));
      const priceB = parseFloat(b.price.replace("₹", ""));

      if (sortOption === "Price: Low to High") return priceA - priceB;
      if (sortOption === "Price: High to Low") return priceB - priceA;
      return 0;
    });

  return (
    <>
    <PageHeader title="Product" bgImage="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80" />
    <section className="w-full bg-[#f2f2f2] py-10 sm:py-14 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8">
          PRODUCT OVERVIEW
        </h2>

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4 gap-6">
          <div className="flex flex-wrap gap-4 sm:gap-6 text-sm sm:text-base font-medium text-gray-500">
            {["All Products", "Women", "Men", "Bag", "Shoes", "Watches"].map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`${filter === category
                  ? "border-b-2 border-black text-black pb-1"
                  : "hover:text-black transition"
                  }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setShowFilter(!showFilter)}
              className={`flex items-center gap-2 border px-4 py-2 rounded-md transition ${showFilter ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-gray-600 hover:bg-gray-100 border-gray-300'}`}
            >
              {showFilter ? <FaTimes /> : <FaFilter />}
              Filter
            </button>
            <div className="relative group">
              <button
                onClick={() => setShowSearch(!showSearch)}
                className="flex items-center gap-2 border border-gray-300 bg-white px-4 py-2 rounded-md text-gray-600 hover:bg-gray-100 transition"
              >
                <FaSearch />
                Search
              </button>
              <div className={`absolute right-0 top-full mt-2 bg-white shadow-lg p-3 rounded-md z-20 w-64 border border-gray-100 ${showSearch ? "block" : "hidden"}`}>
                <input
                  type="text"
                  placeholder="Search products..."
                  className="border w-full px-3 py-2 rounded text-sm focus:outline-none focus:border-indigo-600"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>

        <div className={`transition-all duration-500 ease-in-out overflow-hidden ${showFilter ? 'max-h-[1000px] opacity-100 mb-10' : 'max-h-0 opacity-0'}`}>
          <div className="bg-gray-100 p-8 rounded-md grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-gray-900 mb-4">Sort By</h3>
              <ul className="space-y-3 text-gray-500 text-sm">
                {["Default", "Popularity", "Average rating", "Newness", "Price: Low to High", "Price: High to Low"].map(option => (
                  <li
                    key={option}
                    onClick={() => setSortOption(option)}
                    className={`cursor-pointer hover:text-indigo-600 ${sortOption === option ? 'text-indigo-600 underline' : ''}`}
                  >
                    {option}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 mb-4">Price</h3>
              <ul className="space-y-3 text-gray-500 text-sm">
                {["All", "₹0.00 - ₹50.00", "₹50.00 - ₹100.00", "₹100.00 - ₹150.00", "₹150.00 - ₹200.00", "₹200.00+"].map(range => (
                  <li
                    key={range}
                    onClick={() => setPriceRange(range)}
                    className={`cursor-pointer hover:text-indigo-600 ${priceRange === range ? 'text-indigo-600 underline' : ''}`}
                  >
                    {range}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 mb-4">Color</h3>
              <ul className="space-y-3 text-gray-500 text-sm">
                {[
                  { name: "Black", color: "bg-black" },
                  { name: "Blue", color: "bg-blue-600" },
                  { name: "Grey", color: "bg-gray-400" },
                  { name: "Green", color: "bg-green-500" },
                  { name: "Red", color: "bg-red-500" },
                  { name: "White", color: "bg-white border border-gray-300" }
                ].map(c => (
                  <li
                    key={c.name}
                    onClick={() => setSelectedColor(selectedColor === c.name ? "All" : c.name)}
                    className={`flex items-center gap-2 cursor-pointer hover:text-indigo-600 ${selectedColor === c.name ? 'text-indigo-600 font-medium' : ''}`}
                  >
                    <span className={`w-3 h-3 rounded-full ${c.color}`}></span>
                    {c.name}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {["Fashion", "Lifestyle", "Denim", "Streetstyle", "Crafts"].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(selectedTag === tag ? "All" : tag)}
                    className={`border px-3 py-1 rounded-full text-sm transition hover:border-indigo-600 hover:text-indigo-600
                                    ${selectedTag === tag ? 'border-indigo-600 text-indigo-600' : 'border-gray-300 text-gray-600'}
                                `}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4">
          {filteredProducts.map((item) => (
            <div key={item.id} className="group">
              <div className="relative overflow-hidden bg-white">
                <img
                  src={item.img}
                  className="w-full h-[280px] sm:h-[300px] md:h-[320px] lg:h-[340px] object-cover transition-transform duration-500 group-hover:scale-110"
                />

                <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition">
                  <button onClick={() => addToWishlist(item)} className="bg-white p-2 rounded-full shadow hover:bg-gray-100 text-gray-600 hover:text-red-500">
                    <FaHeart />
                  </button>
                </div>

                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition">
                  <button onClick={() => addToCart(item)} className="bg-white p-2 rounded-full shadow hover:bg-gray-100 text-gray-600 hover:text-blue-500">
                    <FaShoppingCart />
                  </button>
                </div>

                <div className="absolute bottom-5 w-full flex justify-center opacity-0 group-hover:opacity-100 transition">
                  <Link
                    to={`/product/${item.id}`}
                    className="bg-white px-6 py-2 rounded-full shadow font-medium hover:bg-gray-100"
                  >
                    Quick View
                  </Link>
                </div>
              </div>

              <div className="mt-3">
                <h3 className="text-sm sm:text-base text-gray-700">
                  {item.name}
                </h3>
                <p className="text-sm sm:text-base font-medium mt-1">
                  {item.price}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
    </>

  );
}

export default Product;
