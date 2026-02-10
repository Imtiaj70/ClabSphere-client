import React from "react";
import { useQuery } from "@tanstack/react-query";
import { FaCalendarAlt, FaCheckCircle } from "react-icons/fa";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useAuth from "../../../hooks/useAuth";

const MyEventsMember = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();

  const userEmail = user?.email;
  const role = user?.role;

  const { data: registrations = [], isLoading } = useQuery({
    queryKey: ["myEvents", userEmail],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/member/my-events?userEmail=${userEmail}&role=${role}`
      );
      return res.data;
    },
    enabled: !!userEmail,
  });

  const { data: eventsData = {}, isLoading: loadingEvents } = useQuery({
    queryKey: ["eventsData"],
    queryFn: async () => {
      const [eventsRes, clubsRes] = await Promise.all([
        axiosSecure.get("/events"),
        axiosSecure.get("/clubs"),
      ]);
      return { events: eventsRes.data, clubs: clubsRes.data };
    },
    enabled: registrations.length > 0,
  });

  const getEventTitle = (eventId) =>
    eventsData.events?.find((e) => e._id === eventId)?.title || "Unknown Event";

  const getClubName = (clubId) =>
    eventsData.clubs?.find((c) => c._id === clubId)?.name || "Unknown Club";

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

  if (isLoading || loadingEvents) {
    return (
      <div className="flex justify-center items-center h-48">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center gap-2 mb-6">
        <FaCalendarAlt className="text-primary text-xl" />
        <h2 className="text-xl font-semibold">My Events</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="rounded-l-lg">Event</th>
              <th>Club</th>
              <th>Date</th>
              <th className="rounded-r-lg">Status</th>
            </tr>
          </thead>

          <tbody>
            {registrations.length === 0 ? (
              <tr>
                <td
                  colSpan="4"
                  className="text-center py-10 text-gray-500"
                >
                  You have not registered for any events yet.
                </td>
              </tr>
            ) : (
              registrations.map((reg) => (
                <tr
                  key={reg._id}
                  className="hover:bg-gray-50 transition"
                >
                  <td className="font-medium">
                    {getEventTitle(reg.eventId)}
                  </td>

                  <td className="text-gray-600">
                    {getClubName(reg.clubId)}
                  </td>

                  <td>{formatDate(reg.registeredAt)}</td>

                  <td>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm bg-green-100 text-green-700">
                      <FaCheckCircle />
                      Registered
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyEventsMember;
