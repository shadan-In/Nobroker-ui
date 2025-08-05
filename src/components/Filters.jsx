import React from "react";

const Filters = () => {
  return (
    <div className="w-1/4 bg-white p-4 rounded shadow h-[70vh] overflow-y-scroll sticky top-0 ">
      <h2 className="font-semibold text-lg mb-4">Filters</h2>

      {/* BHK Type */}
      <div className="mb-4">
        <h3 className="text-sm font-medium mb-2">BHK Type</h3>
        <div className="flex flex-wrap gap-2">
          {["1 RK", "1 BHK", "2 BHK", "3 BHK", "4 BHK", "4+ BHK"].map((bhk) => (
            <button
              key={bhk}
              className="px-3 py-1 border rounded text-sm hover:bg-gray-100"
            >
              {bhk}
            </button>
          ))}
        </div>
      </div>

      {/* Rent Range */}
      <div className="mb-4">
        <h3 className="text-sm font-medium mb-2">Rent Range (₹)</h3>
        <input
          type="range"
          min={0}
          max={500000}
          step={5000}
          className="w-full"
        />
      </div>

      {/* Availability */}
      <div className="mb-4">
        <h3 className="text-sm font-medium mb-2">Availability</h3>
        <div className="space-y-2 text-sm">
          {[
            "Immediate",
            "Within 15 Days",
            "Within 30 Days",
            "After 30 Days",
          ].map((label) => (
            <label key={label} className="block">
              <input type="radio" name="availability" className="mr-1" />{" "}
              {label}
            </label>
          ))}
        </div>
      </div>

      {/* Furnishing */}
      <div className="mb-4">
        <h3 className="text-sm font-medium mb-2">Furnishing</h3>
        <div className="space-y-2 text-sm">
          {["Fully Furnished", "Semi Furnished", "Unfurnished"].map((item) => (
            <label key={item} className="block">
              <input type="checkbox" className="mr-1" /> {item}
            </label>
          ))}
        </div>
      </div>

      {/* Property Type */}
      <div className="mb-4">
        <h3 className="text-sm font-medium mb-2">Property Type</h3>
        <div className="space-y-2 text-sm">
          {["Apartment", "Independent House", "Studio", "Villa"].map((type) => (
            <label key={type} className="block">
              <input type="checkbox" className="mr-1" /> {type}
            </label>
          ))}
        </div>
      </div>

      {/* Preferred Tenants */}
      <div className="mb-4">
        <h3 className="text-sm font-medium mb-2">Preferred Tenants</h3>
        <div className="space-y-2 text-sm">
          {["Family", "Bachelor", "Any"].map((tenant) => (
            <label key={tenant} className="block">
              <input type="radio" name="tenants" className="mr-1" /> {tenant}
            </label>
          ))}
        </div>
      </div>

      {/* Bathrooms */}
      <div className="mb-4">
        <h3 className="text-sm font-medium mb-2">Bathrooms</h3>
        <div className="flex gap-2 flex-wrap">
          {[1, 2, 3, 4].map((b) => (
            <button
              key={b}
              className="px-3 py-1 border rounded text-sm hover:bg-gray-100"
            >
              {b}+
            </button>
          ))}
        </div>
      </div>

      {/* Parking */}
      <div className="mb-4">
        <h3 className="text-sm font-medium mb-2">Parking</h3>
        <div className="space-y-2 text-sm">
          {["Bike", "Car", "Both", "None"].map((option) => (
            <label key={option} className="block">
              <input type="checkbox" className="mr-1" /> {option}
            </label>
          ))}
        </div>
      </div>

      {/* Posted By */}
      <div className="mb-4">
        <h3 className="text-sm font-medium mb-2">Posted By</h3>
        <div className="space-y-2 text-sm">
          {["Owner", "Dealer", "Builder"].map((poster) => (
            <label key={poster} className="block">
              <input type="checkbox" className="mr-1" /> {poster}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Filters;
