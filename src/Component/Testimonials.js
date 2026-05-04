import React, { useState } from "react";

const Testimonials = () => {
  const [active, setActive] = useState(1);

  const data = [
    {
      name: "Ravi Kumar",
      role: "EV Bike Owner",
      review:
        "Charging my scooter is super fast now. Perfect for daily commuting.",
    },
    {
      name: "Sneha Patil",
      role: "Business Owner",
      review:
        "FlashCharge increased customer visits. Super smooth experience.",
    },
    {
      name: "Amit Shah",
      role: "Fleet Manager",
      review:
        "Managing EV bikes is easy with real-time tracking and analytics.",
    },
    {
      name: "Kiran Desai",
      role: "Delivery Partner",
      review:
        "Reliable charging helped me complete more rides without stress.",
    },
  ];

  return (
    <section style={styles.section}>
      <div style={styles.container}>
        
        {/* HEADING */}
        <h2 style={styles.heading}>
          Real riders, <span style={styles.highlight}>real experiences</span>
        </h2>

        {/* CARDS */}
        <div style={styles.wrapper}>
          {data.map((item, i) => (
            <div
              key={i}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              style={{
                ...styles.card,
                transform:
                  active === i
                    ? "scale(1.05)"
                    : "scale(0.9)",
                opacity: active === i ? 1 : 0.5,
                background:
                  active === i
                    ? "linear-gradient(135deg, #f97316, #7c3aed)"
                    : "#ffffff",
                color: active === i ? "#fff" : "#0f172a",
              }}
            >
              
              {/* STARS */}
              <div style={styles.stars}>★★★★★</div>

              {/* REVIEW */}
              <p style={styles.review}>
                “{item.review}”
              </p>

              {/* USER */}
              <div style={styles.user}>
                <strong>{item.name}</strong>
                <span>{item.role}</span>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: "120px 5%",
    background: "linear-gradient(180deg, #ffffff, #f8fafc)",
  },

  container: {
    maxWidth: "1200px",
    margin: "auto",
    textAlign: "center",
  },

  heading: {
    fontSize: "42px",
    fontWeight: "600",
    marginBottom: "60px",
    color: "#0f172a",
    whiteSpace: "nowrap",
  },

  highlight: {
    background: "linear-gradient(135deg, #f97316, #7c3aed)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  wrapper: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap", // important for 4 cards
  },

  card: {
    width: "260px",
    padding: "25px",
    borderRadius: "20px",
    transition: "0.4s ease",
    cursor: "pointer",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  },

  stars: {
    fontSize: "14px",
    marginBottom: "10px",
    color: "#f97316",
  },

  review: {
    fontSize: "14px",
    lineHeight: "1.6",
    marginBottom: "20px",
  },

  user: {
    fontSize: "13px",
    opacity: 0.9,
  },
};

export default Testimonials;
