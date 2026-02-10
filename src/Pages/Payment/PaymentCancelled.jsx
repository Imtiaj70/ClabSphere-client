import React from 'react';
import { Link } from 'react-router';
import { MdCancel } from 'react-icons/md';

const PaymentCancelled = () => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="bg-white p-8 text-center">
        <MdCancel className="text-6xl text-red-500 mx-auto mb-4" />
        <h2>Payment Cancelled</h2>
        <Link to="/">
          <button className="btn btn-primary">Try Again</button>
        </Link>
      </div>
    </div>
  );
};

export default PaymentCancelled;
