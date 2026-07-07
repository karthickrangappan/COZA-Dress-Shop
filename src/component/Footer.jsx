import {
  FaFacebookF,
  FaInstagram,
  FaPinterestP,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-[#1f1f1f] text-gray-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4">

          <div>
            <h3 className="text-white font-semibold mb-6 tracking-wide">
              CATEGORIES
            </h3>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-indigo-400 transition">Women</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition">Men</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition">Shoes</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition">Watches</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 tracking-wide">
              HELP
            </h3>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-indigo-400 transition">Track Order</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition">Returns</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition">Shipping</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition">FAQs</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 tracking-wide">
              GET IN TOUCH
            </h3>

            <p className="text-sm leading-relaxed mb-6">
              Any questions? Let us know in store at 8th floor, 379 Hudson St,
              New York, NY 10018 or call us on (+1) 96 716 6879
            </p>

            <div className="flex gap-4 text-lg">
              <a href="#" className="hover:text-indigo-400 transition">
                <FaFacebookF />
              </a>
              <a href="#" className="hover:text-indigo-400 transition">
                <FaInstagram />
              </a>
              <a href="#" className="hover:text-indigo-400 transition">
                <FaPinterestP />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 tracking-wide">
              NEWSLETTER
            </h3>

            <input
              type="email"
              placeholder="email@example.com"
              className="w-full bg-transparent border-b border-gray-600 py-2 mb-6 focus:outline-none"
            />

            <button className="bg-indigo-500 hover:bg-indigo-600 text-white px-8 py-3 rounded-full font-medium transition">
              SUBSCRIBE
            </button>
          </div>

        </div>

        <div className="text-center text-sm mt-12 border-t border-gray-700 pt-6">
          Copyright ©2026 All rights reserved | Made with ♥ by
          <span className="text-indigo-400 mx-1">Colorlib</span>
          & distributed by
          <span className="text-indigo-400 ml-1">ThemeWagon</span>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
