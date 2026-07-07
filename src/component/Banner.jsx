import { Link } from "react-router-dom";
import banner1 from "../assets/images/banner-01.jpg";
import banner2 from "../assets/images/banner-02.jpg";
import banner3 from "../assets/images/banner-03.jpg";

const banners = [
  {
    id: 1,
    img: banner1,
    title: "Women",
    subtitle: "Spring 2018",
  },
  {
    id: 2,
    img: banner2,
    title: "Men",
    subtitle: "Spring 2018",
  },
  {
    id: 3,
    img: banner3,
    title: "Accessories",
    subtitle: "New Trend",
  },
];

function Banner() {
  return (
    <section className="w-full bg-[#f2f2f2] py-10 sm:py-14 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {banners.map((item) => (
            <div
              key={item.id}
              className="relative border border-gray-300 bg-white overflow-hidden group h-[220px] sm:h-[240px] md:h-[260px] lg:h-[280px]"
            >
              <img
                src={item.img}
                className="absolute right-0 bottom-0 h-full object-contain transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute left-6 top-6">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-800">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm sm:text-base text-gray-500">
                  {item.subtitle}
                </p>
                <div className="mt-6 opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  <Link to="/product" className="text-sm font-bold text-gray-800 border-b-2 border-gray-800 hover:text-indigo-600 hover:border-indigo-600 uppercase tracking-wider">
                    Shop Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Banner;
