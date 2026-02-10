import React from "react";
import { useNavigate, useParams } from "react-router";
import {
  FaUsers,
  FaMapMarkerAlt,
  FaMoneyBill,
  FaEnvelope,
  FaCalendarPlus,
  FaCalendarCheck,
} from "react-icons/fa";
import { MdCategory, MdArrowBack } from "react-icons/md";
import { toast } from "react-hot-toast";
import useClubs from "../../hooks/useClubs";
import Container from "../Shared/Container";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";

const ClubsDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { clubs = [], isLoading, isError } = useClubs();
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[60vh] text-lg text-[#0b99ce]">
        Loading club details...
      </div>
    );
  }

  if (isError) {
    toast.error("Failed to load club details");
    return (
      <div className="flex justify-center items-center h-[60vh] text-red-500">
        Something went wrong
      </div>
    );
  }

  const club = clubs.find((c) => c._id === id);

  if (!club) {
    return (
      <div className="flex justify-center items-center h-[60vh] text-red-500">
        Club not found
      </div>
    );
  }

  const handleJoinClub = async () => {
    if (!user) {
      toast.error("Please login to join this club");
      return;
    }

    if (club.membershipFee === 0) {
      toast.success("You have successfully joined this club");
      return;
    }

    toast.loading("Redirecting to payment...");

    const paymentInfo = {
      clubId: club._id,
      clubName: club.clubName,
      cost: club.membershipFee,
      userEmail: user.email,
      category: club.category,
      managerEmail: club.managerEmail,
      createdAt: new Date().toISOString(),
    };

    const res = await axiosSecure.post(
      "/payment-club-membership",
      paymentInfo
    );

    window.location.assign(res.data.url);
  };

  return (
    <Container>
      <div className="py-10">
        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 mb-6 px-4 py-2 bg-[#0b99ce] text-white rounded"
        >
          <MdArrowBack />
          Back
        </button>

        {/* Banner */}
        <div className="h-64 rounded-xl overflow-hidden shadow mb-6">
          <img
            src={club.bannerImage}
            alt={club.clubName}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-6 text-[#0b99ce]">
          {club.clubName}
        </h1>

        {/* Info Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {/* Left */}
          <div className="space-y-4">
            <Info icon={<MdCategory />} label="Category" value={club.category} />
            <Info icon={<FaMapMarkerAlt />} label="Location" value={club.location} />
            <Info
              icon={<FaCalendarPlus />}
              label="Created"
              value={new Date(club.createdAt).toLocaleDateString()}
            />
            <Info
              icon={<FaCalendarCheck />}
              label="Updated"
              value={new Date(club.updatedAt).toLocaleDateString()}
            />
          </div>

          {/* Right */}
          <div className="space-y-4">
            <Info
              icon={<FaUsers />}
              label="Members"
              value={club.membersCount}
            />
            <Info
              icon={<FaMoneyBill />}
              label="Membership Fee"
              value={club.membershipFee === 0 ? "Free" : `$${club.membershipFee}`}
            />
            <Info
              icon={<FaEnvelope />}
              label="Manager"
              value={club.managerEmail}
            />

            <button
              onClick={handleJoinClub}
              className="px-6 py-2 bg-[#fe3885] text-white rounded mt-3"
            >
              Join Club
            </button>
          </div>
        </div>

        {/* Description */}
        <div className="bg-white p-6 rounded-xl shadow border-l-4 border-[#0b99ce]">
          <h2 className="text-xl font-semibold mb-3 text-[#0b99ce]">
            Description
          </h2>
          <p className="text-gray-700">{club.description}</p>
        </div>
      </div>
    </Container>
  );
};

const Info = ({ icon, label, value }) => (
  <div className="flex items-center gap-3">
    <span className="text-[#fe3885] text-lg">{icon}</span>
    <p className="font-semibold">
      {label}: <span className="font-normal">{value}</span>
    </p>
  </div>
);

export default ClubsDetails;
