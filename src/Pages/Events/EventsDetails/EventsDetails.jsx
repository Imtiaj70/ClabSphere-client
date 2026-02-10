import React from "react";
import { useParams, useNavigate, Link } from "react-router";
import { motion } from "framer-motion";
import { format } from "date-fns";
import toast from "react-hot-toast";

import useEvents from "../../../hooks/useEvents";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useAuth from "../../../hooks/useAuth";
import Container from "../../../Pages/Shared/Container";

import {
  Calendar,
  Clock,
  MapPin,
  Users,
  ArrowLeft,
  Share2,
} from "lucide-react";

const EventsDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events, isLoading, isError } = useEvents();
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-[#0b99ce]" />
      </div>
    );
  }

  if (isError) {
    toast.error("Failed to load event details");
    return null;
  }

  const event = events?.find((e) => e._id === id);

  if (!event) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-red-500">Event not found</h2>
        <Link to="/events" className="mt-4 text-blue-600 underline">
          Back to Events
        </Link>
      </div>
    );
  }

  const eventDate = new Date(event.eventDate);
  const isFull =
    event.maxAttendees && event.currentAttendees >= event.maxAttendees;

  // ---------------- Stripe Register ----------------
 const handleRegisterEvent = async () => {
  if (!user) {
    toast.error("Please login first");
    return;
  }

  // free event
  if (!event.isPaid || event.eventFee === 0) {
    toast.success("Registered successfully");
    return;
  }

  try {
    const paymentInfo = {
      userEmail: user.email,
      amount: event.eventFee * 100, // cents
      paymentType: "event",
      clubId: event.clubId,
      eventId: event._id,
      eventTitle: event.title,
    };

    const res = await axiosSecure.post(
      "/payment-checkout-session",
      paymentInfo
    );

    if (!res.data?.url) {
      toast.error("Stripe checkout not created");
      return;
    }

    window.location.href = res.data.url;
  } catch (err) {
    console.error("Stripe error:", err.response?.data || err.message);
    toast.error("Registration failed");
  }
};


  const defaultImage =
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ---------- Hero ---------- */}
      <div className="relative h-80 md:h-[28rem]">
        <img
          src={event.bannerImage || defaultImage}
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

        <div className="absolute top-6 left-6 right-6 flex justify-between">
          <button
            onClick={() => navigate(-1)}
            className="px-4 py-2 bg-white/90 rounded-full flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>

          <button
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
              toast.success("Link copied");
            }}
            className="px-4 py-2 bg-white/90 rounded-full"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <h1 className="text-3xl md:text-5xl font-bold text-white">
            {event.title}
          </h1>
          {event.clubName && (
            <p className="text-white/80 mt-2">{event.clubName}</p>
          )}
        </div>
      </div>

      {/* ---------- Content ---------- */}
      <Container>
        <div className="grid lg:grid-cols-3 gap-8 py-10">
          {/* Left */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid sm:grid-cols-3 gap-4"
            >
              <InfoCard
                icon={<Calendar />}
                title="Date"
                value={format(eventDate, "MMM d, yyyy")}
              />
              <InfoCard
                icon={<Clock />}
                title="Time"
                value={format(eventDate, "h:mm a")}
              />
              <InfoCard
                icon={<MapPin />}
                title="Location"
                value={event.location}
              />
            </motion.div>

            <div className="bg-white rounded-xl p-6 shadow">
              <h2 className="text-xl font-bold mb-4">About This Event</h2>
              <p className="text-gray-600 leading-relaxed">
                {event.description}
              </p>
            </div>
          </div>

          {/* Right */}
          <div>
            <div className="bg-white rounded-xl p-6 shadow sticky top-6">
              <div className="text-center mb-6">
                <p className="text-3xl font-bold">
                  {event.isPaid ? `$${event.eventFee}` : "Free"}
                </p>
                <p className="text-gray-500 mt-1">
                  {event.currentAttendees || 0}
                  {event.maxAttendees && ` / ${event.maxAttendees}`} attending
                </p>
              </div>

              <button
                onClick={handleRegisterEvent}
                disabled={isFull}
                className={`w-full h-12 rounded-xl text-white font-medium ${
                  isFull
                    ? "bg-gray-400"
                    : "bg-[#0b99ce] hover:bg-[#098ab8]"
                }`}
              >
                {isFull
                  ? "Event Full"
                  : event.isPaid
                  ? `Pay $${event.eventFee} & Register`
                  : "Register for Free"}
              </button>

              <div className="flex items-center gap-3 mt-6">
                <Users className="w-5 h-5 text-gray-400" />
                <span className="text-gray-600">
                  {event.currentAttendees || 0} people joined
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

const InfoCard = ({ icon, title, value }) => (
  <div className="bg-white rounded-xl p-4 shadow flex items-center gap-3">
    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-[#0b99ce]">
      {icon}
    </div>
    <div>
      <p className="text-sm text-gray-500">{title}</p>
      <p className="font-semibold line-clamp-1">{value}</p>
    </div>
  </div>
);

export default EventsDetails;
