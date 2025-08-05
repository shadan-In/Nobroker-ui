import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const Description = () => {
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-xl font-semibold text-gray-800 pb-2 border-b-2 border-red-500 inline-block">
            Description
          </h3>
        </div>
        <div className="flex space-x-2">
          <div className="bg-green-500 text-white px-3 py-1 rounded text-sm font-medium">
            7.8
          </div>
          <div className="bg-red-500 text-white px-3 py-1 rounded text-sm font-medium">
            7.3
          </div>
        </div>
      </div>

      <div className="text-gray-700 leading-relaxed">
        <p className="mb-4">
          A semi furnished apartment for rent is now available in Babusabalya
          for families & bachelors. This East facing 800 sqft. home comes with a
          convenient space for bike parking.
        </p>

        <p className="mb-4">
          When you need garden, all you have to do is step out of the door as
          the apartment complex has what you are looking for. If you need
          amenities such as security you will be happy to note that this home
          has this & more.
        </p>

        {showMore && (
          <p className="mb-4">
            If you are looking for gifts, or just want to spoil yourself, Faber,
            Coffin Maker in bangalore and Party Mania have a wide variety of
            things that you can choose from. With PKN Cinemas, Cinepolis &
            Bangalore Film Society close by, you can catch your favourite movies
            running & never worry about missing a show.
          </p>
        )}

        <button
          onClick={() => setShowMore(!showMore)}
          className="flex items-center text-red-500 hover:text-red-600 font-medium"
        >
          {showMore ? "Show Less" : "Show More"}
          <ChevronDown
            className={`w-4 h-4 ml-1 transition-transform ${
              showMore ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      <div className="mt-4 text-right">
        <p className="text-xs text-gray-500">
          Powered By: Smart Recommendation
        </p>
      </div>
    </div>
  );
};

export default Description;
