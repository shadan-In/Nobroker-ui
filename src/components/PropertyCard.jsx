import React from "react";
import { Link } from "react-router-dom";
import { Heart, Flag } from "lucide-react";

const PropertyCard = ({ data }) => {
  const { title, location, rent, deposit, sqft, furnished, image } = data;

  return (
    <div className="bg-white border rounded shadow overflow-hidden">
      {/* Header */}
      <div className="bg-gray-50 p-4 border-b">
        <h3 className="text-lg font-semibold text-gray-800">
          <Link
            to={`/property/${data.id}`}
            className="text-black-400 hover:underline"
          >
            {title}
          </Link>
        </h3>

        <p className="text-sm text-gray-600">
          {location}
          <span className="text-blue-600 ml-2 cursor-pointer underline">
            Explore Nearby
          </span>
        </p>
      </div>

      {/* Rent, Deposit, Sqft */}
      <div className="grid grid-cols-3 text-center text-sm border-b divide-x">
        <div className="p-3">
          <p className="text-gray-500">Rent</p>
          <p className="font-bold text-lg text-gray-800">
            ₹ {rent.toLocaleString()}{" "}
            <span className="text-xs font-normal text-gray-500">
              + Included
            </span>
          </p>
        </div>
        <div className="p-3">
          <p className="text-gray-500">Deposit</p>
          <p className="font-bold text-lg text-gray-800">
            ₹ {deposit.toLocaleString()}
          </p>
        </div>
        <div className="p-3">
          <p className="text-gray-500">Builtup</p>
          <p className="font-bold text-lg text-gray-800">{sqft} sqft</p>
        </div>
      </div>

      {/* Middle Section: Image + Features + CTA buttons */}
      <div className="flex flex-col md:flex-row p-4 gap-4">
        {/* Image */}
        <div className="relative w-full md:w-[450px] h-[180px]">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover rounded"
          />
          <span className="absolute bottom-2 left-2 bg-green-600 text-white text-xs font-semibold px-2 py-0.5 rounded">
            ✅ Negotiable Rent
          </span>
        </div>

        {/* Details + CTA aligned beside image */}
        <div className="flex flex-col justify-between w-4/5">
          {/* Features */}
          <div className="grid grid-cols-2 md:grid-cols-2 gap-4 text-sm border p-3 rounded">
            <div>
              <p className="text-gray-500">Furnishing</p>
              <p className="font-semibold text-gray-700">{furnished}</p>
            </div>
            <div>
              <p className="text-gray-500">Apartment Type</p>
              <p className="font-semibold text-gray-700">2 BHK</p>
            </div>
            <div>
              <p className="text-gray-500">Preferred Tenants</p>
              <p className="font-semibold text-gray-700">All</p>
            </div>
            <div>
              <p className="text-gray-500">Available From</p>
              <p className="font-semibold text-gray-700">Ready to Move</p>
            </div>
          </div>

          {/* CTA Buttons aligned right of image */}
          <div className="flex justify-between items-center gap-2 mt-4">
            <button className="bg-red-500 hover:bg-red-600 text-white text-lg px-20 py-1.5 rounded">
              Get Owner Details
            </button>
            <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Heart className="w-5 h-5 text-gray-600" />
            </button>
            <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Flag className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t bg-gray-50 text-sm text-green-700 font-medium">
        🏠 Property tour at <span className="font-bold">02:30 PM Tomorrow</span>
      </div>
    </div>
  );
};

export default PropertyCard;
