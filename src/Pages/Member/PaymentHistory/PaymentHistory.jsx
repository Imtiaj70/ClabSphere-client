import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import useAuth from '../../../hooks/useAuth';

const PaymentHistory = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const userEmail = user?.email;
  const role = user?.role;

  const { data: payments = [], isLoading, isError } = useQuery({
    queryKey: ['memberPayments', userEmail],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/member/my-payments?userEmail=${userEmail}&role=${role}`
      );
      return res.data;
    },
    enabled: !!userEmail,
  });

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-40">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center text-red-500 py-10">
        Failed to load payment history.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">Payment History</h2>

      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="rounded-l-lg">Club / Event</th>
              <th>Amount</th>
              <th>Type</th>
              <th>Date</th>
              <th className="rounded-r-lg">Status</th>
            </tr>
          </thead>

          <tbody>
            {payments.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-8 text-gray-500">
                  No payment records found
                </td>
              </tr>
            ) : (
              payments.map((payment) => (
                <tr key={payment._id} className="hover">
                  <td className="font-medium">
                    {payment.eventTitle || payment.clubId}
                  </td>

                  <td>${payment.amount}</td>

                  <td className="capitalize">
                    {payment.paymentType}
                  </td>

                  <td>{formatDate(payment.createdAt)}</td>

                  <td>
                    {payment.status === 'paid' ? (
                      <span className="inline-flex items-center gap-1 px-3 py-1 text-sm rounded-full bg-green-100 text-green-700">
                        <FaCheckCircle /> Paid
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-3 py-1 text-sm rounded-full bg-red-100 text-red-700">
                        <FaTimesCircle /> Pending
                      </span>
                    )}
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

export default PaymentHistory;
