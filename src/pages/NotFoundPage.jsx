import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <main style={styles.page}>
      <div style={styles.card}>
        <span style={styles.eyebrow}>404</span>
        <h1 style={styles.title}>Page not found</h1>
        <p style={styles.copy}>
          The route you requested does not exist. Return to the FlashCharge
          landing page to continue browsing.
        </p>
        <Link style={styles.link} to="/">
          Back to home
        </Link>
      </div>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "grid",
    placeItems: "center",
    padding: "24px",
    background:
      "radial-gradient(circle at top, rgba(249, 115, 22, 0.18), transparent 32%), linear-gradient(180deg, #0f172a 0%, #020617 100%)",
    color: "#ffffff",
  },
  card: {
    width: "min(520px, 100%)",
    padding: "40px 32px",
    border: "1px solid rgba(249, 115, 22, 0.22)",
    borderRadius: "24px",
    background: "rgba(15, 23, 42, 0.82)",
    boxShadow: "0 24px 60px rgba(2, 6, 23, 0.34)",
    textAlign: "center",
  },
  eyebrow: {
    display: "inline-block",
    marginBottom: "16px",
    padding: "6px 12px",
    borderRadius: "999px",
    background: "rgba(249, 115, 22, 0.12)",
    color: "#fdba74",
    fontSize: "0.85rem",
    fontWeight: 700,
    letterSpacing: "0.08em",
  },
  title: {
    margin: "0 0 14px",
    fontSize: "clamp(2rem, 4vw, 3rem)",
    lineHeight: 1.1,
  },
  copy: {
    margin: "0 0 24px",
    color: "rgba(255, 255, 255, 0.74)",
    lineHeight: 1.7,
  },
  link: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "12px 18px",
    borderRadius: "999px",
    background: "#f97316",
    color: "#ffffff",
    fontWeight: 700,
    textDecoration: "none",
  },
};

export default NotFoundPage;
