import React, { useState } from "react";

export default function Navbar() {
  const [openType, setOpenType] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);
  const [activeSearchType, setActiveSearchType] = useState("location");
  const [viewType, setViewType] = useState("list");

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white shadow">
      {/* ── Top Bar ───────────────────────────────────────────── */}
      <div className="flex justify-between items-center px-6 py-3 border-b">
        {/* Left: Logo + Type dropdown */}
        <div className="flex items-center gap-4">
          {/* Simple logo mock */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-white font-bold">
              %
            </div>
            <div className="text-2xl font-bold">
              <span className="text-red-600">NO</span>
              <span>BROKER</span>
            </div>
          </div>

          <div className="relative">
            <button
              onClick={() => setOpenType((v) => !v)}
              className="text-sm font-medium flex items-center gap-1"
            >
              Rent <span>▾</span>
            </button>

            {openType && (
              <ul className="absolute z-50 mt-2 w-44 bg-white border rounded shadow">
                {["Rent", "Buy", "Plots", "Land", "Commercial"].map((item) => (
                  <li
                    key={item}
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Right: actions */}
        <div className="flex items-center gap-3">
          <button className="border px-3 py-1 rounded text-sm flex items-center gap-2">
            🧾 <span>Pay Rent</span>
          </button>

          <button className="bg-teal-600 text-white px-4 py-1 rounded text-sm">
            Post Your Property
          </button>

          <button className="text-sm">Sign up</button>
          <button className="text-sm">Log in</button>

          <button aria-label="favorites" className="text-xl">
            🤍
          </button>

          {/* Menu dropdown */}
          <div className="relative">
            <button
              onClick={() => setOpenMenu((v) => !v)}
              className="flex items-center gap-1 text-sm"
            >
              ☰ <span>Menu</span>
            </button>
            {openMenu && (
              <ul className="absolute right-0 z-50 mt-2 w-48 bg-white border rounded shadow">
                {["Help", "Settings", "Contact", "About"].map((i) => (
                  <li
                    key={i}
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  >
                    {i}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* ── Bottom Bar (Search) ──────────────────────────────── */}
      <div className="flex justify-between items-center px-6 py-3 bg-gray-50">
        {/* Left: Search chips + input + buttons */}
        <div className="flex items-center gap-2 border p-2 rounded w-1/2 bg-white">
          <span className="px-3 py-1 rounded-full text-sm bg-gray-200">
            White Cloud … ✕
          </span>

          <input
            className="flex-grow outline-none text-sm"
            placeholder="Add more..."
          />

          <div className="flex gap-1 bg-gray-100 rounded p-1">
            <button
              onClick={() => setActiveSearchType("location")}
              className={`px-3 py-1 rounded text-xs font-medium ${
                activeSearchType === "location"
                  ? "bg-rose-500 text-white"
                  : "bg-gray-100 text-gray-700"
              }`}
            >
              Location
            </button>
            <button
              onClick={() => setActiveSearchType("metro")}
              className={`px-3 py-1 rounded text-xs font-medium ${
                activeSearchType === "metro"
                  ? "bg-rose-500 text-white"
                  : "bg-gray-100 text-gray-700"
              }`}
            >
              Metro
            </button>
          </div>

          <button className="ml-2 px-4 py-1 rounded text-sm bg-rose-600 text-white font-semibold">
            Search
          </button>

          <button className="ml-2 text-sm underline">Save Search</button>
        </div>

        {/* Right: view toggle */}
        <div className="flex gap-2 bg-gray-100 rounded-full px-1 py-1">
          <button
            onClick={() => setViewType("list")}
            className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${
              viewType === "list"
                ? "bg-teal-600 text-white"
                : "text-teal-600 bg-gray-100"
            }`}
          >
            ≣ List
          </button>
          <button
            onClick={() => setViewType("map")}
            className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${
              viewType === "map"
                ? "bg-teal-600 text-white"
                : "text-teal-600 bg-gray-100"
            }`}
          >
            ⌖ Map
          </button>
        </div>
      </div>
    </header>
  );
}
