import React, { useRef, useState } from "react";

const faqItems = [
  {
    question: "Installation time?",
    answer:
      "Installation typically takes 2-4 hours depending on your electrical setup and site readiness.",
  },
  {
    question: "Compatible with all EVs?",
    answer:
      "Yes. The charger supports all major EVs with Type 2 and CCS2 compatibility.",
  },
  {
    question: "Warranty?",
    answer:
      "FlashCharge includes 2-3 years of warranty coverage, depending on the model and installation package.",
  },
  {
    question: "Maintenance?",
    answer:
      "Maintenance is minimal and usually limited to periodic inspection and routine safety checks.",
  },
  {
    question: "Can I control the charger from my phone?",
    answer:
      "Yes. The companion app lets you start or stop charging, monitor live status, and schedule sessions remotely.",
  },
  {
    question: "Is it safe for outdoor installation?",
    answer:
      "Yes. The charger is built for reliable outdoor use with a durable enclosure and weather-resistant protection.",
  },
  {
    question: "Do I need a dedicated power line?",
    answer:
      "In most cases, yes. A dedicated circuit is recommended to ensure safe performance and compliance with installation standards.",
  },
  {
    question: "Does it support smart scheduling?",
    answer:
      "Yes. You can schedule charging during preferred hours to match lower tariffs, solar availability, or daily routines.",
  },
  {
    question: "What happens during a power outage?",
    answer:
      "The charger safely pauses the session and resumes normal operation once power is restored and the system is reconnected.",
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const contentRefs = useRef([]);

  const toggleItem = (index) => {
    setOpenIndex((currentIndex) => (currentIndex === index ? -1 : index));
  };

  return (
    <section style={styles.section}>
      <div style={styles.backgroundGlowTop} />
      <div style={styles.backgroundGlowBottom} />

      <div style={styles.container}>
        <div style={styles.header}>
          <span style={styles.eyebrow}>Support</span>
          <h2 style={styles.heading}>
            Frequently Asked{" "}
            <span style={styles.headingHighlight}>Questions</span>
          </h2>
          <p style={styles.description}>
            Everything riders usually ask before installing a premium home EV
            charger, answered with the same clarity as the product itself.
          </p>
        </div>

        <div style={styles.accordion}>
          {faqItems.map(({ question, answer }, index) => {
            const isOpen = openIndex === index;
            const isHovered = hoveredIndex === index;

            return (
              <div
                key={question}
                style={{
                  ...styles.item,
                  ...(isOpen ? styles.itemOpen : {}),
                  ...(isHovered ? styles.itemHover : {}),
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  style={styles.trigger}
                >
                  <span style={styles.question}>{question}</span>

                  <span
                    style={{
                      ...styles.iconWrap,
                      transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                      boxShadow: isOpen
                        ? "0 12px 24px rgba(249, 115, 22, 0.18)"
                        : "none",
                    }}
                  >
                    <span style={styles.iconLineHorizontal} />
                    <span style={styles.iconLineVertical} />
                  </span>
                </button>

                <div
                  id={`faq-panel-${index}`}
                  style={{
                    ...styles.answerOuter,
                    maxHeight: isOpen
                      ? `${contentRefs.current[index]?.scrollHeight ?? 0}px`
                      : "0px",
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div
                    ref={(element) => {
                      contentRefs.current[index] = element;
                    }}
                    style={{
                      ...styles.answerInner,
                      transform: isOpen
                        ? "translateY(0px)"
                        : "translateY(-8px)",
                    }}
                  >
                    <p style={styles.answer}>{answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    position: "relative",
    overflow: "hidden",
    padding: "112px 20px",
    background:
      "linear-gradient(180deg, #ffffff 0%, #fbfdff 52%, #f8fafc 100%)",
  },

  backgroundGlowTop: {
    position: "absolute",
    top: "-120px",
    left: "-60px",
    width: "360px",
    height: "360px",
    borderRadius: "50%",
    background:
      "radial-gradient(circle, rgba(249, 115, 22, 0.14) 0%, rgba(249, 115, 22, 0) 72%)",
    filter: "blur(12px)",
    pointerEvents: "none",
  },

  backgroundGlowBottom: {
    position: "absolute",
    right: "-80px",
    bottom: "-120px",
    width: "380px",
    height: "380px",
    borderRadius: "50%",
    background:
      "radial-gradient(circle, rgba(124, 58, 237, 0.12) 0%, rgba(124, 58, 237, 0) 72%)",
    filter: "blur(18px)",
    pointerEvents: "none",
  },

  container: {
    position: "relative",
    zIndex: 1,
    width: "min(1120px, 100%)",
    margin: "0 auto",
  },

  header: {
    maxWidth: "920px",
    margin: "0 auto 52px",
    textAlign: "center",
  },

  eyebrow: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "8px 16px",
    marginBottom: "18px",
    border: "1px solid rgba(249, 115, 22, 0.14)",
    borderRadius: "999px",
    background: "rgba(255, 255, 255, 0.88)",
    color: "#f97316",
    fontSize: "0.78rem",
    fontWeight: 700,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    boxShadow: "0 10px 30px rgba(15, 23, 42, 0.05)",
  },

  heading: {
    margin: 0,
    color: "#0f172a",
    fontSize: "clamp(2.1rem, 4.2vw, 4.25rem)",
    lineHeight: 1.02,
    letterSpacing: "-0.06em",
    whiteSpace: "nowrap",
  },

  headingHighlight: {
    background: "linear-gradient(135deg, #f97316 0%, #7c3aed 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  description: {
    margin: "20px auto 0",
    maxWidth: "620px",
    color: "#667085",
    fontSize: "1rem",
    lineHeight: 1.8,
  },

  accordion: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "14px",
    alignItems: "start",
  },

  item: {
    border: "1px solid #f1f5f9",
    borderRadius: "24px",
    background: "rgba(255, 255, 255, 0.74)",
    boxShadow: "0 10px 28px rgba(15, 23, 42, 0.04)",
    backdropFilter: "blur(12px)",
    transition:
      "transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease, background 0.35s ease",
  },

  itemHover: {
    transform: "translateY(-3px)",
    boxShadow: "0 16px 36px rgba(15, 23, 42, 0.06)",
  },

  itemOpen: {
    borderColor: "rgba(249, 115, 22, 0.18)",
    background:
      "linear-gradient(180deg, rgba(255, 255, 255, 0.94), rgba(255, 247, 237, 0.72))",
    boxShadow:
      "0 18px 42px rgba(15, 23, 42, 0.07), 0 0 0 1px rgba(249, 115, 22, 0.06), 0 0 48px rgba(249, 115, 22, 0.08)",
  },

  trigger: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "20px",
    padding: "24px 26px",
    border: "none",
    background: "transparent",
    color: "inherit",
    cursor: "pointer",
    textAlign: "left",
  },

  question: {
    color: "#0f172a",
    fontSize: "1.08rem",
    fontWeight: 600,
    lineHeight: 1.5,
    letterSpacing: "-0.02em",
  },

  iconWrap: {
    position: "relative",
    flexShrink: 0,
    width: "42px",
    height: "42px",
    border: "1px solid rgba(241, 245, 249, 0.92)",
    borderRadius: "50%",
    background:
      "linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(248, 250, 252, 0.92))",
    transition:
      "transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease",
  },

  iconLineHorizontal: {
    position: "absolute",
    top: "50%",
    left: "50%",
    width: "16px",
    height: "2px",
    borderRadius: "999px",
    background: "#f97316",
    transform: "translate(-50%, -50%)",
  },

  iconLineVertical: {
    position: "absolute",
    top: "50%",
    left: "50%",
    width: "2px",
    height: "16px",
    borderRadius: "999px",
    background: "#7c3aed",
    transform: "translate(-50%, -50%)",
  },

  answerOuter: {
    overflow: "hidden",
    transition: "max-height 0.38s ease, opacity 0.3s ease",
  },

  answerInner: {
    padding: "0 26px 24px",
    transition: "transform 0.38s ease",
  },

  answer: {
    margin: 0,
    paddingRight: "56px",
    color: "#64748b",
    fontSize: "0.98rem",
    lineHeight: 1.82,
  },
};

export default FAQ;
