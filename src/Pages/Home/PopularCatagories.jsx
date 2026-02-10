import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";
import Container from "../Shared/Container";
import {
  Camera,
  BookOpen,
  MapPin,
  Cpu,
  Music,
  Heart,
  Users,
  Globe,
} from "lucide-react";

const categories = [
  {
    name: "Photography",
    icon: Camera,
    color: "from-purple-500 to-indigo-500",
  },
  {
    name: "Book Clubs",
    icon: BookOpen,
    color: "from-yellow-500 to-orange-500",
  },
  {
    name: "Hiking & Adventure",
    icon: MapPin,
    color: "from-emerald-500 to-teal-500",
  },
  {
    name: "Tech & Coding",
    icon: Cpu,
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "Music & Arts",
    icon: Music,
    color: "from-pink-500 to-rose-500",
  },
  {
    name: "Health & Fitness",
    icon: Heart,
    color: "from-lime-500 to-emerald-500",
  },
  {
    name: "Social & Networking",
    icon: Users,
    color: "from-indigo-500 to-violet-500",
  },
  {
    name: "Travel & Culture",
    icon: Globe,
    color: "from-cyan-500 to-blue-500",
  },
];

const PopularCatagories = () => {
  return (
    <section className="py-24 bg-white">
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-pink-100 text-pink-700 rounded-full text-sm font-medium mb-4">
            Explore by Interest
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Popular Categories
          </h2>

          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Find clubs that perfectly match your hobbies and passions.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <Link to={`/clubs?category=${category.name}`}>
                <motion.div
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="relative group cursor-pointer"
                >
                  {/* Gradient hover background */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${category.color} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  />

                  <div className="relative bg-gray-50 group-hover:bg-white/90 rounded-2xl p-6 text-center border border-gray-100 transition-all duration-300">
                    <div
                      className={`w-14 h-14 mx-auto rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 shadow-lg`}
                    >
                      <category.icon className="w-7 h-7 text-white" />
                    </div>

                    <h3 className="font-semibold text-gray-900">
                      {category.name}
                    </h3>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default PopularCatagories;
