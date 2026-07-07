import { FaArrowRight } from "react-icons/fa";
import PageHeader from "../component/PageHeader";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";

import img1 from "../assets/images/blog-01.jpg";
import img2 from "../assets/images/blog-02.jpg";
import img3 from "../assets/images/blog-03.jpg";

const posts = [
  {
    id: 1,
    image: img1,
    author: "Nancy Ward",
    date: "July 22, 2017",
    title: "8 Inspiring Ways to Wear Dresses in the Winter",
    excerpt:
      "Duis ut velit gravida nibh bibendum commodo. Suspendisse pellentesque mattis augue id euismod.",
  },
  {
    id: 2,
    image: img2,
    author: "Nancy Ward",
    date: "July 18, 2017",
    title: "The Great Big List of Men’s Gifts for the Holidays",
    excerpt:
      "Nullam scelerisque, lacus sed consequat laoreet, dui enim iaculis leo, eu viverra ex nulla in tellus.",
  },
  {
    id: 3,
    image: img3,
    author: "Nancy Ward",
    date: "July 2, 2017",
    title: "5 Winter-to-Spring Fashion Trends to Try Now",
    excerpt:
      "Proin nec vehicula lorem, a efficitur ex. Nam vehicula nulla vel erat tincidunt.",
  },
];

export default function Blog() {
  return (
    <>
      <PageHeader title="Blog" />
      <section className="bg-[#f2f2f2] py-14 sm:py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Swiper
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            modules={[Autoplay]}
            className="pb-10"
          >
            {posts.map((post) => (
              <SwiperSlide key={post.id}>
                <div
                  className="group bg-white overflow-hidden transition-shadow duration-300 hover:shadow-xl h-full"
                >
                  <div className="relative overflow-hidden h-60 sm:h-64 md:h-64 lg:h-64">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  <div className="p-6">
                    <p className="text-xs text-gray-500 mb-2">
                      By{" "}
                      <span className="text-gray-900 font-medium">
                        {post.author}
                      </span>{" "}
                      on {post.date}
                    </p>

                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors cursor-pointer">
                      {post.title}
                    </h3>

                    <p className="text-gray-600 text-sm leading-relaxed mb-5">
                      {post.excerpt}
                    </p>

                    <a
                      href="#"
                      className="inline-flex items-center text-sm font-semibold text-gray-900 uppercase tracking-wide hover:text-blue-600 transition-colors group/link"
                    >
                      Continue Reading
                      <FaArrowRight className="ml-2 transition-transform group-hover/link:translate-x-1" />
                    </a>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </>
  );
}