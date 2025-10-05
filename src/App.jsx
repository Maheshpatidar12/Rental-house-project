import React, { useState } from "react";
import Register from "./stayEasy/Register";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./stayEasy/Login";
import NavbarAdmin from "./stayEasy/NavbarAdmin";
import AdminDashboard from "./stayEasy/AdminDashboard";

const App = () => {
  const [adminUser, setAdminUser] = useState(null); // ✅ move state here

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        {/* Pass setAdminUser so Navbar can update it after login */}
        <Route
          path="/home/*"
          element={<NavbarAdmin adminUser={adminUser} setAdminUser={setAdminUser} />}
        />
        <Route
          path="/dashboard"
          element={<AdminDashboard adminUser={adminUser} />}
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
