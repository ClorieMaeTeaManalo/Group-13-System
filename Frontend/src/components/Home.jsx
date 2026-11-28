
import React from "react";
import "./Home.css";

function Home({ onOpenLogin }) {
  const rooms = [
    {
      name: "Deluxe Room",
      description: "A comfortable room for a relaxing stay."
    },
    {
      name: "Standard Room",
      description: "A cozy accommodation for your beach getaway."
    },
    {
      name: "Bamboo Room",
      description: "Enjoy a simple and relaxing resort experience."
    },
    {
      name: "Family Bungalow House",
      description: "A spacious option for families and groups."
    },
    {
      name: "Seaview Room",
      description: "Enjoy the beautiful view of the sea."
    }
  ];

  const activities = [
    "Floating Raft (Balsa)",
    "Aqua Bike",
    "Boat and Snorkeling",
    "Banana Boat",
    "Billiards and Darts"
  ];

  return (
    <main className="home-page">

      {/* Navigation */}
      <header className="home-header">
        <a href="#home" className="home-logo">
          BELLA BEACH RESORT
          <span>LIAN, BATANGAS</span>
        </a>

        <nav className="home-navigation">
          <a href="#home">Home</a>
          <a href="#rooms">Rooms</a>
          <a href="#rates">Rates</a>
          <a href="#activities">Activities</a>
          <a href="#contact">Contact</a>

          <button
            className="home-login-button"
            onClick={onOpenLogin}
          >
            Login
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="home-hero" id="home">
        <div className="home-hero-overlay">
          <div className="home-hero-content">
            <p>WELCOME TO</p>

            <h1>Bella Beach Resort</h1>

            <h2>
              Your perfect beach getaway in Lian, Batangas
            </h2>

            <p>
              Relax, unwind, and create unforgettable memories
              with your family and friends.
            </p>

            <button
              className="home-book-button"
              onClick={onOpenLogin}
            >
              Reserve Your Stay
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="home-about" id="about">
        <div className="home-section-heading">
          <span>DISCOVER BELLA</span>
          <h2>Enjoy Your Stay With Us</h2>
        </div>

        <p>
          Bella Beach Resort is located on the beautiful
          white sand beaches of Matabungkay, Lian, Batangas.
          Enjoy a friendly and relaxing atmosphere suitable
          for families, couples, and groups.
        </p>
      </section>

      {/* Rooms Section */}
      <section className="home-rooms" id="rooms">
        <div className="home-section-heading">
          <span>ACCOMMODATIONS</span>
          <h2>Explore Our Rooms</h2>
          <p>
            Find the perfect accommodation for your stay.
          </p>
        </div>

        <div className="home-room-grid">
          {rooms.map((room, index) => (
            <article className="home-room-card" key={index}>
              <div className="home-room-number">
                0{index + 1}
              </div>

              <h3>{room.name}</h3>

              <p>{room.description}</p>

              <button onClick={onOpenLogin}>
                Book This Room
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Rates Section */}
      <section className="home-rates" id="rates">
        <div className="home-section-heading">
          <span>PLAN YOUR STAY</span>
          <h2>Room Rates</h2>
        </div>

        <p>
          Room rates may vary depending on the room type
          and season. Please contact the resort for the
          latest rates and availability.
        </p>

        <button
          className="home-book-button"
          onClick={onOpenLogin}
        >
          Check Reservation
        </button>
      </section>

      {/* Activities Section */}
      <section className="home-activities" id="activities">
        <div className="home-section-heading">
          <span>EXPERIENCE BELLA</span>
          <h2>Activities and Recreation</h2>
          <p>
            Enjoy different activities during your stay.
          </p>
        </div>

        <img
          className="home-activities-image"
          src="https://bellabeachresort.site/wp-content/uploads/2022/05/28238204_1781214671910501_3810009570407420520_o.jpg"
          alt="Bella Beach Resort activities"
        />

        <div className="home-activities-list">
          {activities.map((activity, index) => (
            <div className="home-activity-item" key={index}>
              {activity}
            </div>
          ))}
        </div>
      </section>

      {/* Gallery Section */}
      <section className="home-gallery">
        <div className="home-section-heading">
          <span>BEAUTIFUL MOMENTS</span>
          <h2>Discover Bella Beach Resort</h2>
        </div>

        <img
          src="https://bellabeachresort.site/wp-content/uploads/2022/05/28164726_1780330618665573_2178702977578724087_o.jpg"
          alt="Bella Beach Resort in Lian Batangas"
        />
      </section>

      {/* Contact Section */}
      <section className="home-contact" id="contact">
        <div className="home-section-heading">
          <span>GET IN TOUCH</span>
          <h2>Plan Your Visit Today</h2>
        </div>

        <p>
          Bella Beach Resort
        </p>

        <p>
          Ligtasin, Luyahan, Lian, Batangas 4216
        </p>

        <p>
          Contact: 09275777946 / 09178036348
        </p>

        <button
          className="home-book-button"
          onClick={onOpenLogin}
        >
          Book Your Stay
        </button>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <h3>Bella Beach Resort</h3>

        <p>
          Lian, Batangas, Philippines
        </p>

        <p>
          © 2026 Bella Beach Resort Management System
        </p>
      </footer>

    </main>
  );
}

export default Home;
