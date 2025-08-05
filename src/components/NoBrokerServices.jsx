import React from "react";
import { Package, FileText, Paintbrush, Sparkles, Wrench } from "lucide-react";

const NoBrokerServices = () => {
  const services = [
    {
      icon: Package,
      title: "Packers",
      subtitle: "and Movers",
      isNew: false,
    },
    {
      icon: FileText,
      title: "Create",
      subtitle: "Agreement",
      isNew: false,
    },
    {
      icon: Paintbrush,
      title: "Painting",
      subtitle: "",
      isNew: false,
    },
    {
      icon: Sparkles,
      title: "Cleaning",
      subtitle: "",
      isNew: false,
    },
    {
      icon: Wrench,
      title: "Home",
      subtitle: "Repairs",
      isNew: true,
    },
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-xl font-semibold text-gray-800 mb-8">
        NoBroker Services
      </h3>

      <div className="grid grid-cols-5 gap-6">
        {services.map((service, index) => (
          <div key={index} className="text-center relative">
            {service.isNew && (
              <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                NEW
              </div>
            )}
            <div className="w-16 h-16 mx-auto mb-3 bg-orange-50 rounded-lg flex items-center justify-center">
              <service.icon className="w-8 h-8 text-orange-500" />
            </div>
            <h4 className="font-medium text-gray-800 text-sm">
              {service.title}
            </h4>
            {service.subtitle && (
              <p className="text-gray-600 text-sm">{service.subtitle}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default NoBrokerServices;
