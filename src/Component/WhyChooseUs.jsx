import React, { useEffect, useState } from "react";

const Features = () => {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [manual, setManual] = useState(false); // 👈 detect click override

  const features = [
    {
      title: "Blazing Fast Charging",
      desc: "Up to 22kW ultra-fast charging for your EV.",
      color: "#f97316",
    },
    {
      title: "Smart App Control",
      desc: "Control and monitor charging anytime, anywhere.",
      color: "#7c3aed",
    },
    {
      title: "Advanced Safety",
      desc: "Multi-layer protection system for safe charging.",
      color: "#f97316",
    },
    {
      title: "Real-time Analytics",
      desc: "Track energy usage and performance insights.",
      color: "#7c3aed",
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (manual) return; // 👈 stop scroll override when user clicks

      const section = document.getElementById("feature-section");
      if (!section) return;

      const rect = section.getBoundingClientRect();

      const scroll =
        (window.innerHeight - rect.top) /
        (window.innerHeight + rect.height);

      const clamped = Math.max(0, Math.min(1, scroll));
      setProgress(clamped);

      const index = Math.floor(clamped * features.length);
      setActive(Math.min(index, features.length - 1));
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [manual]);

  // 👇 Click handler
  const handleClick = (i) => {
    setActive(i);
    setManual(true);

    // reset to scroll mode after few seconds
    setTimeout(() => {
      setManual(false);
    }, 3000);
  };

  return (
    <section id="feature-section" style={styles.section}>
      <div style={styles.sticky}>

        {/* LEFT */}
        <div style={styles.left}>
          <h2 style={styles.heading}>
            Smarter Charging,
            <br />
            <span style={styles.highlight}>Built for the Future</span>
          </h2>

          <div style={styles.list}>
            {features.map((item, i) => (
              <div
                key={i}
                style={{
                  ...styles.item,
                  opacity: active === i ? 1 : 0.3,
                  transform:
                    active === i
                      ? "translateX(10px)"
                      : "translateX(0px)",
                }}
                onClick={() => handleClick(i)} // 👈 clickable
              >
                <div
                  style={{
                    ...styles.bar,
                    background: item.color,
                    opacity: active === i ? 1 : 0.2,
                  }}
                />

                <div>
                  <h3 style={styles.title}>{item.title}</h3>
                  <p style={styles.desc}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div style={styles.right}>
          
          <div
            style={{
              ...styles.glow,
              background: `radial-gradient(circle, ${features[active].color}, transparent)`,
              transform: `scale(${1 + progress * 0.4})`,
            }}
          />

          <div
            style={{
              ...styles.visualBox,
              transform: `
                translateY(${progress * -40}px)
                scale(${1 + progress * 0.05})
              `,
            }}
          >
            <span style={{ color: features[active].color }}>
              {features[active].title}
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};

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
    marginBottom: "50px",
    color: "#0f172a",
  },

  highlight: {
    background: "linear-gradient(135deg, #f97316, #7c3aed)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  list: {
    display: "flex",
    flexDirection: "column",
    gap: "25px",
  },

  item: {
    display: "flex",
    gap: "15px",
    cursor: "pointer",
    transition: "0.4s ease",
  },

  bar: {
    width: "4px",
    borderRadius: "10px",
  },

  title: {
    fontSize: "20px",
    color: "#0f172a",
  },

  desc: {
    fontSize: "14px",
    color: "#64748b",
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
    filter: "blur(90px)",
    zIndex: 1,
    transition: "0.5s",
  },

  visualBox: {
    width: "300px",
    height: "300px",
    borderRadius: "30px",
    background: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 30px 70px rgba(0,0,0,0.08)",
    zIndex: 2,
    transition: "0.4s",
  },
};

export default Features;