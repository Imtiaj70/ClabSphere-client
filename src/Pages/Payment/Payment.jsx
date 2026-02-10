import React from 'react';

const Payment = ({ parcel, handlePayment }) => {
  return (
    <div>
      <h2>
        Please Pay ${parcel.cost} for: {parcel.parcelName}
      </h2>
      <button
        onClick={handlePayment}
        className="btn btn-primary text-black"
      >
        Pay
      </button>
    </div>
  );
};

export default Payment;
