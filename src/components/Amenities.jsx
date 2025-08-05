import React from "react";
import { Shield, Trees } from "lucide-react";

const Amenities = () => {
  const amenities = [
    {
      icon: Shield,
      title: "Security",
    },
    {
      icon: Trees,
      title: "Park",
    },
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-xl font-semibold text-gray-800 pb-2 border-b-2 border-red-500 inline-block mb-8">
        Amenities
      </h3>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {amenities.map((amenity, index) => (
          <div key={index} className="text-center">
            <div className="w-16 h-16 mx-auto mb-3 bg-gray-50 rounded-lg flex items-center justify-center">
              <amenity.icon className="w-8 h-8 text-orange-500" />
            </div>
            <p className="text-gray-700 text-sm font-medium">{amenity.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Amenities;
