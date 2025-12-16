// client/src/pages/AllIssues.jsx
import { useState } from "react";
import { useIssues } from "../hooks/useIssues.js";
import { Link } from "react-router-dom";

export default function AllIssues() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");

  const { data, isLoading, error } = useIssues({
    page,
    search,
    category,
    status,
    limit: 12,
  });

  const issues = data?.issues || [];
  const pagination = data?.pagination;

  if (isLoading) return <div className="text-center py-20">Loading issues...</div>;
  if (error) return <div className="text-center py-20 text-red-500">Error loading issues</div>;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-8 text-blue-600 dark:text-blue-400">
          All Reported Issues
        </h1>

        {/* Search & Filter */}
        <div className="mb-8 flex flex-wrap gap-4">
          <input
            type="text"
            placeholder="Search title, location..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="input input-bordered w-full max-w-md"
          />
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPage(1);
            }}
            className="select select-bordered"
          >
            <option value="">All Categories</option>
            <option>Garbage</option>
            <option>Illegal Construction</option>
            <option>Broken Public Property</option>
            <option>Road Damage</option>
          </select>
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
            className="select select-bordered"
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>
        </div>

        {/* Issues Grid */}
        {issues.length === 0 ? (
          <p className="text-center text-2xl text-gray-500 py-20">No issues found</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {issues.map((issue) => (
              <Link
                key={issue._id}
                to={`/issue/${issue._id}`}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-2"
              >
                <img
                  src={issue.images[0] || "/placeholder.jpg"}
                  alt={issue.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 line-clamp-2">{issue.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">{issue.location}</p>
                  <div className="flex justify-between items-center">
                    <span className="badge badge-primary">{issue.category}</span>
                    <span className={`badge ${issue.status === "pending" ? "badge-warning" : "badge-success"}`}>
                      {issue.status}
                    </span>
                  </div>
                  <div className="mt-4 flex justify-between text-sm text-gray-500">
                    <span>{issue.upvoteCount} upvotes</span>
                    <span>{issue.priority === "high" && "🔥 Boosted"}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Pagination */}
        {pagination && pagination.totalPages > 1 && (
          <div className="flex justify-center gap-4 mt-12">
            <button
              onClick={() => setPage(pagination.currentPage - 1)}
              disabled={!pagination.hasPrev}
              className="btn btn-outline"
            >
              Previous
            </button>
            <span className="flex items-center">
              Page {pagination.currentPage} of {pagination.totalPages}
            </span>
            <button
              onClick={() => setPage(pagination.currentPage + 1)}
              disabled={!pagination.hasNext}
              className="btn btn-outline"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}