import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { FaEye, FaCheckCircle, FaCalendarAlt } from 'react-icons/fa';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import useAuth from '../../../hooks/useAuth';
import { Link } from 'react-router';

const MyClubsMember = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();

  const userEmail = user?.email;
  const role = user?.role;

  const { data: clubs = [], isLoading, isError } = useQuery({
    queryKey: ['myClubs', userEmail],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/member/my-clubs?userEmail=${userEmail}&role=${role}`
      );
      return res.data;
    },
    enabled: !!userEmail,
  });

  const formatDate = (date) =>
    new Date(date).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-48">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center text-red-500 py-10">
        Failed to load your clubs.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
        {/* <FaCalendarAlt className="text-primary text-xl" /> */}
      <h2 className="text-xl font-semibold mb-6"><FaCalendarAlt className="text-primary text-xl" />My Clubs</h2>

      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="rounded-l-lg">Club</th>
              <th>Location</th>
              <th>Status</th>
              <th>Joined</th>
              <th className="rounded-r-lg text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {clubs.length === 0 ? (
              <tr>
                <td
                  colSpan="5"
                  className="text-center py-10 text-gray-500"
                >
                  You have not joined any clubs yet.
                </td>
              </tr>
            ) : (
              clubs.map((club) => (
                <tr
                  key={club._id}
                  className="hover:bg-gray-50 transition"
                >
                  <td className="font-medium">
                    {club.clubName || club.category}
                  </td>

                  <td className="text-gray-600">
                    {club.location || '—'}
                  </td>

                  <td>
                    {club.status === 'active' ? (
                      <span className="inline-flex items-center gap-1 px-3 py-1 text-sm rounded-full bg-green-100 text-green-700">
                        <FaCheckCircle /> Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-3 py-1 text-sm rounded-full bg-red-100 text-red-700">
                        Inactive
                      </span>
                    )}
                  </td>

                  <td>{formatDate(club.joinedAt)}</td>

                  <td className="text-center">
                    <Link
                      to={`/dashboard/member/my-clubs/${club._id}`}
                      className="btn btn-sm btn-outline btn-primary gap-1"
                    >
                      <FaEye /> View
                    </Link>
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

export default MyClubsMember;
