import { useState } from "react";
import { mockProperties } from "./MockData";

const Portfolio = () => {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedProperty, setSelectedProperty] = useState(null);

  const filteredProperties = mockProperties.filter((property) => {
    const matchesFilter = filter === "All" || property.level === filter;

    const matchesSearch =
      property.survey.toLowerCase().includes(search.toLowerCase()) ||
      property.location.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const getBadgeColor = (level) => {
    if (level === "Low") return "bg-green-100 text-green-700";
    if (level === "Medium") return "bg-yellow-100 text-yellow-700";
    if (level === "High") return "bg-red-100 text-red-700";
  };

  return (
    <>
      {/* Heading */}
      <h3 className="text-2xl font-bold text-[#0F172A] mb-6">My Portfolio</h3>

      {/* ================= FILTER SECTION ================= */}
      {/* Filters */}
      <div className="bg-white border border-slate-300 p-6 rounded-xl mb-8 shadow-md">
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Search by survey or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-4 py-3 rounded-lg bg-white border-2 border-slate-300 text-slate-700 placeholder-slate-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#2B4DA2] focus:border-[#2B4DA2]"
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-3 rounded-lg bg-white border-2 border-slate-400 text-slate-700 font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-[#2B4DA2] focus:border-[#2B4DA2]"
          >
            <option value="All" className="text-slate-700">
              All
            </option>
            <option value="Low" className="text-slate-700">
              Low Risk
            </option>
            <option value="Medium" className="text-slate-700">
              Medium Risk
            </option>
            <option value="High" className="text-slate-700">
              High Risk
            </option>
          </select>
        </div>
      </div>
      {/* =================================================== */}

      {/* Property Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProperties.map((property) => (
          <div
            key={property.id}
            onClick={() => setSelectedProperty(property)}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition cursor-pointer"
          >
            <h3 className="text-lg font-semibold text-[#1E3A8A] mb-2">
              {property.survey}
            </h3>

            <p className="text-[#475569]">{property.location}</p>

            <p className="text-sm text-gray-400 mb-4">
              Analyzed on {property.date}
            </p>

            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${getBadgeColor(
                property.level,
              )}`}
            >
              {property.level} Risk ({property.score}/100)
            </span>
          </div>
        ))}
      </div>

      {/* ================= MODAL ================= */}
      {selectedProperty && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white w-[90%] max-w-2xl p-8 rounded-xl relative shadow-2xl">
            <button
              onClick={() => setSelectedProperty(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black"
            >
              ✖
            </button>

            <h3 className="text-2xl font-bold text-[#0F172A] mb-6">
              Property Details
            </h3>

            <div className="space-y-3 text-[#334155]">
              <p>
                <strong>Survey:</strong> {selectedProperty.survey}
              </p>
              <p>
                <strong>Location:</strong> {selectedProperty.location}
              </p>
              <p>
                <strong>Score:</strong> {selectedProperty.score} / 100
              </p>
              <p>
                <strong>Level:</strong> {selectedProperty.level}
              </p>
              <p>
                <strong>Date:</strong> {selectedProperty.date}
              </p>
            </div>

            <button
              onClick={() => alert("Mock PDF Downloaded")}
              className="mt-6 bg-[#2B4DA2] text-white px-6 py-3 rounded-lg hover:bg-[#1E3A8A] transition"
            >
              Download Report
            </button>
          </div>
        </div>
      )}
      {/* ========================================= */}
    </>
  );
};

export default Portfolio;