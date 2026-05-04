import React, { useEffect, useState } from "react";

const specs = [
  {
    label: "Output Power",
    value: "22kW",
    desc: "High performance charging for fast EV sessions.",
  },
  {
    label: "Connector",
    value: "Type 2",
    desc: "Compatible with all modern EVs.",
  },
  {
    label: "Charging Speed",
    value: "80 km/h",
    desc: "Quick top-up for daily driving needs.",
  },
  {
    label: "Smart Features",
    value: "App Control",
    desc: "Monitor, schedule and control remotely.",
  },
];

function Specifications() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById("spec-section");
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const progress =
        (window.innerHeight - rect.top) /
        (window.innerHeight + rect.height);

      const index = Math.min(
        specs.length - 1,
        Math.max(0, Math.floor(progress * specs.length))
      );

      setActive(index);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="spec-section" style={styles.section}>
      <div style={styles.sticky}>
        
        {/* LEFT */}
        <div style={styles.left}>
          <h2 style={styles.heading}>
            Built for Performance <br />
            <span style={styles.highlight}>Designed for Simplicity</span>
          </h2>

          <div style={styles.textBlock}>
            <span style={styles.label}>{specs[active].label}</span>
            <h3 style={styles.value}>{specs[active].value}</h3>
            <p style={styles.desc}>{specs[active].desc}</p>
          </div>
        </div>

        {/* RIGHT */}
        <div style={styles.right}>
          
          {/* GLOW */}
          <div
            style={{
              ...styles.glow,
              transform: `scale(${1 + active * 0.1})`,
            }}
          />

          {/* PRODUCT IMAGE */}
          <img
            src="/charger.png" // replace with your image
            alt="charger"
            style={{
              ...styles.image,
              transform: `
                translateY(${active * -15}px)
                scale(${1 + active * 0.05})
                rotateY(${active * 10}deg)
              `,
            }}
          />

        </div>
      </div>

      {/* FLOAT ANIMATION STYLE */}
      <style>
        {`
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
            100% { transform: translateY(0px); }
          }
        `}
      </style>
    </section>
  );
}

const styles = {
  section: {
    height: "100vh",
    background: "linear-gradient(180deg, #ffffff, #f8fafc)",
  },

  sticky: {
    position: "sticky",
    top: 0,
    height: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 5%",
  },

  left: {
    flex: 1,
  },

  heading: {
    fontSize: "48px",
    marginBottom: "40px",
    color: "#0f172a",
  },

  highlight: {
    background: "linear-gradient(135deg, #f97316, #7c3aed)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  textBlock: {
    transition: "0.4s ease",
  },

  label: {
    color: "#f97316",
    fontSize: "14px",
  },

  value: {
    fontSize: "42px",
    margin: "10px 0",
    color: "#0f172a",
  },

  desc: {
    color: "#64748b",
    maxWidth: "400px",
  },

  right: {
    flex: 1,
    position: "relative",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  glow: {
    position: "absolute",
    width: "300px",
    height: "300px",
    borderRadius: "50%",
    background:
      "radial-gradient(circle, rgba(249,115,22,0.35), transparent)",
    filter: "blur(80px)",
    transition: "0.5s ease",
    zIndex: 1,
  },

  image: {
    width: "260px",
    zIndex: 2,
    filter: "drop-shadow(0 30px 60px rgba(0,0,0,0.2))",
    transition: "0.5s ease",
    animation: "float 4s ease-in-out infinite",
  },
};

export default Specifications;