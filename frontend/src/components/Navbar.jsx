// src/components/Navbar.jsx
import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="bg-indigo-600 text-white flex justify-between p-4 items-center">
      <div className="font-bold text-xl">SastaFlipkart</div>
      {user && (
        <div className="flex items-center space-x-4">
          <Link to="/products" className="hover:underline">
            Products
          </Link>
          <span>{user.fullname}</span>
          <button
            onClick={handleLogout}
            className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
