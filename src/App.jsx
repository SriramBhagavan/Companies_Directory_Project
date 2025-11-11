import React, { useEffect, useState } from "react";
import CompanyCard from "./Components/CompanyCard";
import Filters from "./Components/Filters";

function App() {
  const [companies, setCompanies] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All");
  const [industry, setIndustry] = useState("All");
  const [sortOption, setSortOption] = useState("none");
  const [currentPage, setCurrentPage] = useState(1);
  const companiesPerPage = 6;

  // fetch from public/companies.json — reliable for prod builds
  useEffect(() => {
    fetch("/companies.json")
      .then((res) => res.json())
      .then((data) => {
        setCompanies(data);
        setFiltered(data);
      })
      .catch((err) => console.error("Failed to load companies:", err));
  }, []);

  useEffect(() => {
    let data = [...companies];

    if (search.trim() !== "") {
      data = data.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (location !== "All") data = data.filter((c) => c.location === location);
    if (industry !== "All") data = data.filter((c) => c.industry === industry);

    if (sortOption === "asc") data.sort((a, b) => a.name.localeCompare(b.name));
    else if (sortOption === "desc") data.sort((a, b) => b.name.localeCompare(a.name));
    else if (sortOption === "employees") data.sort((a, b) => b.employees - a.employees);

    setFiltered(data);
    setCurrentPage(1);
  }, [search, location, industry, sortOption, companies]);

  const indexOfLast = currentPage * companiesPerPage;
  const indexOfFirst = indexOfLast - companiesPerPage;
  const currentCompanies = filtered.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filtered.length / companiesPerPage);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="py-8 text-center">
        <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight mb-2">
          Companies Directory
        </h1>
        <p className="text-gray-600 text-sm">Browse, search, and explore top companies 🚀</p>
      </header>

      <main className="max-w-7xl mx-auto px-6 pb-12">
        <Filters
          search={search}
          setSearch={setSearch}
          location={location}
          setLocation={setLocation}
          industry={industry}
          setIndustry={setIndustry}
          companies={companies}
          sortOption={sortOption}
          setSortOption={setSortOption}
        />

        <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-6 mt-8">
          {currentCompanies.length > 0 ? (
            currentCompanies.map((c) => <CompanyCard key={c.id} company={c} />)
          ) : (
            <div className="col-span-full text-center text-gray-500 text-lg py-10 bg-white shadow rounded-xl">
              No companies found matching your criteria 😕
            </div>
          )}
        </div>

        {filtered.length > companiesPerPage && (
          <div className="flex justify-center mt-10 space-x-2">
            <button disabled={currentPage === 1} onClick={() => setCurrentPage((p) => p - 1)}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:opacity-40 transition-all">Prev</button>

            {[...Array(totalPages)].map((_, i) => (
              <button key={i} onClick={() => setCurrentPage(i + 1)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${currentPage === i + 1 ? "bg-blue-600 text-white shadow-md" : "bg-gray-100 text-gray-700 hover:bg-blue-100"}`}>
                {i + 1}
              </button>
            ))}

            <button disabled={currentPage === totalPages} onClick={() => setCurrentPage((p) => p + 1)}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:opacity-40 transition-all">Next</button>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
