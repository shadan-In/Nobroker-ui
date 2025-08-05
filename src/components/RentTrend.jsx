import React from "react";
import { Home } from "lucide-react";

const RentTrend = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-800 mb-6">
        Rent Trend in Bangalore
      </h3>

      <div className="relative">
        {/* Slider track */}
        <div className="w-full h-2 bg-gray-200 rounded-full mb-4">
          <div className="h-2 bg-gradient-to-r from-gray-300 to-gray-800 rounded-full relative">
            {/* Current position indicator */}
            <div className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-1/2">
              <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center">
                <Home className="w-4 h-4 text-white" />
              </div>
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-2 py-1 rounded text-xs">
                23k
              </div>
            </div>
          </div>
        </div>

        {/* Price labels */}
        <div className="flex justify-between text-sm text-gray-600 mt-8">
          <span>15k</span>
          <span>17k</span>
          <span>22k</span>
          <span>24k</span>
        </div>
      </div>
    </div>
  );
};

export default RentTrend;
