import React, { useState, useMemo } from "react";
import useClubs from "../../hooks/useClubs";
import ClubsCard from "./ClubsCard";
import Container from "../Shared/Container";

const Clubs = () => {
  const { clubs = [], isLoading, isError } = useClubs();

  // Filters
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [membershipFee, setMembershipFee] = useState("");
  const [minMembers, setMinMembers] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const cardsPerPage = 6;

  const clearFilters = () => {
    setSearch("");
    setCategory("");
    setLocation("");
    setMembershipFee("");
    setMinMembers("");
    setCurrentPage(1);
  };

  // Filter logic
  const filteredClubs = useMemo(() => {
    return clubs.filter((club) => {
      if (
        search &&
        !club.clubName?.toLowerCase().includes(search.toLowerCase())
      )
        return false;

      if (category && club.category !== category) return false;
      if (
        location &&
        !club.location?.toLowerCase().includes(location.toLowerCase())
      )
        return false;

      if (membershipFee === "free" && club.membershipFee !== 0) return false;
      if (membershipFee === "paid" && club.membershipFee === 0) return false;

      if (minMembers && club.membersCount < Number(minMembers)) return false;

      return true;
    });
  }, [clubs, search, category, location, membershipFee, minMembers]);

  const categories = [...new Set(clubs.map((c) => c.category))];

  // Pagination
  const totalPages = Math.ceil(filteredClubs.length / cardsPerPage);
  const paginatedClubs = filteredClubs.slice(
    (currentPage - 1) * cardsPerPage,
    currentPage * cardsPerPage
  );

  if (isLoading)
    return <div className="text-center py-20">Loading...</div>;
  if (isError)
    return (
      <div className="text-center py-20 text-red-500">
        Something went wrong
      </div>
    );

  return (
    <Container>
      {/* Header */}
      <div className="text-center py-14">
        <h1 className="text-4xl font-bold text-primary mb-3">
          Discover Clubs
        </h1>
        <p className="text-gray-600 max-w-xl mx-auto">
          Find clubs that match your passion, location, and community.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters */}
        <div className="lg:col-span-1">
          <div className="bg-base-200 rounded-xl p-5 sticky top-24">
            <h2 className="text-lg font-semibold mb-4">Filters</h2>

            <div className="space-y-3">
              <input
                type="text"
                placeholder="Search club name"
                className="input input-bordered w-full"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <select
                className="select select-bordered w-full"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">All Categories</option>
                {categories.map((cat, i) => (
                  <option key={i} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <input
                type="text"
                placeholder="Location"
                className="input input-bordered w-full"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />

              <select
                className="select select-bordered w-full"
                value={membershipFee}
                onChange={(e) => setMembershipFee(e.target.value)}
              >
                <option value="">Membership Fee</option>
                <option value="free">Free</option>
                <option value="paid">Paid</option>
              </select>

              <input
                type="number"
                placeholder="Minimum members"
                className="input input-bordered w-full"
                value={minMembers}
                onChange={(e) => setMinMembers(e.target.value)}
              />

              <button
                onClick={clearFilters}
                className="btn btn-outline w-full mt-2"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {/* Clubs */}
        <div className="lg:col-span-3">
          {paginatedClubs.length === 0 ? (
            <div className="text-center py-20">
              <h3 className="text-xl font-semibold">No clubs found</h3>
              <p className="text-gray-500 mt-2">
                Try adjusting your filters
              </p>
            </div>
          ) : (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedClubs.map((club) => (
                  <ClubsCard key={club._id} club={club} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center mt-10 gap-2">
                  <button
                    className="btn btn-sm"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(currentPage - 1)}
                  >
                    Prev
                  </button>

                  {[...Array(totalPages).keys()].map((n) => (
                    <button
                      key={n}
                      onClick={() => setCurrentPage(n + 1)}
                      className={`btn btn-sm ${
                        currentPage === n + 1
                          ? "btn-primary"
                          : "btn-outline"
                      }`}
                    >
                      {n + 1}
                    </button>
                  ))}

                  <button
                    className="btn btn-sm"
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(currentPage + 1)}
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </Container>
  );
};

export default Clubs;
