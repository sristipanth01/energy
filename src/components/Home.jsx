import React from "react";
import { Link } from "react-router-dom";
import led from "../images/LED.jpeg";
import fan from "../images/ceiling fan.jpg";
import ac from "../images/ACC.png";
import fridge from "../images/fridge.jpg";
import tv from "../images/tv.jpeg";
import microwave from "../images/oven.jpeg";
import kettle from "../images/kettle.jpeg";

const Home = () => {
  const images = [led, fan, ac, fridge, tv, microwave, kettle];
  const directions = ["horizontal", "vertical", "diagonal"];

  return (
    <div className="bg-white min-h-screen font-sans">
      <section className="flex flex-col md:flex-row justify-between items-center px-6 md:px-20 py-20 bg-gray-50 relative overflow-hidden">
        <div className="w-full md:w-1/2 z-10">
          <p className="text-green-600 text-xl font-semibold mb-2">
            Smarter Energy Choices
          </p>
          <h1 className="text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Energy Explorer
          </h1>
          <p className="text-gray-600 text-lg mb-6">
            Monitor and manage your appliances’ energy consumption. Make
            informed decisions, save energy, and reduce bills effectively.
          </p>
          <Link to="/energy-explorer">
            <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full shadow-md">
              Get Started
            </button>
          </Link>
        </div>

        {/* Image Cluster Right */}
        <div className="w-full md:w-1/2 relative hidden md:block h-[350px]">
          {images.map((img, index) => {
            const direction = directions[index % directions.length];
            const top = Math.random() * 60;
            const left = Math.random() * 60;
            return (
              <img
                key={index}
                src={img}
                alt={`appliance-${index}`}
                className={`w-28 h-28 rounded-lg object-cover shadow-lg absolute animate-${direction}`}
                style={{
                  top: `${top}%`,
                  left: `${left}%`,
                  animationDuration: `${4 + Math.random() * 2}s`,
                }}
              />
            );
          })}
        </div>
      </section>

      {/* Technologies Used */}
      <section className="text-center py-14 px-6 bg-gray-100">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          Technologies Used
        </h2>
        <div className="flex flex-wrap justify-center gap-10">
          <img
            src="https://cdn.worldvectorlogo.com/logos/react-2.svg"
            alt="React"
            className="h-16"
          />
          <img
            src="https://cdn.worldvectorlogo.com/logos/tailwind-css-2.svg"
            alt="Tailwind"
            className="h-16"
          />
          <img
            src="https://cdn.worldvectorlogo.com/logos/javascript-1.svg"
            alt="JavaScript"
            className="h-16"
          />
          <img
            src="https://cdn.worldvectorlogo.com/logos/html-1.svg"
            alt="HTML"
            className="h-16"
          />
          <img
            src="https://cdn.worldvectorlogo.com/logos/css-3.svg"
            alt="CSS"
            className="h-16"
          />
        </div>
      </section>
      <footer className="bg-gray-800 text-white py-8 mt-auto">
        <div className="text-center text-sm text-gray-500 mt-4">
          © {new Date().getFullYear()} Energy Explorer. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Home;
