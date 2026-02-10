import React from "react";
import { MapPin, Users, Tag } from "lucide-react";
import { Link } from "react-router";

const ClubsCard = ({ club }) => {
  const {
    _id,
    clubName,
    description,
    category,
    location,
    bannerImage,
    membersCount = 0,
    membershipFee = 0,
    status,
    createdAt,
  } = club;

  const statusColor =
    status === "approved"
      ? "bg-green-100 text-green-600"
      : status === "pending"
      ? "bg-yellow-100 text-yellow-600"
      : "bg-red-100 text-red-600";

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow border hover:shadow-lg transition">
      {/* Image */}
      <img
        src={bannerImage}
        alt={clubName}
        className="w-full h-48 object-cover"
      />

      {/* Body */}
      <div className="p-4 space-y-2">
        {/* Title + Status */}
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold">{clubName}</h3>
          <span className={`text-xs px-2 py-1 rounded ${statusColor}`}>
            {status}
          </span>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 line-clamp-2">
          {description}
        </p>

        {/* Category */}
        <div className="flex items-center gap-2 text-sm">
          <Tag size={16} className="text-blue-500" />
          <span>{category}</span>
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <MapPin size={16} />
          <span>{location}</span>
        </div>

        {/* Members + Fee */}
        <div className="flex justify-between items-center pt-2">
          <div className="flex items-center gap-2 text-sm">
            <Users size={16} />
            {membersCount} Members
          </div>

          <span
            className={`text-sm font-semibold px-3 py-1 rounded-full ${
              membershipFee === 0
                ? "bg-green-100 text-green-600"
                : "bg-blue-100 text-blue-600"
            }`}
          >
            {membershipFee === 0 ? "Free" : `$${membershipFee}`}
          </span>
        </div>

        {/* Date */}
        <p className="text-xs text-gray-400">
          Created: {new Date(createdAt).toLocaleDateString()}
        </p>

        {/* Button */}
        <Link
          to={`/clubs/${_id}`}
          className="block text-center mt-3 bg-blue-500 hover:bg-pink-500 text-white py-2 rounded"
        >
          View Club
        </Link>
      </div>
    </div>
  );
};

export default ClubsCard;
