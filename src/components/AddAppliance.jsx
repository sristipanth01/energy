import React, { useState } from "react";
import ledImage from "../images/LED.jpeg";

import fanImage from "../images/ceiling fan.jpg";
import acImage from "../images/ACC.png";

const predefinedAppliances = [
  {
    id: 1,
    name: "LED Bulb",
    wattage: 9,
    image: ledImage,
  },
  {
    id: 2,
    name: "Ceiling Fan",
    wattage: 75,
    image: fanImage,
  },
  {
    id: 3,
    name: "Air Conditioner",
    wattage: 1500,
    image: acImage,
  },
];

const AddAppliance = () => {
  const [tracker, setTracker] = useState([]);
  const [custom, setCustom] = useState({ name: "", wattage: "", hours: "" });

  const handleAdd = (appliance) => {
    setTracker([...tracker, { ...appliance, hours: 1 }]);
  };

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (custom.name && custom.wattage && custom.hours) {
      setTracker([
        ...tracker,
        {
          ...custom,
          wattage: parseFloat(custom.wattage),
          hours: parseFloat(custom.hours),
        },
      ]);
      setCustom({ name: "", wattage: "", hours: "" });
    }
  };

  const calculateTotalUsage = () => {
    return tracker.reduce(
      (total, item) => total + item.wattage * item.hours,
      0
    );
  };

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-center">Add Appliances</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {predefinedAppliances.map((appliance) => (
          <div
            key={appliance.id}
            className="bg-white shadow-md rounded-lg overflow-hidden"
          >
            <img
              src={appliance.image}
              alt={appliance.name}
              className="w-full h-40 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold">{appliance.name}</h3>
              <p className="text-gray-600">{appliance.wattage}W</p>
              <button
                className="mt-2 bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                onClick={() => handleAdd(appliance)}
              >
                Add to Tracker
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <h3 className="text-xl font-bold mb-2">Custom Appliance</h3>
        <form
          onSubmit={handleCustomSubmit}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white p-4 rounded shadow"
        >
          <input
            type="text"
            placeholder="Appliance Name"
            className="border p-2 rounded"
            value={custom.name}
            onChange={(e) => setCustom({ ...custom, name: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Wattage (W)"
            className="border p-2 rounded"
            value={custom.wattage}
            onChange={(e) => setCustom({ ...custom, wattage: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Hours/Day"
            className="border p-2 rounded"
            value={custom.hours}
            onChange={(e) => setCustom({ ...custom, hours: e.target.value })}
            required
          />
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 md:col-span-3"
          >
            Add Custom Appliance
          </button>
        </form>
      </div>

      <div className="mt-10">
        <h3 className="text-xl font-bold mb-2">Tracked Appliances</h3>
        <ul className="bg-white p-4 rounded shadow space-y-2">
          {tracker.length > 0 ? (
            tracker.map((item, index) => (
              <li key={index} className="flex justify-between">
                <span>
                  {item.name} ({item.wattage}W × {item.hours}h)
                </span>
                <span className="font-medium">
                  {item.wattage * item.hours} Wh/day
                </span>
              </li>
            ))
          ) : (
            <li className="text-gray-500">No appliances added yet.</li>
          )}
        </ul>

        {tracker.length > 0 && (
          <div className="mt-4 text-right font-bold text-lg">
            Total Daily Usage: {calculateTotalUsage()} Wh
          </div>
        )}
      </div>
    </div>
  );
};

export default AddAppliance;
