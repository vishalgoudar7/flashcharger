import "../styles/AboutUs.css";

function AboutUs() {
  return (
    <section className="about-us" id="about-us">
      <div className="about-us__container">
        <div className="about-us__content">
          <span className="about-us__eyebrow">About flashCharge</span>
          <h2>Built to make EV charging simpler, faster, and more dependable.</h2>
          <p>
            flash Charge designs premium charging solutions for homes,
            businesses, and modern mobility networks. Our focus is reliable
            hardware, clean installation, and a smoother ownership experience
            from setup to daily charging.
          </p>
          <div className="about-us__stats">
            <div className="about-us__stat">
              <strong>Fast Setup</strong>
              <span>Streamlined installation with expert support</span>
            </div>
            <div className="about-us__stat">
              <strong>Smart Charging</strong>
              <span>Optimized control for everyday energy use</span>
            </div>
          </div>
        </div>

        <div className="about-us__media">
          <img src="/imges/flashCharger.png" alt="FlashCharge EV charging system" />
        </div>
      </div>
    </section>
  );
}

export default AboutUs;
