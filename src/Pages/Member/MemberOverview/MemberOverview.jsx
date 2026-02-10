import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import {
  Building2,
  CalendarCheck,
  Clock,
  Sparkles
} from 'lucide-react';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import useAuth from '../../../hooks/useAuth';

const StatCard = ({ title, value, icon: Icon, color }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white rounded-xl shadow-sm p-6 flex items-center gap-4"
  >
    <div className={`p-3 rounded-lg bg-${color}-100 text-${color}-600`}>
      <Icon className="w-6 h-6" />
    </div>
    <div>
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
    </div>
  </motion.div>
);

const MemberOverview = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();

  const userEmail = user?.email;
  const role = user?.role || 'member';

  const { data, isLoading, isError } = useQuery({
    queryKey: ['memberOverview', userEmail],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/member-overview?userEmail=${userEmail}&role=${role}`
      );
      return res.data;
    },
    enabled: !!userEmail,
  });

  if (isLoading) {
    return (
      <div className="h-64 flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center text-red-500 py-10">
        Failed to load overview data.
      </div>
    );
  }

  const {
    totalClubsJoined = 0,
    totalEventsRegistered = 0,
    upcomingEvents = [],
  } = data || {};

  const formatTime = (time) =>
    new Date(`1970-01-01T${time}`).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });

  return (
    <div className="p-6 space-y-8">
      {/* Welcome */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-2"
      >
        <Sparkles className="text-indigo-600" />
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Welcome back, {user?.name || userEmail}
          </h2>
          <p className="text-gray-500">
            Here’s a quick overview of your activity.
          </p>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 gap-6">
        <StatCard
          title="Clubs Joined"
          value={totalClubsJoined}
          icon={Building2}
          color="indigo"
        />
        <StatCard
          title="Events Registered"
          value={totalEventsRegistered}
          icon={CalendarCheck}
          color="emerald"
        />
      </div>

      {/* Upcoming Events */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl shadow-sm p-6"
      >
        <h3 className="text-lg font-semibold mb-4">Upcoming Events</h3>

        {upcomingEvents.length > 0 ? (
          <div className="space-y-4">
            {upcomingEvents.map((event) => (
              <div
                key={event.id}
                className="flex justify-between items-center p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition"
              >
                <div>
                  <p className="font-medium text-gray-900">
                    {event.title}
                  </p>
                  <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                    <Clock className="w-4 h-4" />
                    {event.date} at {formatTime(event.time)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-6">
            No upcoming events.
          </p>
        )}
      </motion.div>
    </div>
  );
};

export default MemberOverview;
