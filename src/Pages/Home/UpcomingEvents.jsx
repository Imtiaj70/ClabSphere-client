// components/Events/UpcomingEvents.js
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";
import { format } from "date-fns";
import useEvents from "../../hooks/useEvents";
import { ArrowRight } from "lucide-react";

const UpcomingEvents = () => {
  const { events = [], isLoading, isError } = useEvents({ upcomingOnly: true });

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-4">
            Don’t Miss Out
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Upcoming Events
          </h2>

          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Join exciting workshops, meetups, and activities organized by clubs.
          </p>
        </motion.div>

        {/* States */}
        {isLoading ? (
          <p className="text-center py-20 text-gray-500">Loading events...</p>
        ) : isError ? (
          <p className="text-center py-20 text-red-500">Failed to load events</p>
        ) : events.length === 0 ? (
          <p className="text-center py-12 text-gray-500">
            No upcoming events. Check back soon!
          </p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.slice(0, 6).map((event, index) => {
              const date = new Date(event.eventDate);

              return (
                <motion.div
                  key={event._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden"
                >
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{event.title}</h3>

                    <p className="text-sm text-gray-600 mb-1">
                      <span className="font-medium">Date:</span> {format(date, "dd MMM yyyy")}
                    </p>

                    <p className="text-sm text-gray-600 mb-1">
                      <span className="font-medium">Time:</span> {format(date, "hh:mm a")}
                    </p>

                    <p className="text-sm text-gray-600 mb-3">
                      <span className="font-medium">Location:</span> {event.location}
                    </p>

                    <p className="text-gray-600 text-sm line-clamp-3">{event.description}</p>

                    <Link
                      to={`/events/${event._id}`}
                      className="mt-5 inline-block w-full text-center px-4 py-2 border border-amber-600 text-amber-600 rounded-xl hover:bg-amber-600 hover:text-white transition"
                    >
                      View Details
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* View All */}
        {!isLoading && events.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              to="/events"
              className="inline-flex items-center gap-2 px-6 py-3 border rounded-xl hover:bg-gray-100"
            >
              View All Events
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default UpcomingEvents;
