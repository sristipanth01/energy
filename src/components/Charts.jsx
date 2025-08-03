import React, { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Charts = () => {
  const [appliances, setAppliances] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("appliances");
    if (stored) {
      setAppliances(JSON.parse(stored));
    }
  }, []);

  const data = {
    labels: appliances.map((item) => item.name),
    datasets: [
      {
        label: "Daily Usage (kWh)",
        data: appliances.map(
          (item) => (item.wattage * item.hoursPerDay) / 1000
        ),
        backgroundColor: "#4ade80",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "Energy Usage Per Day by Appliance",
      },
    },
  };

  return (
    <div className="px-4 py-8">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Energy Usage Chart
      </h2>
      {appliances.length > 0 ? (
        <div className="w-full md:w-3/4 mx-auto">
          <Bar data={data} options={options} />
        </div>
      ) : (
        <p className="text-center text-gray-600">No appliances added yet.</p>
      )}
    </div>
  );
};

export default Charts;
