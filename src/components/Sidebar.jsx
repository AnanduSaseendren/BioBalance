import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    // 👉 Clear auth data (if stored in localStorage or cookies)
    localStorage.removeItem("token"); 
    localStorage.removeItem("user");

    // 👉 Redirect to login page
    navigate("/login");
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 bg-emerald-600 text-white px-3 py-2 rounded-lg"
        onClick={() => setIsOpen(!isOpen)}
      >
        ☰
      </button>

      {/* Sidebar */}
      <div
        className={`fixed md:static top-0 left-0 h-screen w-64 bg-emerald-700 text-white flex flex-col transform transition-transform duration-300 z-40
        ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      >
        {/* Brand */}
        <div className="p-6 border-b border-emerald-600">
          <h1 className="text-2xl font-bold">🌱 BioBalance</h1>
        </div>

        {/* Links */}
        <div className="flex-1 p-6 space-y-4 overflow-y-auto">
          <NavLink
            to="/dashboard/daily-activities"
            className={({ isActive }) =>
              `block px-4 py-2 rounded-lg transition hover:bg-emerald-800 ${
                isActive ? "bg-emerald-900" : ""
              }`
            }
            onClick={() => setIsOpen(false)}
          >
            📅 Daily Activities
          </NavLink>

          <NavLink
            to="/dashboard/workout-plans"
            className={({ isActive }) =>
              `block px-4 py-2 rounded-lg transition hover:bg-emerald-800 ${
                isActive ? "bg-emerald-900" : ""
              }`
            }
            onClick={() => setIsOpen(false)}
          >
            🏋️ Workout Plans
          </NavLink>

          <NavLink
            to="/dashboard/diet-plans"
            className={({ isActive }) =>
              `block px-4 py-2 rounded-lg transition hover:bg-emerald-800 ${
                isActive ? "bg-emerald-900" : ""
              }`
            }
            onClick={() => setIsOpen(false)}
          >
            🥗 Diet Plans
          </NavLink>
        </div>

        {/* Logout */}
        <div className="p-6 border-t border-emerald-600">
          <button
            onClick={handleLogout}
            className="w-full bg-red-600 py-2 px-4 rounded-lg hover:bg-red-700 transition"
          >
            🚪 Logout
          </button>
        </div>
      </div>
    </>
  );
}
