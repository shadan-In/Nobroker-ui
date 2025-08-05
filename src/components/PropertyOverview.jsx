import React from "react";
import {
  Home,
  Droplets,
  Bath,
  Utensils,
  Compass,
  Building,
  PawPrint,
  Shield,
  Info,
} from "lucide-react";

const PropertyOverview = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 max-w-4xl mx-auto">
      {/* Title with red underline */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 pb-2 border-b-2 border-red-500 inline-block">
          Overview
        </h2>
      </div>

      {/* Property details grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Furnishing Status */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Home className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700 font-medium">
                Furnishing Status
              </span>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-gray-800 font-semibold">Semi</span>
              <button className="px-3 py-1 text-sm text-teal-600 border border-teal-600 rounded hover:bg-teal-50 transition-colors duration-200">
                Furnish Now
              </button>
            </div>
          </div>

          {/* Water Supply */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Droplets className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700 font-medium">Water Supply</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-gray-800 font-semibold">Both</span>
              <Info className="w-4 h-4 text-gray-400 cursor-help" />
            </div>
          </div>

          {/* Bathroom */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Bath className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700 font-medium">Bathroom</span>
            </div>
            <span className="text-gray-800 font-semibold">2</span>
          </div>

          {/* Non-Veg Allowed */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Utensils className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700 font-medium">Non-Veg Allowed</span>
            </div>
            <span className="text-gray-800 font-semibold">Yes</span>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Facing */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Compass className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700 font-medium">Facing</span>
            </div>
            <span className="text-gray-800 font-semibold">East</span>
          </div>

          {/* Floor */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Building className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700 font-medium">Floor</span>
            </div>
            <span className="text-gray-800 font-semibold">0/3</span>
          </div>

          {/* Pet Allowed */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <PawPrint className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700 font-medium">Pet Allowed</span>
            </div>
            <span className="text-gray-800 font-semibold">No</span>
          </div>

          {/* Gated Security */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Shield className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700 font-medium">Gated Security</span>
            </div>
            <span className="text-gray-800 font-semibold">Yes</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyOverview;
