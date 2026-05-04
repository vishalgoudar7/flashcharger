import React from "react";

const Steps = () => {
  const data = [
    {
      icon: "🏍️",
      title: "Fast charging for EV bikes",
      desc: "Quick top-ups designed for daily riders and city commutes.",
    },
    {
      icon: "📱",
      title: "Smart app control",
      desc: "Track battery, find chargers, and control charging from your phone.",
    },
    {
      icon: "⚡",
      title: "Efficient & reliable power",
      desc: "Optimized charging built for two-wheelers with maximum efficiency.",
    },
  ];

  return (
    <section style={styles.section}>
      
      {/* BACKGROUND GLOW */}
      <div style={styles.glow}></div>
      <div style={styles.glow2}></div>

      <div style={styles.container}>
        
        {/* HEADING */}
        <h2 style={styles.heading}>
          Built for EV Bikes,
          <br />
          <span style={styles.highlight}>Simple & Smart Charging</span>
        </h2>

        {/* CARDS */}
        <div style={styles.grid}>
          {data.map((item, i) => (
            <div key={i} className="card" style={styles.card}>
              
              <div style={styles.icon}>{item.icon}</div>
              <h3 style={styles.title}>{item.title}</h3>
              <p style={styles.desc}>{item.desc}</p>

            </div>
          ))}
        </div>
      </div>

      {/* INTERNAL CSS */}
      <style>{`
        .card {
          position: relative;
          overflow: hidden;
          transition: all 0.35s ease;
        }

        /* Gradient border */
        .card::before {
          content: "";
          position: absolute;
          inset: 0;
          padding: 1px;
          border-radius: 20px;
          background: linear-gradient(135deg, #f97316, #7c3aed);
          -webkit-mask: 
            linear-gradient(#000 0 0) content-box, 
            linear-gradient(#000 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          opacity: 0;
          transition: 0.3s;
        }

        /* Hover */
        .card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.08);
        }

        .card:hover::before {
          opacity: 0.6;
        }
      `}</style>
    </section>
  );
};

const styles = {
  section: {
    position: "relative",
    padding: "120px 5%",
    background: "linear-gradient(180deg, #ffffff, #f8fafc)",
    overflow: "hidden",
  },

  container: {
    maxWidth: "1200px",
    margin: "auto",
    textAlign: "center",
    position: "relative",
    zIndex: 2,
  },

  heading: {
    fontSize: "42px",
    fontWeight: "600",
    marginBottom: "70px",
    color: "#0f172a",
  },

  highlight: {
    background: "linear-gradient(135deg, #f97316, #7c3aed)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "30px",
  },

  card: {
    background: "#ffffff",
    borderRadius: "20px",
    padding: "40px 30px",
    border: "1px solid #f1f5f9",
    boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
    cursor: "pointer",
  },

  icon: {
    fontSize: "30px",
    marginBottom: "20px",
    background: "linear-gradient(135deg, #f97316, #7c3aed)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  title: {
    fontSize: "18px",
    fontWeight: "600",
    marginBottom: "15px",
    color: "#0f172a",
  },

  desc: {
    fontSize: "14px",
    color: "#64748b",
    lineHeight: "1.6",
  },

  glow: {
    position: "absolute",
    width: "300px",
    height: "300px",
    background:
      "radial-gradient(circle, rgba(249,115,22,0.12), transparent)",
    filter: "blur(100px)",
    top: "40px",
    left: "50%",
    transform: "translateX(-50%)",
  },

  glow2: {
    position: "absolute",
    width: "250px",
    height: "250px",
    background:
      "radial-gradient(circle, rgba(124,58,237,0.12), transparent)",
    filter: "blur(80px)",
    bottom: "0",
    right: "10%",
  },
};

export default Steps;