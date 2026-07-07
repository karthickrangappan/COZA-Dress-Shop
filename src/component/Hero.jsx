import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "swiper/css";
import "swiper/css/navigation";

import slide1 from "../assets/images/slide-01.jpg";
import slide2 from "../assets/images/slide-02.jpg";
import slide3 from "../assets/images/slide-03.jpg";

const slides = [
  {
    id: 1,
    img: slide1,
    subtitle: "Men Collection 2018",
    title: "NEW ARRIVALS",
  },
  {
    id: 2,
    img: slide2,
    subtitle: "Women Collection 2018",
    title: "NEW SEASON",
  },
  {
    id: 3,
    img: slide3,
    subtitle: "Men New-Season",
    title: "JACKETS & COATS",
  },
];

export default function Hero() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section className="w-full">
      <Swiper
        modules={[Navigation, Autoplay]}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop
        onBeforeInit={(swiper) => {
          swiper.params.navigation.prevEl = prevRef.current;
          swiper.params.navigation.nextEl = nextRef.current;
        }}
        navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
        className="h-[420px] sm:h-[500px] md:h-[600px] lg:h-[700px] xl:h-[780px]"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative w-full h-full">
              <img src={slide.img} className="absolute top-0 left-0 w-full h-full object-cover" />
              <div className="absolute left-6 sm:left-10 md:left-20 top-1/2 -translate-y-1/2">
                <p className="text-gray-600 text-sm sm:text-base md:text-lg">{slide.subtitle}</p>
                <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-gray-800 mt-2">
                  {slide.title}
                </h2>
                <button className="mt-6 bg-indigo-500 hover:bg-indigo-600 text-white px-6 sm:px-8 py-3 rounded-full font-medium">
                  SHOP NOW
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}

        <div ref={prevRef} className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 cursor-pointer text-gray-500 hover:text-indigo-500 text-xl sm:text-2xl">
          <FaChevronLeft />
        </div>

        <div ref={nextRef} className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 cursor-pointer text-gray-500 hover:text-indigo-500 text-xl sm:text-2xl">
          <FaChevronRight />
        </div>
      </Swiper>
    </section>
  );
}
