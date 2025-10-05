import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import styles from './addHouse.module.css';

const EditHouse = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    location: '',
    rent: '',
    description: '',
    images: [],
    ownerName: '',
    ownerPhone: '',
    ownerEmail: ''
  });

  const [previews, setPreviews] = useState([]);

  // ✅ Fetch existing house
  useEffect(() => {
    axios.get(`http://localhost:5003/Houses/${id}`)
      .then((res) => {
        setFormData(res.data);
        setPreviews(res.data.images || []);
      })
      .catch((err) => console.error("Error fetching house:", err));
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ New images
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
          setFormData((prev) => ({
            ...prev,
            images: [...prev.images, ...base64Images],
          }));
          setPreviews((prev) => [...prev, ...imagePreviews]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleRemoveImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  // ✅ Submit update
  const handleSubmit = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:5003/Houses/${id}`, formData)
      .then(() => {
        alert("House updated successfully!");
        navigate("/"); 
      })
      .catch((err) => console.error("Error updating house:", err));
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Edit House</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <input type="text" name="title" placeholder="House Title"
          value={formData.title} onChange={handleChange} className={styles.input} required />
        <input type="text" name="location" placeholder="Location"
          value={formData.location} onChange={handleChange} className={styles.input} required />
        <input type="number" name="rent" placeholder="Rent"
          value={formData.rent} onChange={handleChange} className={styles.input} required />

        <textarea name="description" placeholder="Description"
          value={formData.description} onChange={handleChange}
          className={styles.textarea} required />

        <h3 className={styles.subHeading}>Owner Details</h3>
        <input type="text" name="ownerName" placeholder="Owner Name"
          value={formData.ownerName} onChange={handleChange}
          className={styles.input} required />
        <input type="tel" name="ownerPhone" placeholder="Owner Phone"
          value={formData.ownerPhone} onChange={handleChange}
          className={styles.input} required />
        <input type="email" name="ownerEmail" placeholder="Owner Email"
          value={formData.ownerEmail} onChange={handleChange}
          className={styles.input} required />

        <h3 className={styles.subHeading}>House Images</h3>
        <input type="file" accept="image/*" multiple
          onChange={handleImageChange} className={styles.input} />

        <div className={styles.previewContainer}>
          {previews.map((img, index) => (
            <div key={index} className={styles.previewBox}>
              <img src={img} alt={`Preview ${index}`} className={styles.previewImage} />
              <button type="button" onClick={() => handleRemoveImage(index)} className={styles.removeButton}>
                ✕
              </button>
            </div>
          ))}
        </div>

        <button type="submit" className={styles.button}>Update House</button>
      </form>
    </div>
  );
};

export default EditHouse;


