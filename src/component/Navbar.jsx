import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("acesstoken");
    navigate("./login");
  };

  return (
    <div className="bg-blue-500 shadow-md">
      <nav className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between">
        {/* Logo / Brand */}
        <h1 className="text-white text-lg font-bold">IRIS</h1>

        {/* Hamburger Button (Mobile) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white focus:outline-none"
        >
          ☰
        </button>

        {/* Menu */}
        <ul
          className={`flex flex-col md:flex-row md:items-center gap-4 md:gap-6 absolute md:static bg-blue-500 w-full md:w-auto left-0 top-12 p-4 md:p-0 transition-all duration-300 ${
            isOpen ? "block" : "hidden md:flex"
          }`}
        >
          <li>
            <button
              onClick={() => navigate("./about")}
              className="text-white hover:text-yellow-300 font-medium transition duration-200"
            >
              About
            </button>
          </li>
          <li>
            <button
              onClick={() => navigate("./dashboard")}
              className="text-white hover:text-yellow-300 font-medium transition duration-200"
            >
              Dashboard
            </button>
          </li>
          <li>
            <button
              onClick={() => navigate("./team")}
              className="text-white hover:text-yellow-300 font-medium transition duration-200"
            >
              Team
            </button>
          </li>
          <li>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded font-normal transition duration-200"
            >
              Logout
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
}

// const { openModal } = useModal();

// const handleLogout = () => {
// openModal({
//   title: "confirm logout",
//   message: "are you sure want to Logout?",
//   onConfirm: () => {
//     const token = localStorage.getItem("acesstoken");
//     if (token) {
//       localStorage.removeItem("acesstoken");
//       navigate("/");
//     }
//   },
// });
// };
