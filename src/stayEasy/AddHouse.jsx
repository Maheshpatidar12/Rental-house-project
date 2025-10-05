import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // ✅ import
import styles from "./addHouse.module.css";

const AddHouse = ({ adminUser }) => {
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    rent: "",
    description: "",
    images: [],
    ownerName: "",
    ownerPhone: "",
    ownerEmail: ""
  });

  const [previews, setPreviews] = useState([]);
  const navigate = useNavigate(); // ✅ hook for navigation

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    const imagePreviews = [];
    const base64Images = [];

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        base64Images.push(reader.result);
        imagePreviews.push(reader.result);
        if (base64Images.length === files.length) {
          setFormData({ ...formData, images: base64Images });
          setPreviews(imagePreviews);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const houseData = {
      ...formData,
      owner: adminUser?.username || "unknown"
    };

    try {
      await axios.post("http://localhost:5003/Houses", houseData);
      alert("House added successfully!");

      // ✅ Navigate to Home page after success
      navigate("/home");
    } catch (error) {
      console.error("Error adding house:", error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Add New House</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          type="text"
          name="title"
          placeholder="House Title"
          value={formData.title}
          onChange={handleChange}
          className={styles.input}
          required
        />
        <input
          type="text"
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          className={styles.input}
          required
        />
        <input
          type="number"
          name="rent"
          placeholder="Rent"
          value={formData.rent}
          onChange={handleChange}
          className={styles.input}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          className={styles.textarea}
          required
        />

        <h3 className={styles.subHeading}>Owner Details</h3>
        <input
          type="text"
          name="ownerName"
          placeholder="Owner Name"
          value={formData.ownerName}
          onChange={handleChange}
          className={styles.input}
          required
        />
        <input
          type="tel"
          name="ownerPhone"
          placeholder="Owner Phone"
          value={formData.ownerPhone}
          onChange={handleChange}
          className={styles.input}
          required
        />
        <input
          type="email"
          name="ownerEmail"
          placeholder="Owner Email"
          value={formData.ownerEmail}
          onChange={handleChange}
          className={styles.input}
          required
        />

        <h3 className={styles.subHeading}>House Images</h3>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleImageChange}
          className={styles.input}
        />

        <div className={styles.previewContainer}>
          {previews.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`Preview ${index}`}
              className={styles.previewImage}
            />
          ))}
        </div>

        <button type="submit" className={styles.button}>
          Add House
        </button>
      </form>
    </div>
  );
};

export default AddHouse;
