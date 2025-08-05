import React from "react";
import PropertyCard from "./PropertyCard";

const PropertyList = () => {
  const properties = [
    {
      id: 1,
      title: "2 BHK Apartment In Tejas Nilaya",
      location: "Tejas Nilaya, Kalyan Nagar, Near Hennur Police Station",
      rent: 23000,
      deposit: 85000,
      sqft: 800,
      furnished: "Semi Furnished",
      image:
        "https://images.pexels.com/photos/29570237/pexels-photo-29570237.jpeg",
    },
    {
      id: 2,
      title: "1 BHK in Whitefield",
      location: "Whitefield, Bangalore",
      rent: 18000,
      deposit: 60000,
      sqft: 600,
      furnished: "Fully Furnished",
      image:
        "https://images.pexels.com/photos/271743/pexels-photo-271743.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      id: 3,
      title: "1 BHK in Whitefield",
      location: "Whitefield, Bangalore",
      rent: 18000,
      deposit: 60000,
      sqft: 600,
      furnished: "Fully Furnished",
      image:
        "https://images.pexels.com/photos/164558/pexels-photo-164558.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      id: 4,
      title: "1 BHK in Whitefield",
      location: "Whitefield, Bangalore",
      rent: 18000,
      deposit: 60000,
      sqft: 600,
      furnished: "Fully Furnished",
      image:
        "https://images.pexels.com/photos/210265/pexels-photo-210265.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
  ];

  return (
    <div className="w-3/4 space-y-6">
      {/* Breadcrumb and Sort Row */}
      <div className="bg-white p-4 border rounded shadow">
        {/* Breadcrumb and Sort By */}
        <div className="flex justify-between items-center mb-2">
          <p className="text-sm text-gray-600 truncate max-w-xs">
            Home / Bangalore / White Cloud Apartment
          </p>
          <div className="flex items-center space-x-2">
            <label className="text-sm text-gray-700">Sort By:</label>
            <select className="border text-sm p-1 rounded">
              <option>NoBroker Rank</option>
              <option>Rent Low to High</option>
            </select>
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-lg font-semibold text-gray-800">
          {properties.length.toLocaleString()} - Apartments, Flats for Rent in
          White Cloud Apartment, Bangalore Karnataka Without...
        </h2>
      </div>

      {/* Property Cards */}
      {properties.map((property) => (
        <PropertyCard key={property.id} data={property} />
      ))}
    </div>
  );
};

export default PropertyList;
