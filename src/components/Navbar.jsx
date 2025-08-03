import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-blue-800 text-white px-6 py-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">Energy Explorer</h1>
        <div className="space-x-4">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "text-yellow-300" : "hover:text-yellow-300"
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/energy-explorer"
            className={({ isActive }) =>
              isActive ? "text-yellow-300" : "hover:text-yellow-300"
            }
          >
            Explorer
          </NavLink>
          <NavLink
            to="/add-appliance"
            className={({ isActive }) =>
              isActive ? "text-yellow-300" : "hover:text-yellow-300"
            }
          >
            Add Appliance
          </NavLink>
          <NavLink
            to="/charts"
            className={({ isActive }) =>
              isActive ? "text-yellow-300" : "hover:text-yellow-300"
            }
          >
            Charts
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? "text-yellow-300" : "hover:text-yellow-300"
            }
          >
            Contact
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
