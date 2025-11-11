import React from "react";
import { Search, Filter } from "lucide-react";

function Filters({ search, setSearch, location, setLocation, industry, setIndustry, companies, sortOption, setSortOption }) {
  const uniqueLocations = ["All", ...Array.from(new Set(companies.map((c) => c.location)))];
  const uniqueIndustries = ["All", ...Array.from(new Set(companies.map((c) => c.industry)))];

  return (
    <div className="bg-white shadow-lg rounded-2xl p-5 md:p-6 border border-gray-100">
      <div className="flex items-center gap-2 mb-4">
        <Filter className="text-blue-600 w-5 h-5" />
        <h2 className="text-lg font-semibold text-gray-800">Filter & Sort</h2>
      </div>

      <div className="flex flex-col md:flex-row items-center md:items-end justify-between gap-4">
        <div className="relative w-full md:w-1/3">
          <Search className="absolute left-3 top-3.5 text-gray-400 w-4 h-4" />
          <input type="text" placeholder="Search by company name..."
            value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-300 pl-10 pr-4 py-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all" />
        </div>

        <div className="flex flex-wrap gap-3 justify-between w-full md:w-auto">
          <select value={location} onChange={(e) => setLocation(e.target.value)} className="border border-gray-300 px-4 py-2.5 rounded-lg bg-white focus:ring-2 focus:ring-blue-500">
            {uniqueLocations.map((loc) => (<option key={loc} value={loc}>{loc}</option>))}
          </select>

          <select value={industry} onChange={(e) => setIndustry(e.target.value)} className="border border-gray-300 px-4 py-2.5 rounded-lg bg-white focus:ring-2 focus:ring-blue-500">
            {uniqueIndustries.map((ind) => (<option key={ind} value={ind}>{ind}</option>))}
          </select>

          <select value={sortOption} onChange={(e) => setSortOption(e.target.value)} className="border border-gray-300 px-4 py-2.5 rounded-lg bg-white focus:ring-2 focus:ring-blue-500">
            <option value="none">Sort By</option>
            <option value="asc">Name (A–Z)</option>
            <option value="desc">Name (Z–A)</option>
            <option value="employees">Employees (High → Low)</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default Filters;
