import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AdminRegister = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Check if username already exists
      const check = await axios.get(`http://localhost:5002/admins?username=${formData.username}`);
      if (check.data.length > 0) {
        alert("Username already exists!");
        return;
      }

      // Save to JSON server
      await axios.post("http://localhost:5002/admins", formData);

      alert('Registration successful! Please login.');
      navigate('/navbar/admin-login');
    } catch (error) {
      console.error(error);
      alert("Error registering admin.");
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Admin Register</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Username:</label><br />
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Password:</label><br />
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" style={{ marginTop: '10px' }}>Register</button>
      </form>
    </div>
  );
};

export default AdminRegister;
