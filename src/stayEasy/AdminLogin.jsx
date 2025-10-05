// import React, { useState } from 'react';
// import AddHouse from './AddHouse';
// import EasyStayLogo from '../assets/StayEasy_logo.png';
// import { Link, Routes, Route, useNavigate } from 'react-router-dom';
// import Home from './Home';
// import About from './About';
// import Help from './Help';
// import Contact from './Contact';
// import axios from 'axios';
// import './NavbarEasyStay.css';

// const AdminLogin = () => {
//   const [isAdmin, setIsAdmin] = useState(false);
//   const [showDropdown, setShowDropdown] = useState(false);
//   const [loginForm, setLoginForm] = useState({ username: '', password: '' });
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       // Check JSON Server for admin credentials
//       const res = await axios.get(
//         `http://localhost:5002/admins?username=${loginForm.username}&password=${loginForm.password}`
//       );

//       if (res.data.length > 0) {
//         setIsAdmin(true);
//         setLoginForm({ username: '', password: '' });

//         // ✅ Navigate to AddHouse page or a Dashboard
//         navigate('/navbar/add'); 
//       } else {
//         alert("Invalid credentials");
//       }
//     } catch (err) {
//       console.error(err);
//       alert("Error connecting to server");
//     }
//   };

//   const handleAddHouse = () => {
//     setShowDropdown(false);
//     navigate('/navbar/add');
//   };

//   return (
//     <div>
//       <nav className="navbar">
//         <Link to="/navbar/">
//           <img src={EasyStayLogo} alt="EasyStay Logo" className="logo" />
//         </Link>

//         <div className="nav-links">
//           <Link to="/navbar/" className="nav-link">Home</Link>
//           <Link to="/navbar/about" className="nav-link">About</Link>
//           <Link to="/navbar/help" className="nav-link">Help</Link>
//           <Link to="/navbar/contact" className="nav-link">Contact</Link>

//           {/* If admin logged in */}
//           {isAdmin ? (
//             <div className="admin-dropdown">
//               <button 
//                 className="admin-btn" 
//                 onClick={() => setShowDropdown(!showDropdown)}
//               >
//                 Admin Menu ⬇
//               </button>
//               {showDropdown && (
//                 <ul className="dropdown-menu">
//                   <li onClick={handleAddHouse}>➕ Add House</li>
//                   <li>✏️ Edit House</li>
//                   <li>🗑️ Delete House</li>
//                 </ul>
//               )}
//             </div>
//           ) : (
//             // Login form
//             <form className="admin-login" onSubmit={handleLogin}>
//               <input 
//                 type="text" 
//                 placeholder="Username" 
//                 value={loginForm.username}
//                 onChange={(e) => setLoginForm({...loginForm, username: e.target.value})}
//               />
//               <input 
//                 type="password" 
//                 placeholder="Password" 
//                 value={loginForm.password}
//                 onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
//               />
//               <button type="submit">Login</button>
//             </form>
//           )}
//         </div>
//       </nav>

//       {/* Page Routes */}
//       <div className="content">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/help" element={<Help />} />
//           <Route path="/contact" element={<Contact />} />
//           <Route path="/add" element={<AddHouse />} />
//         </Routes>
//       </div>
//     </div>
//   );
// };

// export default AdminLogin;

















// 





















// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const AdminLogin = () => {
//   const [credentials, setCredentials] = useState({ username: "", password: "" });
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setCredentials({ ...credentials, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const savedCreds = JSON.parse(localStorage.getItem("adminCredentials"));

//     if (
//       savedCreds &&
//       credentials.username === savedCreds.username &&
//       credentials.password === savedCreds.password
//     ) {
//       alert("Login successful!");
//       navigate("/admin-dashboard"); // ✅ go to new page
//     } else {
//       alert("Invalid credentials. Please register first.");
//     }
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Admin Login</h2>
//       <form onSubmit={handleSubmit}>
//         <div>
//           <label>Username:</label>
//           <br />
//           <input
//             type="text"
//             name="username"
//             value={credentials.username}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div>
//           <label>Password:</label>
//           <br />
//           <input
//             type="password"
//             name="password"
//             value={credentials.password}
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <button type="submit" style={{ marginTop: "10px" }}>
//           Login
//         </button>
//       </form>
//     </div>
//   );
// };

// export default AdminLogin;
