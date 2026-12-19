
import React, { useState, useEffect } from "react";
import "./Home.css";

const Home = () => {

  // Get Current User
  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  const userName = currentUser?.name || "Guest";

  const slides = [
    {
      title: `WELCOME BACK, ${userName.toUpperCase()}!`,
      name: "SKY MART",
      text: "Your World of Smart Shopping",
      button: "Explore More"
    },
    {
      title: "DISCOVER THE",
      name: "BEST DEALS",
      text: "Amazing Products. Amazing Prices.",
      button: "Discover Now"
    },
    {
      title: "SHOP SMART",
      name: "LIVE BETTER",
      text: "Everything You Need in One Place",
      button: "Get Started"
    }
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home">

      <div className="hero">

        <div className="glow glow-one"></div>
        <div className="glow glow-two"></div>

        <div className="hero-content" key={current}>

          <p>{slides[current].title}</p>

          <h1>{slides[current].name}</h1>

          <h3>{slides[current].text}</h3>

          <button>{slides[current].button} →</button>

        </div>

        <div className="slide-dots">
          {slides.map((item, index) => (
            <span
              key={index}
              className={current === index ? "dot active-dot" : "dot"}
              onClick={() => setCurrent(index)}
            ></span>
          ))}
        </div>

        <div className="hero-footer">
          <span>SKY MART</span>
          <span>SHOP SMART. LIVE BETTER.</span>
        </div>

      </div>

    </div>
  );
};

export default Home;
