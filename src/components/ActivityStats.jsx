import React from "react";
import { Eye, Heart, Phone } from "lucide-react";

const ActivityStats = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-800 mb-6">
        Activity On This Property
      </h3>

      <div className="flex justify-between items-center">
        <div className="text-center">
          <div className="flex items-center justify-center mb-2">
            <Eye className="w-5 h-5 text-gray-600 mr-2" />
            <span className="text-2xl font-bold text-gray-800">332</span>
          </div>
          <p className="text-sm text-gray-600">Unique Views</p>
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center mb-2">
            <Heart className="w-5 h-5 text-gray-600 mr-2" />
            <span className="text-2xl font-bold text-gray-800">7</span>
          </div>
          <p className="text-sm text-gray-600">Shortlists</p>
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center mb-2">
            <Phone className="w-5 h-5 text-gray-600 mr-2" />
            <span className="text-2xl font-bold text-gray-800">8</span>
          </div>
          <p className="text-sm text-gray-600">Contacted</p>
        </div>
      </div>

      <div className="mt-6 text-right">
        <p className="text-xs text-gray-500">Powered By: NBEstimate</p>
      </div>
    </div>
  );
};

export default ActivityStats;
