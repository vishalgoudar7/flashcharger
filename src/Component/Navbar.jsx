import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

const brandLogo = `${process.env.PUBLIC_URL}/imges/logo%20(1).png`;

const primaryLinks = [
  { label: "Home", sectionId: "home", route: true },
  { label: "About", sectionId: "about-us" },
  { label: "Locations", sectionId: "locations" },
];

const businessLinks = [
  // { label: "Home Charging", sectionId: "charging-solutions" },
  // { label: "Commercial Charging", sectionId: "specifications" },
  // { label: "Fleet Solutions", sectionId: "how-it-works" },
];

const secondaryLinks = [
  // { label: "Blog & News", sectionId: "blog-news" },
  { label: "Contact", sectionId: "form" },
];

const trackedSections = [
  "about-us",
  "locations",
  "charging-solutions",
  "specifications",
  "how-it-works",
  "blog-news",
  "form",
];

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const dropdownRef = useRef(null);
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isBusinessOpen, setIsBusinessOpen] = useState(false);

  const businessSectionIds = useMemo(
    () => businessLinks.map((link) => link.sectionId),
    []
  );

  const closeMenus = () => {
    setIsMenuOpen(false);
    setIsBusinessOpen(false);
  };

  const updateRouteSection = (sectionId) => {
    const targetPath = sectionId === "home" ? "/" : `/#${sectionId}`;

    if (`${location.pathname}${location.hash}` !== targetPath) {
      navigate(targetPath, { replace: true });
    }
  };

  const scrollToSection = (sectionId, behavior = "smooth") => {
    if (sectionId === "home") {
      window.scrollTo({ top: 0, behavior });
      setActiveSection("home");
      return true;
    }

    const section = document.getElementById(sectionId);

    if (!section) {
      setActiveSection(sectionId);
      return false;
    }

    const top = section.getBoundingClientRect().top + window.scrollY - 118;
    window.scrollTo({ top, behavior });
    setActiveSection(sectionId);
    return true;
  };

  useEffect(() => {
    const updateActiveSection = () => {
      const currentHash = location.hash.replace("#", "");

      if (window.scrollY < 140 && !currentHash) {
        setActiveSection("home");
        return;
      }

      let currentSection = currentHash || "home";

      trackedSections.forEach((sectionId) => {
        const section = document.getElementById(sectionId);

        if (section && window.scrollY + 180 >= section.offsetTop) {
          currentSection = sectionId;
        }
      });

      setActiveSection(currentSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection);
    window.addEventListener("hashchange", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("hashchange", updateActiveSection);
    };
  }, [location.hash]);

  useEffect(() => {
    closeMenus();
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (location.pathname !== "/") {
      return undefined;
    }

    if (!location.hash) {
      return undefined;
    }

    const targetSection = location.hash.replace("#", "");
    const timerId = window.setTimeout(() => {
      scrollToSection(targetSection, "auto");
    }, 80);

    return () => window.clearTimeout(timerId);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsBusinessOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, []);

  const isLinkActive = (sectionId) => {
    if (sectionId === "home") {
      return activeSection === "home" && !location.hash;
    }

    return activeSection === sectionId || location.hash === `#${sectionId}`;
  };

  const isBusinessActive = businessSectionIds.some((sectionId) =>
    isLinkActive(sectionId)
  );

  const handleHomeClick = (event) => {
    event.preventDefault();
    closeMenus();
    setActiveSection("home");

    if (location.pathname !== "/") {
      navigate("/", { replace: true });
      window.setTimeout(() => scrollToSection("home"), 80);
      return;
    }

    updateRouteSection("home");
    scrollToSection("home");
  };

  const handleSectionClick = (event, sectionId) => {
    event.preventDefault();
    closeMenus();
    setActiveSection(sectionId);

    if (location.pathname !== "/") {
      navigate(`/#${sectionId}`, { replace: true });
      return;
    }

    updateRouteSection(sectionId);
    scrollToSection(sectionId);
  };

  const handleBusinessToggle = () => {
    setIsBusinessOpen((currentValue) => !currentValue);
  };

  return (
    <div className="navbar-wrapper">
      <nav className="navbar navbar-expand-lg flash-navbar">
        <div className="container-fluid flash-navbar__inner">
          <Link className="flash-navbar__brand" to="/" onClick={handleHomeClick}>
            <img
              className="flash-navbar__logo"
              src={brandLogo}
              alt="FlashCharge logo"
            />
            <span className="flash-navbar__brand-text">flashCharge</span>
          </Link>

          <button
            className={`navbar-toggler flash-navbar__toggler ${
              isMenuOpen ? "" : "collapsed"
            }`}
            type="button"
            aria-controls="flashNavbarNav"
            aria-expanded={isMenuOpen}
            aria-label="Toggle navigation"
            onClick={() => setIsMenuOpen((currentValue) => !currentValue)}
          >
            <span className="flash-navbar__toggler-icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>

          <div
            className={`collapse navbar-collapse flash-navbar__collapse ${
              isMenuOpen ? "show" : ""
            }`}
            id="flashNavbarNav"
          >
            <ul className="navbar-nav flash-navbar__nav">
              {primaryLinks.map((link) => (
                <li className="nav-item" key={link.label}>
                  {link.route ? (
                    <Link
                      className={`nav-link flash-navbar__link ${
                        isLinkActive(link.sectionId) ? "active-link" : ""
                      }`}
                      to="/"
                      onClick={handleHomeClick}
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      className={`nav-link flash-navbar__link ${
                        isLinkActive(link.sectionId) ? "active-link" : ""
                      }`}
                      href={`/#${link.sectionId}`}
                      onClick={(event) => handleSectionClick(event, link.sectionId)}
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}

              {businessLinks.length > 0 && (
                <li
                  className={`nav-item dropdown flash-navbar__dropdown ${
                    isBusinessOpen ? "show" : ""
                  }`}
                  ref={dropdownRef}
                  onMouseEnter={() => {
                    if (window.innerWidth >= 992) {
                      setIsBusinessOpen(true);
                    }
                  }}
                  onMouseLeave={() => {
                    if (window.innerWidth >= 992) {
                      setIsBusinessOpen(false);
                    }
                  }}
                >
                  <button
                    className={`nav-link dropdown-toggle flash-navbar__link flash-navbar__dropdown-toggle ${
                      isBusinessActive ? "active-link" : ""
                    } ${isBusinessOpen ? "show" : ""}`}
                    type="button"
                    aria-expanded={isBusinessOpen}
                    onClick={handleBusinessToggle}
                  >
                    Business
                  </button>

                  <ul
                    className={`dropdown-menu flash-navbar__dropdown-menu ${
                      isBusinessOpen ? "show" : ""
                    }`}
                  >
                    {businessLinks.map((link) => (
                      <li key={link.label}>
                        <a
                          className={`dropdown-item flash-navbar__dropdown-item ${
                            isLinkActive(link.sectionId) ? "active" : ""
                          }`}
                          href={`/#${link.sectionId}`}
                          onClick={(event) =>
                            handleSectionClick(event, link.sectionId)
                          }
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              )}

              {secondaryLinks.map((link) => (
                <li className="nav-item" key={link.label}>
                  <a
                    className={`nav-link flash-navbar__link ${
                      isLinkActive(link.sectionId) ? "active-link" : ""
                    }`}
                    href={`/#${link.sectionId}`}
                    onClick={(event) => handleSectionClick(event, link.sectionId)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
