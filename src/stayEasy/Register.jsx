import React, { useState } from 'react';
import EasyStayLogo from '../assets/StayEasy_logo.png'
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // ✅ import navigation hook
import './register.css';

const Register = () => {
  const navigate = useNavigate(); // ✅ initialize

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const check = await axios.get(`http://localhost:5001/user?email=${formData.email}`);
    if (check.data.length > 0) {
      setMessage("Email already registered.");
      return;
    }

    await axios.post("http://localhost:5001/user", formData);
    setMessage("Registration successful!");
    setFormData({ name: '', email: '', password: '' });
  };

  const goToLogin = () => {
    navigate('/login'); // ✅ navigate to Login page
  };

  return (
    <div className="register-container">
      <div className='reg_logo'>
        <img src={EasyStayLogo} className='logo' alt="" />
        <h2>Register</h2>
      </div>
      <form className="register-form" onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <button type="submit">Register</button>
      </form>

      <p className="register-message">{message}</p>

      <button onClick={goToLogin} className="login-button">Already have an account? Login</button>

    </div>
  );
};

export default Register;
