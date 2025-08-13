import React from "react";
import { Navigate, useNavigate } from "react-router-dom";



export default function Navbar() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("acesstoken");
    navigate("./login");
  };
  return (
    <div className="bg-blue-500 shadow-md">
      <nav className="max-w-6xl mx-auto px-4 py-0.5">
        <ul className="flex items-center justify-end gap-4">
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
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-0.5 rounded font-normal transition duration-200"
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
