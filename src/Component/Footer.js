import { FaFacebook, FaInstagram, FaYoutube, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>

        {/* Column 1 */}
        <div>
          <h3 style={styles.heading}>Quick Links</h3>
          <p style={styles.link}>Home</p>
          <p style={styles.link}>Refund Policy</p>
          <p style={styles.link}>Subscriptions</p>
          <p style={styles.link}>License</p>
        </div>

        {/* Column 2 */}
        <div>
          <h3 style={styles.heading}>Legal</h3>
          <p style={styles.link}>Terms & Conditions</p>
          <p style={styles.link}>Privacy Policy</p>
          <p style={styles.link}>Cancellation / Refund</p>
          <p style={styles.link}>FAQs</p>
        </div>

        {/* Column 3 */}
        <div>
          <h3 style={styles.heading}>Contact</h3>
          <p style={styles.text}>
            1st Cross, Sadashiv Nagar, Belagavi
          </p>
          <p style={styles.text}>support@rivotmotors.com</p>
          <p style={styles.text}>+91 8988984646</p>
        </div>

        {/* Column 4 */}
        <div>
          <h3 style={styles.heading}>Follow</h3>
          <div style={styles.social}>
            <FaFacebook />
            <FaXTwitter />
            <FaInstagram />
            <FaYoutube />
            <FaLinkedin />
          </div>
        </div>

      </div>

      <div style={styles.bottom}>
        © 2026 RIVOT Motors • Made in India 🇮🇳
      </div>
    </footer>
  );
};

export default Footer;

const styles = {
  footer: {
    background: "linear-gradient(135deg, #eef2ff, #fff7ed)",
    color: "#0f172a",
    paddingTop: "70px",
    position: "relative",
  },

  container: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "40px",
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 20px",
  },

  heading: {
    color: "#ff6a00",
    marginBottom: "18px",
    fontSize: "18px",
  },

  link: {
    marginBottom: "10px",
    cursor: "pointer",
    color: "#475569",
    transition: "0.3s",
  },

  text: {
    marginBottom: "10px",
    color: "#64748b",
  },

  social: {
    display: "flex",
    gap: "15px",
    fontSize: "20px",
    color: "#475569",
  },

  bottom: {
    marginTop: "50px",
    borderTop: "1px solid rgba(0,0,0,0.1)",
    padding: "20px",
    textAlign: "center",
    fontSize: "14px",
    color: "#64748b",
  },
};