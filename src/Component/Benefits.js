const Benefits = () => {
  const items = [
    "Fast Charging",
    "Safe & Certified",
    "Smart App Control",
    "Cost Efficient",
  ];

  return (
    <section style={styles.section}>
      <h2>Why Choose Us?</h2>
      <ul>
        {items.map((item, i) => (
          <li key={i}>⚡ {item}</li>
        ))}
      </ul>
    </section>
  );
};

const styles = {
  section: { padding: "40px", textAlign: "center" },
};

export default Benefits;
