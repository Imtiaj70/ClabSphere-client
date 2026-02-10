import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { motion } from "framer-motion";
import { Link } from "react-router";
import { ArrowRight, Users, Calendar } from "lucide-react";

const slides = [
  {
    title: "Discover Amazing Local Clubs",
    subtitle:
      "Explore, join, and participate in communities that match your passions. Connect with like-minded people effortlessly.",
    img: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80",
  },
  {
    title: "Start & Grow Your Own Club",
    subtitle:
      "Create events, bring people together, and build your own thriving community around what you love.",
    img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
  },
];

const Hero = () => {
  return (
    <section className="relative w-full py-24 bg-gray-100 overflow-hidden">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        className="h-full"
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={idx}>
            <div className="relative flex flex-col-reverse lg:flex-row items-center justify-center max-w-7xl mx-auto px-6 lg:px-12 gap-8">
              
              {/* Text Content */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center lg:text-left lg:flex-1"
              >
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-snug">
                  {slide.title}
                </h1>
                <p className="mt-4 text-lg sm:text-xl text-gray-700 max-w-md mx-auto lg:mx-0">
                  {slide.subtitle}
                </p>

                <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Link to="/clubs">
                    <button className="bg-[#0b99ce] hover:bg-[#0880b0] text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition">
                      Explore Clubs <ArrowRight size={18} />
                    </button>
                  </Link>

                  <Link to="/events">
                    <button className="border border-gray-300 text-gray-900 px-6 py-3 rounded-xl hover:bg-gray-200 transition">
                      Browse Events
                    </button>
                  </Link>
                </div>

                {/* Stats */}
                <div className="mt-10 flex flex-col sm:flex-row gap-8 justify-center lg:justify-start">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[#0b99ce]/10 flex items-center justify-center">
                      <Users className="text-[#0b99ce]" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">500+</p>
                      <p className="text-gray-600 text-sm">Active Clubs</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-pink-400/10 flex items-center justify-center">
                      <Calendar className="text-pink-400" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">1,200+</p>
                      <p className="text-gray-600 text-sm">Monthly Events</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Image */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="lg:flex-1 flex justify-center"
              >
                <div className="relative w-80 h-80 sm:w-96 sm:h-96 lg:w-[28rem] lg:h-[28rem] rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src={slide.img}
                    alt="Hero"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Hero;
