import React from "react";

const heroImage = `${process.env.PUBLIC_URL}/imges/herbgmnt.png`;

const features = [
  {
    title: "Ultra Fast",
    description: "Up to 22kW charging power",
    Icon: BoltIcon,
  },
  {
    title: "Safe & Secure",
    description: "Advanced protection for your bike",
    Icon: ShieldIcon,
  },
  {
    title: "Eco Friendly",
    description: "Clean energy for a better tomorrow",
    Icon: LeafIcon,
  },
];

function Hero() {
  return (
    <section id="home" style={styles.hero}>
      <div style={styles.backgroundOverlay} />
      <div style={styles.backgroundGlowLeft} />
      <div style={styles.backgroundGlowRight} />

      <div style={styles.container}>
        <div style={styles.left}>
          <div style={styles.badge}>
            <span style={styles.dot} />
            Smart. Fast. Reliable.
          </div>

          <h1 style={styles.heading}>
            Power Your Future
            <br />
            <span style={styles.headingLine}>with <span style={styles.highlight}>flashCharge</span></span>
          </h1>

          <p style={styles.desc}>
            Intelligent EV charging solutions for homes, workplaces and
            businesses. Built for speed, safety, and a sustainable future.
          </p>

          <div style={styles.features}>
            {features.map(({ title, description, Icon }) => (
              <div key={title} style={styles.featureCard}>
                <div style={styles.iconWrap}>
                  <Icon />
                </div>
                <h3 style={styles.featureTitle}>{title}</h3>
                <p style={styles.featureText}>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function BoltIcon() {
  return (
    <svg viewBox="0 0 24 24" style={styles.iconSvg} aria-hidden="true">
      <path
        d="M13 2 6 13h5l-1 9 8-12h-5l0-8Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" style={styles.iconSvg} aria-hidden="true">
      <path
        d="M12 3 5 6v6c0 4.6 2.8 7.8 7 9 4.2-1.2 7-4.4 7-9V6l-7-3Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m9.5 12 1.8 1.8L14.8 10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LeafIcon() {
  return (
    <svg viewBox="0 0 24 24" style={styles.iconSvg} aria-hidden="true">
      <path
        d="M19 5c-7.5 0-12 4.7-12 10.4 0 2.3 1.8 4.1 4.1 4.1C16.8 19.5 21 14.8 21 7V5h-2Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6 18c2.8-3.2 6.2-5.7 10-7.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const styles = {
  hero: {
    position: "relative",
    overflow: "hidden",
    minHeight: "100vh",
    padding: "96px 20px 72px",
    backgroundImage: `url(${heroImage})`,
    backgroundPosition: "center center",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
    backgroundColor: "#f8f8fc",
  },

  backgroundOverlay: {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(90deg, rgba(255, 255, 255, 0.94) 0%, rgba(255, 255, 255, 0.88) 28%, rgba(255, 255, 255, 0.46) 56%, rgba(255, 255, 255, 0.08) 100%)",
  },

  backgroundGlowLeft: {
    position: "absolute",
    left: "-120px",
    bottom: "-90px",
    width: "340px",
    height: "340px",
    borderRadius: "50%",
    background:
      "radial-gradient(circle, rgba(249, 115, 22, 0.14), rgba(249, 115, 22, 0) 70%)",
    filter: "blur(18px)",
  },

  backgroundGlowRight: {
    position: "absolute",
    right: "-140px",
    top: "-80px",
    width: "440px",
    height: "440px",
    borderRadius: "50%",
    background:
      "radial-gradient(circle, rgba(124, 58, 237, 0.16), rgba(124, 58, 237, 0) 72%)",
    filter: "blur(22px)",
  },

  container: {
    position: "relative",
    zIndex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    width: "min(1240px, 100%)",
    margin: "0 auto",
  },

  left: {
    flex: "1 1 520px",
    maxWidth: "560px",
  },

  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px 18px",
    borderRadius: "999px",
    background: "rgba(255, 255, 255, 0.82)",
    boxShadow: "0 14px 30px rgba(15, 23, 42, 0.08)",
    color: "#111827",
    fontSize: "0.95rem",
    fontWeight: 500,
  },

  dot: {
    width: "10px",
    height: "10px",
    borderRadius: "50%",
    background: "#f97316",
    boxShadow: "0 0 0 5px rgba(249, 115, 22, 0.12)",
  },

  heading: {
    margin: "28px 0 0",
    color: "#030712",
    fontSize: "clamp(2.4rem, 5vw, 4.6rem)",
    lineHeight: 1.05,
    letterSpacing: "-0.065em",
    fontWeight: 800,
  },

  headingLine: {
    whiteSpace: "nowrap",
  },

  highlight: {
    color: "#f97316",
  },

  desc: {
    margin: "24px 0 0",
    maxWidth: "500px",
    color: "#475467",
    fontSize: "1.08rem",
    lineHeight: 1.72,
  },

  features: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "18px",
    marginTop: "42px",
  },

  featureCard: {
    minWidth: 0,
  },

  iconWrap: {
    display: "grid",
    placeItems: "center",
    width: "60px",
    height: "60px",
    marginBottom: "18px",
    borderRadius: "18px",
    background: "rgba(255, 255, 255, 0.84)",
    color: "#f97316",
    boxShadow: "0 18px 32px rgba(15, 23, 42, 0.08)",
  },

  iconSvg: {
    width: "26px",
    height: "26px",
  },

  featureTitle: {
    margin: 0,
    color: "#111827",
    fontSize: "1.42rem",
    lineHeight: 1.2,
    letterSpacing: "-0.03em",
  },

  featureText: {
    margin: "10px 0 0",
    color: "#667085",
    fontSize: "1rem",
    lineHeight: 1.6,
  },
};

export default Hero;
