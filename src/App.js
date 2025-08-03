import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import EnergyExplorer from "./components/EnergyExplorer";
import AddAppliance from "./components/AddAppliance";
import Charts from "./components/Charts";
import Contact from "./components/Contact";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/energy-explorer" element={<EnergyExplorer />} />
          <Route path="/add-appliance" element={<AddAppliance />} />
          <Route path="/charts" element={<Charts />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
