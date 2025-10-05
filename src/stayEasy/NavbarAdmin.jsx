import React, { useState, useEffect } from "react";
import AddHouse from "./AddHouse";
import EditHouse from "./EditHouse";
import EasyStayLogo from "../assets/StayEasy_logo.png";
import { Link, Routes, Route, useNavigate } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Help from "./Help";
import Contact from "./Contact";
import "./NavbarAdmin.css";

const NavbarAdmin = ({ adminUser, setAdminUser }) => {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [houses, setHouses] = useState([]);
  const navigate = useNavigate();

  // ✅ Fetch logged-in admin’s houses
  useEffect(() => {
    if (isAdminLoggedIn && adminUser) {
      fetch(`http://localhost:5003/Houses?owner=${adminUser.username}`)
        .then((res) => res.json())
        .then((data) => setHouses(data))
        .catch((err) => console.error("Error fetching houses:", err));
    }
  }, [isAdminLoggedIn, adminUser]);

  // ✅ Delete house
  const handleDeleteHouse = async (id) => {
    if (window.confirm("Are you sure you want to delete this house?")) {
      try {
        await fetch(`http://localhost:5003/Houses/${id}`, { method: "DELETE" });
        setHouses(houses.filter((house) => house.id !== id));
        alert("House deleted successfully!");
      } catch (error) {
        console.error("Error deleting house:", error);
      }
    }
  };

  // ✅ Admin Register
  const handleAdminRegister = async () => {
    const username = prompt("Enter new admin username:");
    const password = prompt("Enter new admin password:");

    if (!username || !password) {
      alert("Username and password are required!");
      return;
    }

    try {
      const res = await fetch(
        `http://localhost:5002/admins?username=${username}`
      );
      const existingUser = await res.json();

      if (existingUser.length > 0) {
        alert("Username already exists!");
        return;
      }

      await fetch("http://localhost:5002/admins", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      alert("Admin registered successfully!");
    } catch (error) {
      console.error("Error registering admin:", error);
    }
  };

  // ✅ Admin Login
  const handleAdminLogin = async () => {
    const username = prompt("Enter admin username:");
    const password = prompt("Enter admin password:");

    try {
      const res = await fetch(
        `http://localhost:5002/admins?username=${username}&password=${password}`
      );
      const data = await res.json();

      if (data.length > 0) {
        setIsAdminLoggedIn(true);
        setAdminUser(data[0]); // ✅ update App state
        alert("Login successful!");
        navigate("/dashboard"); // ✅ go to dashboard after login
      } else {
        alert("Invalid credentials!");
      }
    } catch (error) {
      console.error("Error logging in:", error);
    }
  };

  return (
    <div>
      <nav className="navbar">
        <Link to="/home/">
          <img src={EasyStayLogo} alt="EasyStay Logo" className="logo" />
        </Link>

        <div className="nav-links">
          <Link to="/home/" className="nav-link">Home</Link>
          <Link to="/home/about" className="nav-link">About</Link>
          <Link to="/home/help" className="nav-link">Help</Link>
          <Link to="/home/contact" className="nav-link">Contact</Link>

          {/* Admin Menu */}
          <div className="admin-dropdown">
            <button
              onClick={() => setShowDropdown((prev) => !prev)}
              className="nav-link admin-btn"
            >
              Admin ▼
            </button>
            {showDropdown && (
              <div className="dropdown-menu">
                {isAdminLoggedIn ? (
                  <>
                    <button
                      className="add-btn"
                      onClick={() => navigate("/home/add")}
                    >
                      Add House
                    </button>

                    {houses.map((house) => (
                      <div key={house.id} className="house-actions">
                        <span>{house.title}</span>
                        <button
                          className="edit-btn"
                          onClick={() => navigate(`/home/edit/${house.id}`)}
                        >
                          Edit
                        </button>
                        <button
                          className="delete-btn"
                          onClick={() => handleDeleteHouse(house.id)}
                        >
                          Delete
                        </button>
                      </div>
                    ))}
                  </>
                ) : (
                  <>
                    <button onClick={handleAdminRegister}>Register</button>
                    <button onClick={handleAdminLogin}>Login</button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </nav>

      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/help" element={<Help />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/add" element={<AddHouse adminUser={adminUser} />} />
          <Route path="/edit/:id" element={<EditHouse />} />
        </Routes>
      </div>
    </div>
  );
};

export default NavbarAdmin;
