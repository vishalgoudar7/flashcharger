import "../styles/ChargingSolutions.css";

const solutions = [
  {
    title: "Home Charging",
    description: "Charge your EV at home with compact smart chargers",
    image: "/imges/chargesolutions/home.png",
    href: "#form",
    Icon: HomeIcon,
  },
  {
    title: "Commercial Charging",
    description:
      "Scalable charging solutions for businesses and public spaces",
    image: "/imges/chargesolutions/Commercial Charging.png",
    href: "#form",
    Icon: CommercialIcon,
  },
  {
    title: "Fleet Charging",
    description: "Efficient charging for delivery and logistics fleets",
    image: "/imges/chargesolutions/Fleet.png",
    href: "#form",
    Icon: FleetIcon,
  },
];

function ChargingSolutions() {
  return (
    <section className="charging-solutions" id="charging-solutions">
      <div className="charging-solutions__container">
        <div className="charging-solutions__header">
          <span className="charging-solutions__eyebrow">Flexible setup for every rider</span>
          <h2>Our Charging Solutions</h2>
          <p>
            FlashCharge powers homes, commercial hubs, and high-usage fleets
            with sleek charging systems built for modern electric mobility.
          </p>
        </div>

        <div className="charging-solutions__grid">
          {solutions.map(({ title, description, image, href, Icon }) => (
            <a className="charging-solutions__card" href={href} key={title}>
              <div className="charging-solutions__media">
                <img src={image} alt={title} loading="lazy" />
              </div>

              <div className="charging-solutions__content">
                <div className="charging-solutions__icon" aria-hidden="true">
                  <Icon />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" role="img" focusable="false">
      <path
        className="charging-solutions__icon-stroke"
        d="M4 11.5 12 5l8 6.5M6.5 10.5V19h11v-8.5M10 19v-5h4v5"
      />
    </svg>
  );
}

function CommercialIcon() {
  return (
    <svg viewBox="0 0 24 24" role="img" focusable="false">
      <path d="M5 4h10a2 2 0 0 1 2 2v13H7a2 2 0 0 0-2 2V4Z" />
      <path
        className="charging-solutions__icon-stroke"
        d="M9 8h4M9 11h4M9 14h4M17 9h2v10h-2M7 21h14"
      />
    </svg>
  );
}

function FleetIcon() {
  return (
    <svg viewBox="0 0 24 24" role="img" focusable="false">
      <path d="M3 7h11v8H3zM14 10h3.5l2.5 2.8V15H14z" />
      <path
        className="charging-solutions__icon-stroke"
        d="M7 18.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3ZM17 18.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3ZM14 16h1.5M3 16h2.5"
      />
    </svg>
  );
}

export default ChargingSolutions;
