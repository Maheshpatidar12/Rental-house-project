import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

const AdminDashboard = ({ adminUser }) => {
  const [houses, setHouses] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (adminUser) {
      fetch(`http://localhost:5003/Houses?owner=${adminUser.username}`)
        .then(res => res.json())
        .then(data => setHouses(data))
        .catch(err => console.error("Error fetching houses:", err));
    }
  }, [adminUser]);

  if (!adminUser) return <h2>Please login first</h2>;

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure to delete?")) {
      await fetch(`http://localhost:5003/Houses/${id}`, { method: 'DELETE' });
      setHouses(houses.filter(h => h.id !== id));
    }
  };

  return (
    <div className="dashboard-container">
      <h2>Welcome, {adminUser.username} 🎉</h2>
      <button className="add-btn" onClick={() => navigate("/home/add")}>
        Add New House🏠
      </button>
      <h3>Your Houses</h3>
      {houses.length > 0 ? (
        <div className="house-grid">
          {houses.map(house => (
            <div key={house.id} className="house-card">
              <h4>{house.title}</h4>
              <p><b>Location:</b> {house.location}</p>
              <p><b>Rent:</b> ₹{house.rent}</p>
              <p>{house.description}</p>
              <div className="card-actions">
                <button className="edit-btn" onClick={() => navigate(`/home/edit/${house.id}`)}>Edit</button>
                <button className="delete-btn" onClick={() => handleDelete(house.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      ) : <p>No houses added yet.</p>}
    </div>
  );
};

export default AdminDashboard;
