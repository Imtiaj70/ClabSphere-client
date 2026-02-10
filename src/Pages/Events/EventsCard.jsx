import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router';
import { Calendar, MapPin, Users, Clock } from 'lucide-react';
import { format } from 'date-fns';

export default function EventCard({ event, index = 0 }) {
  const defaultImage = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80';
  const eventDate = event.eventDate ? new Date(event.eventDate) : new Date();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 group"
    >
      <Link to={`/events/${event._id}`}>
        {/* Banner Image */}
        <div className="relative h-44 overflow-hidden">
          <img
            src={event.bannerImage || defaultImage}
            alt={event.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          {/* Date Badge */}
          <div className="absolute top-4 left-4 bg-white rounded-xl p-2 text-center shadow-lg">
            <p className="text-xs font-medium text-indigo-600 uppercase">
              {format(eventDate, 'MMM')}
            </p>
            <p className="text-xl font-bold text-gray-900">
              {format(eventDate, 'd')}
            </p>
          </div>

          {/* Fee Badge */}
          {event.isPaid && (
            <div className="absolute top-4 right-4 bg-amber-100 text-amber-700 px-2 py-1 rounded-lg font-medium text-sm">
              ${event.eventFee}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Club Name */}
          {event.clubName && (
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-xs font-medium">
                {event.clubName}
              </span>
            </div>
          )}

          {/* Event Title */}
          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors line-clamp-1">
            {event.title}
          </h3>

          {/* Description */}
          <p className="text-gray-500 text-sm mt-2 line-clamp-2">{event.description}</p>

          {/* Event Info */}
          <div className="flex flex-col gap-2 mt-4 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-indigo-500" />
              <span>{format(eventDate, 'EEEE, h:mm a')}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-indigo-500" />
              <span className="line-clamp-1">{event.location}</span>
            </div>
          </div>

          {/* Attendees & Details */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center gap-2 text-sm">
              <Users className="w-4 h-4 text-gray-400" />
              <span className="text-gray-600">
                {event.currentAttendees || 0}
                {event.maxAttendees && ` / ${event.maxAttendees}`} attending
              </span>
            </div>
            <span className="text-indigo-600 text-sm font-medium group-hover:underline">
              Details →
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
