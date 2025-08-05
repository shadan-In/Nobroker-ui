import React from 'react';
import { MapPin } from 'lucide-react';

const SimilarProperties = () => {
  const properties = [
    {
      id: 1,
      title: '2 BHK Flat In Sudhamini Residency for ...',
      location: 'behind Royal concord international school',
      distance: 'Within a km',
      rent: '₹20000',
      area: '1200 Sqft',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    },
    {
      id: 2,
      title: '2 BHK Flat In Pavan Apartments for Re...',
      location: 'Babusabalya, Near 7 Days Super Market',
      distance: 'Within a km',
      rent: '₹26000',
      area: '1100 Sqft',
      image: 'https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    },
    {
      id: 3,
      title: '2 BHK Flat In Sai Kingsdale for Rent In ...',
      location: 'CNR Layout, Coconut Grove Layout, Horamavu, Benga...',
      distance: 'Within a km',
      rent: '₹20000',
      area: '1200 Sqft',
      image: 'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    }
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-xl font-semibold text-gray-800 pb-2 border-b-2 border-red-500 inline-block mb-8">
        Similar Properties
      </h3>
      
      <div className="space-y-6">
        {properties.map((property) => (
          <div key={property.id} className="flex space-x-4 p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
            <div className="flex-shrink-0">
              <img 
                src={property.image} 
                alt={property.title}
                className="w-24 h-20 object-cover rounded-lg"
              />
            </div>
            
            <div className="flex-1">
              <h4 className="font-semibold text-gray-800 mb-2 line-clamp-1">
                {property.title}
              </h4>
              
              <div className="flex items-center text-gray-600 text-sm mb-2">
                <MapPin className="w-4 h-4 mr-1" />
                <span className="line-clamp-1">{property.location}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-red-500 text-sm font-medium">{property.distance}</span>
                <div className="text-right">
                  <div className="flex space-x-4 text-sm">
                    <div>
                      <span className="text-gray-500">Rent</span>
                      <div className="font-semibold text-gray-800">{property.rent}</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Area</span>
                      <div className="font-semibold text-gray-800">{property.area}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6">
        <button className="w-full bg-teal-600 text-white py-3 rounded-lg font-medium hover:bg-teal-700 transition-colors">
          More 2 BHK Properties for rent in Hennur Gardens
        </button>
      </div>
    </div>
  );
};

export default SimilarProperties;