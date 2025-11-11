import React from "react";
import { Building2, MapPin, Briefcase, Users } from "lucide-react";

function CompanyCard({ company }) {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100">
      <div className="flex items-center mb-3">
        <div className="bg-blue-100 p-3 rounded-full mr-3">
          <Building2 className="w-6 h-6 text-blue-600" />
        </div>
        <h2 className="text-xl font-semibold text-gray-800">{company.name}</h2>
      </div>

      <div className="space-y-2 text-gray-700">
        <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-gray-500" /><span><strong>Location:</strong> {company.location}</span></p>
        <p className="flex items-center gap-2"><Briefcase className="w-4 h-4 text-gray-500" /><span><strong>Industry:</strong> {company.industry}</span></p>
        <p className="flex items-center gap-2"><Users className="w-4 h-4 text-gray-500" /><span><strong>Employees:</strong> {company.employees}</span></p>
      </div>

      <div className="mt-4">
        <button className="w-full py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-all duration-200">View Details</button>
      </div>
    </div>
  );
}

export default CompanyCard;
