import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Filters from "./components/Filters";
import PropertyList from "./components/PropertyList";
import PropertyDetails from "./components/PropertyDetails";

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />

        <main className="flex pt-[150px] mx-16 p-6 gap-4">
          <Routes>
            {/* Home Page Route */}
            <Route
              path="/"
              element={
                <>
                  <Filters />
                  <PropertyList />
                  {/* Sidebar */}
                  <div className="w-1/4 flex flex-col gap-4">
                    <div className="border p-4 bg-white shadow rounded-lg">
                      <h3 className="text-lg font-semibold mb-4">
                        Quick Links
                      </h3>
                      <ul className="grid gap-2 text-sm">
                        <li>
                          <a href="#" className="text-blue-600 hover:underline">
                            Explore More Properties
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-blue-600 hover:underline">
                            Contact Support
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-blue-600 hover:underline">
                            View Listings
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-blue-600 hover:underline">
                            Rent Agreement
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-blue-600 hover:underline">
                            Payment Options
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-blue-600 hover:underline">
                            Nearby Places
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </>
              }
            />

            {/* Property Details Route */}
            <Route path="/property/:id" element={<PropertyDetails />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
