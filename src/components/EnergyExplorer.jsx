import React from "react";
import { useNavigate } from "react-router-dom";
import led from "../images/LED.jpeg";
import fan from "../images/ceiling fan.jpg";
import ac from "../images/ACC.png";

const EnergyExplorer = () => {
  const navigate = useNavigate();

  const appliances = [
    {
      id: 1,
      name: "LED Bulb",
      description: "Highly energy-efficient light source consuming only 9W.",
      image: led,
      usage: "Estimated 1-3 hours/day",
    },
    {
      id: 2,
      name: "Ceiling Fan",
      description: "Common fan consuming around 75W. Ideal for summer cooling.",
      image: fan,
      usage: "Estimated 6-10 hours/day",
    },
    {
      id: 3,
      name: "Air Conditioner",
      description: "Heavy-duty cooling appliance using 1500W.",
      image: ac,
      usage: "Estimated 4-8 hours/day in summer",
    },
  ];

  const handleExplore = (applianceName) => {
    navigate("/add-appliance", { state: { appliance: applianceName } });
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-4xl font-bold text-center text-green-600 mb-4">
        Welcome to Energy Explorer
      </h1>
      <p className="text-center text-gray-700 mb-10 text-lg">
        Discover how your daily appliances impact energy usage. Compare their
        power consumption, understand usage patterns, and make smarter choices
        to reduce your electricity bills.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {appliances.map((appliance) => (
          <div
            key={appliance.id}
            className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition duration-300"
          >
            <img
              src={appliance.image}
              alt={appliance.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-1">{appliance.name}</h2>
              <p className="text-gray-600 mb-2">{appliance.description}</p>
              <p className="text-sm text-gray-500 mb-4">{appliance.usage}</p>
              <button
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
                onClick={() => handleExplore(appliance.name)}
              >
                Explore Appliance
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-gray-100 p-6 rounded-lg">
        <h3 className="text-2xl font-bold mb-4 text-gray-800">
          Why Track Your Energy Usage?
        </h3>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>Helps reduce monthly electricity costs.</li>
          <li>Identifies power-hungry appliances.</li>
          <li>Supports sustainability by reducing energy waste.</li>
          <li>Encourages informed appliance purchases.</li>
        </ul>
      </div>
    </div>
  );
};

export default EnergyExplorer;
