import React from "react";
import { useParams } from "react-router-dom";
import { Home } from "lucide-react";
import properties from "../data";
import PropertyOverview from "./PropertyOverview";
import ActivityStats from "./ActivityStats";
import RentTrend from "./RentTrend";
import NoBrokerServices from "./NoBrokerServices";
import Description from "./Description";
import Amenities from "./Amenities";
import SimilarProperties from "./SimilarProperties";

const PropertyDetails = () => {
  const { id } = useParams();
  const property = properties.find((p) => p.id === parseInt(id));

  if (!property) {
    return (
      <div className="p-10 text-red-600 text-center">Property not found.</div>
    );
  }

  return (
    <div className="px-0 py-0 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between px-16 py-4 bg-white border-b shadow">
        <div className="flex items-center gap-4">
          <Home />
          <div>
            <h1 className="text-xl font-bold text-gray-800">
              {property.title}
            </h1>
            <p className="text-gray-600 text-sm">{property.location}</p>
          </div>
        </div>
        <div className="flex items-center gap-6 text-sm">
          <div className="flex items-center">
            <div className="text-center">
              <p className="text-gray-600">Rent</p>
              <p className="font-semibold">
                ₹{property.rent.toLocaleString()}{" "}
                <span className="text-gray-500 text-xs">Included</span>
              </p>
            </div>
            <div className="h-8 w-px bg-gray-300 mx-4"></div>{" "}
            {/* Vertical divider */}
            <div className="text-center">
              <p className="text-gray-600">Sq.Ft</p>
              <p className="font-semibold">{property.sqft}</p>
            </div>
            <div className="h-8 w-px bg-gray-300 mx-4"></div>{" "}
            {/* Vertical divider */}
            <div className="text-center">
              <p className="text-gray-600">Deposit</p>
              <p className="font-semibold">
                ₹{property.deposit.toLocaleString()}
              </p>
            </div>
            <div className="h-8 w-px bg-gray-300 mx-4"></div>{" "}
            {/* Vertical divider */}
            <button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
              Apply Loan
            </button>
          </div>
        </div>
      </div>

      {/* Location */}
      <p className="text-gray-600 mb-2 ">{property.location}</p>

      {/* Image Gallery + Info Box */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="col-span-2 grid grid-cols-2 gap-2 relative">
          {property.images.slice(0, 4).map((src, index) => (
            <img
              key={index}
              src={src}
              alt={`Property Image ${index + 1}`}
              className="w-full h-[200px] object-cover rounded"
            />
          ))}
          {property.images.length > 4 && (
            <span className="absolute bottom-2 right-2 bg-black/60 text-white px-2 py-0.5 text-sm rounded">
              +{property.images.length - 4}
            </span>
          )}
        </div>

        <div className="bg-white rounded shadow p-4">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-gray-500">No. of Bedroom</p>
              <p className="font-semibold">{property.bedrooms} Bedroom</p>
            </div>
            <div>
              <p className="text-gray-500">Property Type</p>
              <p className="font-semibold">{property.propertyType}</p>
            </div>
            <div>
              <p className="text-gray-500">Preferred Tenant</p>
              <p className="font-semibold">{property.tenant}</p>
            </div>
            <div>
              <p className="text-gray-500">Possession</p>
              <p className="font-semibold">{property.possession}</p>
            </div>
            <div>
              <p className="text-gray-500">Parking</p>
              <p className="font-semibold">NA</p>{" "}
              {/* Assuming no parking data, adjust if needed */}
            </div>
            <div>
              <p className="text-gray-500">Age of Building</p>
              <p className="font-semibold">{property.age}</p>
            </div>
            <div>
              <p className="text-gray-500">Balcony</p>
              <p className="font-semibold">NA</p>{" "}
              {/* Assuming no balcony data, adjust if needed */}
            </div>
            <div>
              <p className="text-gray-500">Posted On</p>
              <p className="font-semibold">{property.postedOn}</p>
            </div>
          </div>
          <div className="flex gap-4 mt-4 ">
            <button className="flex-1 bg-red-500 text-white py-2 rounded hover:bg-red-600">
              Contact
            </button>
            <button className="flex-1 bg-red-500 text-white py-2 rounded hover:bg-red-600">
              Schedule Visit
            </button>
          </div>
          <div className="mt-4 p-2 border border-gray-200 rounded-lg">
            <p className="text-gray-600 text-sm">
              Report what was not correct in this property
            </p>
            <div className="flex gap-2 mt-2">
              <button className="border border-gray-300 px-2 py-1 rounded-lg text-sm">
                Listed by Broker
              </button>
              <button className="border border-gray-300 px-2 py-1 rounded-lg text-sm">
                Rented Out
              </button>
              <button className="border border-gray-300 px-2 py-1 rounded-lg text-sm">
                Wrong Info
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Nearby */}
      <div className="mt-6 bg-white rounded shadow p-1">
        <h3 className="text-lg font-semibold mb-2">Nearby:</h3>
        <ul className="flex flex-wrap gap-4 text-sm text-blue-600 underline">
          {property.nearby
            ? property.nearby.map((place, index) => (
                <li key={index}>{place}</li>
              ))
            : null}
        </ul>
      </div>

      <div className="grid grid-cols-1 mt-4 lg:grid-cols-3 gap-8">
        {/* Left Column - Main Content */}
        <div className="lg:col-span-2 space-y-8">
          <PropertyOverview />
          <NoBrokerServices />
          <Description />
          <Amenities />
        </div>

        {/* Right Column - Sidebar */}
        <div className="space-y-8">
          <ActivityStats />
          <RentTrend />
          <SimilarProperties />
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
