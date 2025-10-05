import React, { useEffect, useState } from "react";
import styles from "./home.module.css";
import Footer from "./Footer";

const Home = () => {
  const [houses, setHouses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState({}); // track image per house

  useEffect(() => {
    fetch("http://localhost:5003/Houses")
      .then((res) => res.json())
      .then((data) => {
        setHouses(Array.isArray(data) ? data : data.Houses || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching houses:", err);
        setLoading(false);
      });
  }, []);

  const nextImage = (houseId, totalImages) => {
    setCurrentImageIndex((prev) => ({
      ...prev,
      [houseId]: ((prev[houseId] || 0) + 1) % totalImages,
    }));
  };

  const prevImage = (houseId, totalImages) => {
    setCurrentImageIndex((prev) => ({
      ...prev,
      [houseId]:
        (prev[houseId] || 0) === 0
          ? totalImages - 1
          : (prev[houseId] || 0) - 1,
    }));
  };

  if (loading) return <h2>Loading houses...</h2>;

  return (
    <div className={styles.homeContainer}>
      <div className={styles.cardGrid}>
        {houses.map((house) => {
          const images = Array.isArray(house.images) ? house.images : [];
          const currentIndex = currentImageIndex[house.id] || 0;

          return (
            <div className={styles.houseCard} key={house.id}>
              {images.length > 0 ? (
                <div className={styles.imageWrapper}>
                  <img
                    src={images[currentIndex]}
                    alt={house.title}
                    className={styles.houseImage}
                  />
                  {images.length > 1 && (
                    <>
                      <button
                        className={styles.prevBtn}
                        onClick={() => prevImage(house.id, images.length)}
                      >
                        ❮
                      </button>
                      <button
                        className={styles.nextBtn}
                        onClick={() => nextImage(house.id, images.length)}
                      >
                        ❯
                      </button>
                    </>
                  )}
                </div>
              ) : (
                <div className={styles.noImage}>No Image</div>
              )}

              <div className={styles.houseDetails}>
                <h3 className={styles.houseTitle}>{house.title}</h3>
                <p className={styles.houseLocation}>📍 {house.location}</p>
                <p className={styles.houseRent}>💰 Rent: ₹{house.rent}</p>
                <p className={styles.houseDesc}>{house.description}</p>

                <h4 className={styles.ownerHeading}>Owner Details</h4>
                <p>
                  <strong>Name:</strong> {house.ownerName}
                </p>
                <p>
                  <strong>Phone:</strong> {house.ownerPhone}
                </p>
                <p>
                  <strong>Email:</strong> {house.ownerEmail}
                </p>
              </div>
            </div>
          );
        })}
      </div>
      <Footer/>
    </div>
    
  );
};

export default Home;
