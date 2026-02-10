import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import useEvents from "../../hooks/useEvents";
import EventsCard from "./EventsCard"
import Container from "../Shared/Container";
import { Search, Loader2, X, Calendar } from "lucide-react";

const sortOptions = [
    { value: "eventDate", label: "Date (Earliest)" },
    { value: "-eventDate", label: "Date (Latest)" },
    { value: "eventFee", label: "Price (Low to High)" },
    { value: "-eventFee", label: "Price (High to Low)" },
];

const filterOptions = [
    { value: "all", label: "All Events" },
    { value: "free", label: "Free Events" },
    { value: "paid", label: "Paid Events" },
];

export default function Events() {
    const { events = [], isLoading, isError } = useEvents();

    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");
    const [sortBy, setSortBy] = useState("eventDate");
    const [viewMode, setViewMode] = useState("grid");

    const filteredEvents = useMemo(() => {
        return events
            .filter((event) => {
                const matchesSearch =
                    event.title?.toLowerCase().includes(search.toLowerCase()) ||
                    event.description?.toLowerCase().includes(search.toLowerCase()) ||
                    event.location?.toLowerCase().includes(search.toLowerCase()) ||
                    event.clubName?.toLowerCase().includes(search.toLowerCase());
                if (!matchesSearch) return false;

                if (filter === "free") return !event.isPaid || event.eventFee === 0;
                if (filter === "paid") return event.isPaid && event.eventFee > 0;

                return true;
            })
            .sort((a, b) => {
                if (sortBy === "eventDate") return new Date(a.eventDate) - new Date(b.eventDate);
                if (sortBy === "-eventDate") return new Date(b.eventDate) - new Date(a.eventDate);
                if (sortBy === "eventFee") return a.eventFee - b.eventFee;
                if (sortBy === "-eventFee") return b.eventFee - a.eventFee;
                return 0;
            });
    }, [events, search, filter, sortBy]);

    if (isLoading) return (
        <div className="flex justify-center items-center min-h-screen">
            <Loader2 className="w-8 h-8 animate-spin text-[#0b99ce]" />
        </div>
    );

    if (isError) return (
        <div className="text-center py-20 text-red-500">
            Failed to load events.
        </div>
    );

    return (
        <Container>
            {/* Header */}
            <div className="bg-gradient-to-r from-indigo-500 to-orange-500 py-16 rounded-xl mb-8">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
                    <h1 className="text-4xl font-bold text-white">All Events</h1>
                    <p className="mt-3 text-lg text-amber-100">Discover exciting activities near you</p>
                </motion.div>
            </div>

            {/* Filters */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                className="bg-white rounded-2xl shadow-lg p-6 flex flex-col lg:flex-row gap-4 mb-6">
                
                {/* Search */}
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input type="text" className="input input-bordered w-full h-12 rounded-xl pl-10"
                        placeholder="Search events"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)} />
                    {search && (
                        <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2">
                            <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
                        </button>
                    )}
                </div>

                {/* Filter */}
                <select className="select select-bordered w-full lg:w-48 h-12 rounded-xl"
                    value={filter} onChange={(e) => setFilter(e.target.value)}>
                    {filterOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                </select>

                {/* View Toggle */}
                <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
                    <button className={`btn btn-sm ${viewMode === "grid" ? "btn-primary" : "btn-ghost"}`} onClick={() => setViewMode("grid")}>Grid</button>
                    <button className={`btn btn-sm ${viewMode === "list" ? "btn-primary" : "btn-ghost"}`} onClick={() => setViewMode("list")}>List</button>
                </div>
            </motion.div>

            {/* Event Cards */}
            <div className={viewMode === "grid" ? "grid md:grid-cols-2 lg:grid-cols-3 gap-6" : "flex flex-col gap-4"}>
                {filteredEvents.length > 0 ? (
                    filteredEvents.map((event, i) => <EventsCard key={event._id} event={event} index={i} />)
                ) : (
                    <div className="text-center py-20">
                        <div className="w-24 h-24 bg-gray-100 rounded-full mx-auto flex items-center justify-center mb-6">
                            <Calendar className="w-10 h-10 text-gray-400" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900">No events found</h3>
                        <p className="text-gray-500 mt-2">Try adjusting your search or filters</p>
                        <button className="btn btn-outline mt-6" onClick={() => { setSearch(""); setFilter("all"); }}>
                            Clear Filters
                        </button>
                    </div>
                )}
            </div>
        </Container>
    );
}
