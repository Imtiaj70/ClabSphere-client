import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";
import Container from "../../Pages/Shared/Container";
import useClubs from "../../hooks/useClubs";
import { ArrowRight } from "lucide-react";

const FeaturedClubs = () => {
  const { clubs = [], isLoading, isError } = useClubs();
  const featuredClubs = clubs.slice(0, 6);

  return (
    <section className="py-24 bg-gray-50">
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium mb-4">
            Featured Communities
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Popular Clubs to Join
          </h2>

          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Discover vibrant communities that match your interests and start
            connecting with amazing people today.
          </p>
        </motion.div>

        {/* Content */}
        {isLoading ? (
          <p className="text-center py-20">Loading clubs...</p>
        ) : isError ? (
          <p className="text-center py-20 text-red-500">
            Failed to load clubs
          </p>
        ) : featuredClubs.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredClubs.map((club, index) => (
              <motion.div
                key={club._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl overflow-hidden"
              >
                <img
                  src={club.bannerImage}
                  alt={club.clubName}
                  className="h-48 w-full object-cover"
                />

                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {club.clubName}
                  </h3>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {club.description}
                  </p>

                  <div className="flex gap-2 mb-5 text-sm">
                    <span className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded">
                      {club.category}
                    </span>
                    <span className="px-2 py-1 bg-gray-200 text-gray-700 rounded">
                      {club.location}
                    </span>
                  </div>

                  <Link
                    to={`/clubs/${club._id}`}
                    className="inline-block w-full text-center px-4 py-2 border border-indigo-600 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition"
                  >
                    View Club
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="text-center py-12 text-gray-500">
            No clubs available yet
          </p>
        )}

        {/* View all */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            to="/clubs"
            className="inline-flex items-center gap-2 px-6 py-3 border rounded-xl text-gray-800 hover:bg-gray-100"
          >
            View All Clubs
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </Container>
    </section>
  );
};

export default FeaturedClubs;
