import { useState } from "react";

const LeadForm = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    usecase: "Home",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section style={styles.section}>
        <div style={styles.successBox}>
          <div style={styles.successGlow}></div>
          <h2 style={styles.successText}>⚡ Request Submitted</h2>
          <p style={{ color: "#64748b" }}>
            Our team will contact you shortly.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section style={styles.section}>
      <div style={styles.container}>

        {/* LEFT */}
        <div style={styles.left}>
          <h2 style={styles.heading}>
            Get Your EV Charger <br />
            <span style={styles.highlight}>Installed Today</span>
          </h2>

          <p style={styles.desc}>
            Smart EV charging tailored for your home or business.
          </p>
        </div>

        {/* FORM */}
        <form style={styles.form} onSubmit={handleSubmit}>
          <div style={styles.glow}></div>

          <FloatingInput
            label="Full Name"
            name="name"
            value={form.name}
            onChange={handleChange}
          />
          <FloatingInput
            label="Email Address"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
          <FloatingInput
            label="Phone Number"
            name="phone"
            value={form.phone}
            onChange={handleChange}
          />
          <FloatingInput
            label="Location"
            name="location"
            value={form.location}
            onChange={handleChange}
          />

          <select
            name="usecase"
            onChange={handleChange}
            style={styles.input}
          >
            <option>Home</option>
            <option>Business</option>
          </select>

          <button
            style={styles.button}
            onMouseEnter={(e) => {
              e.target.style.transform = "scale(1.05)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "scale(1)";
            }}
          >
            Get Free Consultation →
          </button>
        </form>
      </div>
    </section>
  );
};

/* FLOATING INPUT */
const FloatingInput = ({ label, name, value, onChange }) => {
  const isActive = value.length > 0;

  return (
    <div style={styles.inputWrap}>
      <label
        style={{
          ...styles.floatingLabel,
          top: isActive ? "6px" : "50%",
          fontSize: isActive ? "11px" : "14px",
          color: isActive ? "#f97316" : "#94a3b8",
        }}
      >
        {label}
      </label>

      <input
        name={name}
        value={value}
        onChange={onChange}
        style={styles.input}
        onFocus={(e) =>
          (e.target.style.boxShadow = "0 0 0 3px rgba(249,115,22,0.2)")
        }
        onBlur={(e) => (e.target.style.boxShadow = "none")}
      />
    </div>
  );
};

const styles = {
  section: {
    padding: "120px 5%",
    background: "linear-gradient(180deg, #ffffff, #f8fafc)",
  },

  container: {
    maxWidth: "1100px",
    margin: "auto",
    display: "flex",
    gap: "60px",
    alignItems: "center",
    flexWrap: "wrap",
  },

  left: {
    flex: 1,
  },

  heading: {
    fontSize: "42px",
    color: "#0f172a",
  },

  highlight: {
    background: "linear-gradient(135deg, #f97316, #7c3aed)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  desc: {
    marginTop: "10px",
    color: "#64748b",
  },

  form: {
    flex: 1,
    background: "#ffffff",
    padding: "40px",
    borderRadius: "30px",
    boxShadow: "0 30px 80px rgba(0,0,0,0.08)",
    border: "1px solid #f1f5f9",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },

  glow: {
    position: "absolute",
    width: "200px",
    height: "200px",
    background:
      "radial-gradient(circle, rgba(249,115,22,0.25), transparent)",
    filter: "blur(60px)",
    top: "-40px",
    right: "-40px",
  },

  inputWrap: {
    position: "relative",
  },

  floatingLabel: {
    position: "absolute",
    left: "12px",
    transform: "translateY(-50%)",
    transition: "0.3s",
    pointerEvents: "none",
  },

  input: {
    width: "100%",
    padding: "16px 12px",
    borderRadius: "12px",
    border: "1px solid #e2e8f0",
    fontSize: "14px",
    outline: "none",
  },

  button: {
    padding: "14px",
    borderRadius: "25px",
    border: "none",
    background: "linear-gradient(135deg, #f97316, #7c3aed)",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "0 10px 30px rgba(249,115,22,0.3)",
    transition: "0.3s",
  },

  successBox: {
    textAlign: "center",
    padding: "100px",
    background: "#ffffff",
    borderRadius: "30px",
    boxShadow: "0 30px 80px rgba(0,0,0,0.08)",
    position: "relative",
  },

  successGlow: {
    position: "absolute",
    width: "250px",
    height: "250px",
    background:
      "radial-gradient(circle, rgba(249,115,22,0.3), transparent)",
    filter: "blur(80px)",
    top: "-60px",
    left: "50%",
    transform: "translateX(-50%)",
  },

  successText: {
    fontSize: "32px",
    color: "#0f172a",
  },
};

export default LeadForm;