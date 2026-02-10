import React, { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router';
import { CheckCircle } from 'lucide-react';
import useAxiosSecure from '../../hooks/useAxiosSecure';

const ClubMembershipPaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const axiosSecure = useAxiosSecure();

  useEffect(() => {
    if (sessionId) {
      axiosSecure.patch(
        `/club-membership-payment-success?session_id=${sessionId}`
      ).then(res => console.log(res.data));
    }
  }, [sessionId, axiosSecure]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white p-8 text-center">
        <CheckCircle className="text-[#0b99ce] text-6xl mx-auto mb-4" />
        <h1>Payment Successful!</h1>

        <Link to="/dashboard" className="btn w-full bg-[#0b99ce] text-white">
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default ClubMembershipPaymentSuccess;
