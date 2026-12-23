
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
// import logo from "../assets/images/logo1.png";
import logo from "../assets/images/logo.svg";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const location = useLocation();

  // Navigation links
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Process", path: "/process" },
  ];

  // Services
  const serviceLinks = [
    { name: "Basic", path: "/services/basic" },
    { name: "Pro", path: "/services/pro" },
    { name: "Custom", path: "/services/custom" },
  ];

  // Sectors
  const sectorLinks = [
    { name: "Construction", path: "/sectors/construction" },
    { name: "Agriculture", path: "/sectors/agriculture" },
    { name: "Mining", path: "/sectors/mining" },
    { name: "Urban Planning", path: "/sectors/urban-planning" },
    { name: "Infrastructure", path: "/sectors/infrastructure" },
    { name: "Corridor Mapping", path: "/sectors/corridor-mapping" },
  ];

  const dropdownGroups = [
    {
      name: "Services",
      key: "services",
      links: serviceLinks,
    },
    {
      name: "Sectors",
      key: "sectors",
      links: sectorLinks,
    },
  ];

  // Close mobile menu
  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMobileExpanded(null);
  };

  // Mobile dropdown
  const toggleMobileDropdown = (name) => {
    setMobileExpanded((current) =>
      current === name ? null : name
    );
  };

  // Desktop dropdown
  const toggleDesktopDropdown = (name) => {
    setActiveDropdown((current) =>
      current === name ? null : name
    );
  };

  // Scroll detection
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 60);
          ticking = false;
        });

        ticking = true;
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close all dropdowns and mobile menu after route change
  useEffect(() => {
    setActiveDropdown(null);
    closeMobileMenu();
  }, [location.pathname]);

  // Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeMobileMenu();
        setActiveDropdown(null);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <style>{`

        /* =========================================
           NAVBAR GLOBAL SCOPE
        ========================================= */

        .oqlo-navbar,
        .oqlo-navbar *,
        .oqlo-mobile-menu,
        .oqlo-mobile-menu * {
          box-sizing: border-box;
        }

        /* =========================================
           MAIN NAVBAR
        ========================================= */

        .oqlo-navbar {
          --nav-white: #ffffff;
          --nav-dark: #030712;
          --nav-blue: #56CBE8;
          --nav-slate: #4B5563;

          position: fixed;
          z-index: 1500;

          top: 16px;
          left: 50%;
          transform: translateX(-50%);

          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;

          width: min(1250px, calc(100% - 32px));
          height: 72px;

          margin: 0;
          padding: 0 30px 0 34px;

          background: rgba(255, 255, 255, 0.94);

          border: 1px solid rgba(0,0,0,0.045);
          border-radius: 14px;

          box-shadow:
            0 1px 2px rgba(0,0,0,0.04),
            0 24px 40px -18px rgba(20,30,60,0.20);

          -webkit-backdrop-filter: blur(18px);
          backdrop-filter: blur(18px);

          transition:
            width 420ms cubic-bezier(.22,1,.36,1),
            height 420ms cubic-bezier(.22,1,.36,1),
            top 420ms cubic-bezier(.22,1,.36,1),
            left 420ms cubic-bezier(.22,1,.36,1),
            right 420ms cubic-bezier(.22,1,.36,1),
            transform 420ms cubic-bezier(.22,1,.36,1),
            padding 420ms cubic-bezier(.22,1,.36,1),
            border-radius 420ms cubic-bezier(.22,1,.36,1),
            box-shadow 420ms ease,
            background 420ms ease;
        }

        /* =========================================
           LOGO
        ========================================= */

        .oqlo-navbar .nav-logo {
          display: flex;
          align-items: center;
          justify-self: start;
          flex-shrink: 0;
        }

        .oqlo-navbar .nav-logo a {
          display: inline-flex;
          align-items: center;
          text-decoration: none;
        }

        .oqlo-navbar .nav-logo img {
          display: block;
          width: 120px;
          height: auto;
          max-height: 45px;
          object-fit: contain;
        }

        /* =========================================
           DESKTOP NAVIGATION
        ========================================= */

        .oqlo-navbar .nav-right {
          grid-column: 2 / 4;

          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 22px;
        }

        .oqlo-navbar .nav-items ul {
          display: flex;
          align-items: center;
          gap: 18px;

          margin: 0;
          padding: 0;
          list-style: none;
        }

        .oqlo-navbar .nav-items > ul > li {
          position: relative;

          display: inline-flex;
          align-items: center;

          padding: 10px 0;
        }

        .oqlo-navbar .nav-items li > a,
        .oqlo-navbar .nav-dropdown-trigger {
          position: relative;

          color: var(--nav-slate);

          font-family: inherit;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.15px;

          text-decoration: none;
          white-space: nowrap;

          transition: color 200ms ease;
        }

        .oqlo-navbar .nav-dropdown-trigger {
          display: inline-flex;
          align-items: center;
          gap: 5px;

          padding: 0;
          border: none;
          background: transparent;
          cursor: pointer;
        }

        .oqlo-navbar .nav-items li > a:hover,
        .oqlo-navbar .nav-dropdown-trigger:hover,
        .oqlo-navbar .nav-dropdown-trigger.active {
          color: var(--nav-dark);
        }

        /* Underline */

        .oqlo-navbar .nav-items > ul > li::after {
          content: "";

          position: absolute;
          left: 0;
          bottom: 1px;

          width: 100%;
          height: 2px;

          border-radius: 5px;
          background: var(--nav-blue);

          transform: scaleX(0);
          transform-origin: left;

          transition: transform 220ms ease;
        }

        .oqlo-navbar .nav-items > ul > li:hover::after,
        .oqlo-navbar .nav-items > ul > li:focus-within::after {
          transform: scaleX(1);
        }

        /* =========================================
           DESKTOP DROPDOWN
        ========================================= */

        .oqlo-navbar .nav-dropdown {
          position: relative;
        }

        .oqlo-navbar .dropdown-menu {
          position: absolute;
          top: 100%;
          left: -12px;

          display: flex;
          flex-direction: column;
          gap: 1px;

          min-width: 190px;

          margin: 0;
          padding: 7px;

          list-style: none;

          background: #ffffff;
          border: 1px solid #E5E7EB;
          border-radius: 10px;

          box-shadow: 0 14px 30px rgba(3,7,18,0.12);

          opacity: 0;
          visibility: hidden;
          pointer-events: none;

          transform: translateY(5px);

          transition:
            opacity 180ms ease,
            transform 180ms ease,
            visibility 180ms ease;

          z-index: 1600;
        }

        /*
          IMPORTANT:
          Dropdown visibility is controlled only by React state.
          Removed :hover and :focus-within visibility rules.
          This prevents dropdowns staying open after navigation.
        */

        .oqlo-navbar .nav-dropdown.dropdown-open .dropdown-menu {
          opacity: 1;
          visibility: visible;
          pointer-events: auto;
          transform: translateY(0);
        }

        .oqlo-navbar .dropdown-menu li {
          display: block;
          width: 100%;
          padding: 0;
        }

        .oqlo-navbar .dropdown-menu li::after {
          display: none;
        }

        .oqlo-navbar .dropdown-menu li a {
          display: block;
          width: 100%;

          padding: 10px 12px;

          color: #4B5563;
          font-size: 13px;
          font-weight: 600;
          line-height: 1.35;

          border-radius: 6px;
          text-decoration: none;

          transition:
            color 180ms ease,
            background 180ms ease,
            padding 180ms ease;
        }

        .oqlo-navbar .dropdown-menu li a:hover {
          color: #030712;
          background: #EAF9FD;
          padding-left: 17px;
        }

        /* =========================================
           GET DEMO BUTTON
        ========================================= */

        .oqlo-navbar .nav-button {
          position: relative;
          display: inline-block;
          flex-shrink: 0;
          overflow: hidden;

          border: 1px solid var(--nav-blue);
          border-radius: 9px;
          background: var(--nav-blue);

          transition:
            transform 180ms ease,
            box-shadow 180ms ease;
        }

        .oqlo-navbar .nav-button .anim-layer {
          position: absolute;
          top: 0;
          left: 50%;

          width: 0;
          height: 100%;

          background: #172554;

          transition:
            width 280ms ease,
            left 280ms ease;
        }

        .oqlo-navbar .nav-button:hover .anim-layer {
          left: 0;
          width: 100%;
        }

        .oqlo-navbar .nav-button a {
          position: relative;
          z-index: 1;

          display: block;
          padding: 12px 17px;

          color: var(--nav-dark);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.5px;

          text-decoration: none;
          white-space: nowrap;

          transition: color 250ms ease;
        }

        .oqlo-navbar .nav-button:hover a {
          color: #ffffff;
        }

        .oqlo-navbar .nav-button:hover {
          box-shadow: 0 7px 18px rgba(86,203,232,0.25);
          transform: translateY(-1px);
        }

        /* =========================================
           HAMBURGER
        ========================================= */

        .oqlo-navbar .hamburger-menu {
          display: none;
          justify-self: end;

          padding: 5px;
          border: none;

          background: transparent;
          color: var(--nav-dark);

          font-size: 28px;
          line-height: 1;
          cursor: pointer;
        }

        /* =========================================
           MOBILE FULL SCREEN MENU
        ========================================= */

        .oqlo-mobile-menu {
          --nav-white: #ffffff;
          --nav-dark: #030712;
          --nav-blue: #56CBE8;

          position: fixed;
          inset: 0;
          z-index: 3000;

          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;

          width: 100%;
          height: 100vh;
          height: 100dvh;

          overflow-y: auto;
          padding: 75px 20px 35px;

          background: var(--nav-dark);

          opacity: 0;
          visibility: hidden;
          pointer-events: none;

          transform: translateX(-100%);

          transition:
            transform 350ms ease,
            opacity 350ms ease,
            visibility 350ms ease;
        }

        .oqlo-mobile-menu.open {
          opacity: 1;
          visibility: visible;
          pointer-events: auto;
          transform: translateX(0);
        }

        .oqlo-mobile-menu .mobile-nav-items {
          width: 100%;
          text-align: center;
        }

        .oqlo-mobile-menu .mobile-nav-list {
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .oqlo-mobile-menu .mobile-nav-list > li {
          position: relative;
          width: 100%;
          margin: 7px auto;
          padding: 7px 15px;
        }

        .oqlo-mobile-menu .mobile-nav-list > li > a {
          color: var(--nav-white);
          font-size: 18px;
          font-weight: 700;
          text-decoration: none;
          transition: color 200ms ease;
        }

        .oqlo-mobile-menu .mobile-nav-list > li > a:hover {
          color: var(--nav-blue);
        }

        /* Mobile dropdown button */

        .oqlo-mobile-menu .mobile-dropdown-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;

          width: 100%;
          padding: 5px;

          color: var(--nav-blue);
          font-family: inherit;
          font-size: 17px;
          font-weight: 800;

          border: none;
          background: transparent;
          cursor: pointer;
        }

        .oqlo-mobile-menu .mobile-dropdown-arrow {
          display: inline-block;
          font-size: 12px;
          transition: transform 200ms ease;
        }

        .oqlo-mobile-menu
        .mobile-dropdown-button.expanded
        .mobile-dropdown-arrow {
          transform: rotate(180deg);
        }

        /* Mobile dropdown options */

        .oqlo-mobile-menu .mobile-sub-links {
          display: none;

          width: 100%;
          margin: 6px 0 0;
          padding: 5px 0;

          list-style: none;
          background: rgba(255,255,255,0.055);
          border-radius: 10px;
        }

        .oqlo-mobile-menu .mobile-sub-links.expanded {
          display: block;
          animation: oqloMobileDropdownIn 220ms ease;
        }

        @keyframes oqloMobileDropdownIn {
          from {
            opacity: 0;
            transform: translateY(-5px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .oqlo-mobile-menu .mobile-sub-links li {
          margin: 0;
          padding: 8px 12px;
        }

        .oqlo-mobile-menu .mobile-sub-links li a {
          color: #D1D5DB;
          font-size: 15px;
          font-weight: 500;
          text-decoration: none;
          transition: color 180ms ease;
        }

        .oqlo-mobile-menu .mobile-sub-links li a:hover {
          color: var(--nav-blue);
        }

        /* Mobile demo button */

        .oqlo-mobile-menu .mobile-nav-button {
          position: relative;
          display: inline-block;
          overflow: hidden;

          margin-top: 20px;

          border: 1px solid var(--nav-blue);
          border-radius: 9px;
          background: var(--nav-blue);
        }

        .oqlo-mobile-menu .mobile-nav-button .anim-layer {
          position: absolute;
          top: 0;
          left: 50%;

          width: 0;
          height: 100%;

          background: #ffffff;

          transition:
            width 280ms ease,
            left 280ms ease;
        }

        .oqlo-mobile-menu .mobile-nav-button:hover .anim-layer {
          width: 100%;
          left: 0;
        }

        .oqlo-mobile-menu .mobile-nav-button a {
          position: relative;
          z-index: 1;

          display: block;
          padding: 12px 25px;

          color: var(--nav-dark);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.6px;
          text-decoration: none;
        }

        /* Mobile close button */

        .oqlo-mobile-menu .hamburger-cross {
          position: absolute;
          top: 18px;
          right: 22px;

          display: block;
          padding: 5px;
          border: none;

          background: transparent;
          color: var(--nav-blue);

          font-size: 36px;
          line-height: 1;
          cursor: pointer;

          transition:
            transform 220ms ease,
            color 220ms ease;
        }

        .oqlo-mobile-menu .hamburger-cross:hover {
          color: #ffffff;
          transform: rotate(90deg);
        }

        /* Accessibility */

        .oqlo-navbar a:focus-visible,
        .oqlo-navbar button:focus-visible,
        .oqlo-mobile-menu a:focus-visible,
        .oqlo-mobile-menu button:focus-visible {
          outline: 2px solid #0186ff;
          outline-offset: 3px;
        }

        /* =========================================
           DESKTOP-ONLY SCROLLED NAVBAR
           Only screens wider than 1100px
        ========================================= */

        @media (min-width: 1101px) {

          .oqlo-navbar.is-scrolled {
            top: 12px;
            left: auto;
            right: 20px;

            transform: translateX(0);

            display: flex;
            justify-content: flex-end;

            width: fit-content;
            max-width: calc(100% - 40px);
            height: 54px;

            padding: 0 17px;

            background: rgba(255,255,255,0.88);

            border: 1px solid rgba(255,255,255,0.8);
            border-radius: 12px;

            box-shadow: 0 7px 28px rgba(20,30,60,0.14);

            -webkit-backdrop-filter: blur(22px) saturate(1.4);
            backdrop-filter: blur(22px) saturate(1.4);
          }

          .oqlo-navbar.is-scrolled .nav-logo {
            display: none;
          }

          .oqlo-navbar.is-scrolled .nav-right {
            grid-column: auto;
            gap: 15px;
          }

          .oqlo-navbar.is-scrolled .nav-items ul {
            gap: 15px;
          }

          .oqlo-navbar.is-scrolled .nav-items li > a,
          .oqlo-navbar.is-scrolled .nav-dropdown-trigger {
            font-size: 12px;
            font-weight: 700;
          }

          .oqlo-navbar.is-scrolled .nav-items > ul > li {
            padding: 8px 0;
          }

          .oqlo-navbar.is-scrolled .nav-button a {
            padding: 9px 13px;
            font-size: 10px;
          }
        }

        /* =========================================
           TABLET
           Navbar does not shrink on scroll
        ========================================= */

        @media (max-width: 1100px) and (min-width: 771px) {

          .oqlo-navbar {
            width: calc(100% - 28px);
            padding: 0 18px 0 22px;
          }

          .oqlo-navbar .nav-right {
            gap: 13px;
          }

          .oqlo-navbar .nav-items ul {
            gap: 12px;
          }

          .oqlo-navbar .nav-items li > a,
          .oqlo-navbar .nav-dropdown-trigger {
            font-size: 13px;
          }

          .oqlo-navbar .nav-logo img {
            width: 108px;
          }

          .oqlo-navbar .nav-button a {
            padding: 11px 13px;
            font-size: 11px;
          }
        }

        /* =========================================
           MOBILE
           Navbar does not shrink on scroll
        ========================================= */

        @media (max-width: 770px) {

          .oqlo-navbar {
            display: flex;
            justify-content: space-between;

            width: calc(100% - 28px);
            height: 66px;

            padding: 0 18px;

            border-radius: 12px;
          }

          .oqlo-navbar .nav-logo img {
            width: 105px;
          }

          .oqlo-navbar .nav-right {
            display: none;
          }

          .oqlo-navbar .hamburger-menu {
            display: block;
          }

          .oqlo-mobile-menu .mobile-nav-list > li > a {
            font-size: 18px;
          }

          .oqlo-mobile-menu .mobile-dropdown-button {
            font-size: 17px;
          }

          .oqlo-mobile-menu .mobile-sub-links li a {
            font-size: 15px;
          }
        }

        /* Small mobile */

        @media (max-width: 380px) {

          .oqlo-navbar {
            width: calc(100% - 20px);
            height: 62px;
            padding: 0 13px;
          }

          .oqlo-navbar .nav-logo img {
            width: 95px;
          }

          .oqlo-navbar .hamburger-menu {
            font-size: 25px;
          }

          .oqlo-mobile-menu {
            padding-top: 68px;
          }

          .oqlo-mobile-menu .mobile-nav-list > li > a {
            font-size: 16px;
          }

          .oqlo-mobile-menu .mobile-dropdown-button {
            font-size: 15px;
          }

          .oqlo-mobile-menu .mobile-sub-links li a {
            font-size: 14px;
          }

          .oqlo-mobile-menu .hamburger-cross {
            font-size: 32px;
            right: 18px;
          }
        }

        /* Large desktop */

        @media (min-width: 1400px) {

          .oqlo-navbar {
            width: min(1320px, calc(100% - 48px));
          }

          .oqlo-navbar .nav-logo img {
            width: 125px;
          }

          .oqlo-navbar .nav-items ul {
            gap: 23px;
          }

          .oqlo-navbar .nav-items li > a,
          .oqlo-navbar .nav-dropdown-trigger {
            font-size: 14px;
          }
        }

        /* Reduced motion */

        @media (prefers-reduced-motion: reduce) {

          .oqlo-navbar *,
          .oqlo-mobile-menu * {
            transition-duration: 0.01ms !important;
            animation-duration: 0.01ms !important;
          }
        }

      `}</style>

      {/* DESKTOP NAVBAR */}

      <nav
        className={`oqlo-navbar ${isScrolled ? "is-scrolled" : ""}`}
        aria-label="Main navigation"
      >

        {/* LOGO */}

        <div className="nav-logo">
          <Link to="/" aria-label="OQLO.AI Home">
            <img
              src={logo}
              alt="OQLO.AI Logo"
            />
          </Link>
        </div>

        {/* DESKTOP LINKS */}

        <div className="nav-right">

          <div className="nav-items">

            <ul>

              {/* HOME AND PROCESS */}

              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.path}>
                    {link.name}
                  </Link>
                </li>
              ))}

              {/* SERVICES AND SECTORS */}

              {dropdownGroups.map((group) => (
                <li
                  key={group.key}
                  className={`nav-dropdown ${
                    activeDropdown === group.key
                      ? "dropdown-open"
                      : ""
                  }`}
                  onMouseEnter={() =>
                    setActiveDropdown(group.key)
                  }
                  onMouseLeave={() =>
                    setActiveDropdown((current) =>
                      current === group.key ? null : current
                    )
                  }
                >

                  <button
                    type="button"
                    className={`nav-dropdown-trigger ${
                      activeDropdown === group.key ? "active" : ""
                    }`}
                    aria-expanded={activeDropdown === group.key}
                    onClick={() =>
                      toggleDesktopDropdown(group.key)
                    }
                  >
                    {group.name}
                    <span aria-hidden="true">▾</span>
                  </button>

                  <ul className="dropdown-menu">

                    {group.links.map((link) => (
                      <li key={link.path}>
                        <Link
                          to={link.path}
                          onClick={() => setActiveDropdown(null)}
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))}

                  </ul>

                </li>
              ))}

              {/* BLOGS */}

              <li>
                <Link to="/blogs">
                  Blogs
                </Link>
              </li>

              {/* ABOUT */}

              <li>
                <Link to="/about">
                  About
                </Link>
              </li>

            </ul>

          </div>

          {/* GET DEMO */}

          <div className="nav-button">
            <div className="anim-layer"></div>

            <Link to="/contact">
              GET DEMO
            </Link>
          </div>

        </div>

        {/* MOBILE HAMBURGER */}

        <button
          type="button"
          className="hamburger-menu"
          aria-label="Open mobile navigation"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen(true)}
        >
          &#9776;
        </button>

      </nav>

      {/* MOBILE FULL SCREEN MENU */}

      <div
        className={`oqlo-mobile-menu ${
          mobileMenuOpen ? "open" : ""
        }`}
        aria-hidden={!mobileMenuOpen}
        inert={!mobileMenuOpen}
      >

        {/* CLOSE BUTTON */}

        <button
          type="button"
          className="hamburger-cross"
          aria-label="Close mobile navigation"
          onClick={closeMobileMenu}
        >
          &#10006;
        </button>

        <div className="mobile-nav-items">

          <ul className="mobile-nav-list">

            {/* HOME AND PROCESS */}

            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  onClick={closeMobileMenu}
                >
                  {link.name}
                </Link>
              </li>
            ))}

            {/* SERVICES AND SECTORS */}

            {dropdownGroups.map((group) => (
              <li
                key={group.key}
                className="mobile-dropdown"
              >

                <button
                  type="button"
                  className={`mobile-dropdown-button ${
                    mobileExpanded === group.key ? "expanded" : ""
                  }`}
                  onClick={() =>
                    toggleMobileDropdown(group.key)
                  }
                  aria-expanded={mobileExpanded === group.key}
                >
                  {group.name}

                  <span className="mobile-dropdown-arrow">
                    ▼
                  </span>
                </button>

                <ul
                  className={`mobile-sub-links ${
                    mobileExpanded === group.key ? "expanded" : ""
                  }`}
                  aria-hidden={mobileExpanded !== group.key}
                >

                  {group.links.map((link) => (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        onClick={closeMobileMenu}
                        tabIndex={
                          mobileExpanded === group.key ? 0 : -1
                        }
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}

                </ul>

              </li>
            ))}

            {/* BLOGS */}

            <li>
              <Link
                to="/blogs"
                onClick={closeMobileMenu}
              >
                Blogs
              </Link>
            </li>

            {/* ABOUT */}

            <li>
              <Link
                to="/about"
                onClick={closeMobileMenu}
              >
                About
              </Link>
            </li>

          </ul>

        </div>

        {/* MOBILE GET DEMO */}

        <div className="mobile-nav-button">
          <div className="anim-layer"></div>

          <Link
            to="/contact"
            onClick={closeMobileMenu}
          >
            GET DEMO
          </Link>
        </div>

      </div>
    </>
  );
}

// import React, { useState, useEffect } from "react";
// import { Link, useLocation } from "react-router-dom";
// import logo from "../assets/images/logo1.png";

// export default function Navbar() {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [activeDropdown, setActiveDropdown] = useState(null);
//   const [mobileExpanded, setMobileExpanded] = useState(null);
//   const [isScrolled, setIsScrolled] = useState(false);

//   const location = useLocation();

//   // Navigation links
//   const navLinks = [
//     { name: "Home", path: "/" },
//     { name: "Process", path: "/process" },
//   ];

//   // Services
//   const serviceLinks = [
//     { name: "Basic", path: "/services/basic" },
//     { name: "Pro", path: "/services/pro" },
//     { name: "Custom", path: "/services/custom" },
//   ];

//   // Sectors
//   const sectorLinks = [
//     { name: "Construction", path: "/sectors/construction" },
//     { name: "Agriculture", path: "/sectors/agriculture" },
//     { name: "Mining", path: "/sectors/mining" },
//     { name: "Urban Planning", path: "/sectors/urban-planning" },
//   ];

//   const dropdownGroups = [
//     {
//       name: "Services",
//       key: "services",
//       links: serviceLinks,
//     },
//     {
//       name: "Sectors",
//       key: "sectors",
//       links: sectorLinks,
//     },
//   ];

//   // Close mobile menu
//   const closeMobileMenu = () => {
//     setMobileMenuOpen(false);
//     setMobileExpanded(null);
//   };

//   // Mobile dropdown
//   const toggleMobileDropdown = (name) => {
//     setMobileExpanded((current) =>
//       current === name ? null : name
//     );
//   };

//   // Desktop dropdown
//   const toggleDesktopDropdown = (name) => {
//     setActiveDropdown((current) =>
//       current === name ? null : name
//     );
//   };

//   // Scroll detection
//   useEffect(() => {
//     let ticking = false;

//     const handleScroll = () => {
//       if (!ticking) {
//         window.requestAnimationFrame(() => {
//           setIsScrolled(window.scrollY > 60);
//           ticking = false;
//         });

//         ticking = true;
//       }
//     };

//     handleScroll();

//     window.addEventListener("scroll", handleScroll, {
//       passive: true,
//     });

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, []);

//   // Close menus on route change
//   useEffect(() => {
//     closeMobileMenu();
//     setActiveDropdown(null);
//   }, [location.pathname]);

//   // Escape key
//   useEffect(() => {
//     const handleEscape = (event) => {
//       if (event.key === "Escape") {
//         closeMobileMenu();
//         setActiveDropdown(null);
//       }
//     };

//     document.addEventListener("keydown", handleEscape);

//     return () => {
//       document.removeEventListener("keydown", handleEscape);
//     };
//   }, []);

//   // Prevent background scroll when mobile menu is open
//   useEffect(() => {
//     if (mobileMenuOpen) {
//       document.body.style.overflow = "hidden";
//     } else {
//       document.body.style.overflow = "";
//     }

//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [mobileMenuOpen]);

//   return (
//     <>
//       <style>{`

//         /* =========================================
//            NAVBAR GLOBAL SCOPE
//         ========================================= */

//         .oqlo-navbar,
//         .oqlo-navbar *,
//         .oqlo-mobile-menu,
//         .oqlo-mobile-menu * {
//           box-sizing: border-box;
//         }

//         /* =========================================
//            MAIN NAVBAR
//            FIXED OVERLAY - DOES NOT OCCUPY PAGE SPACE
//         ========================================= */

//         .oqlo-navbar {
//           --nav-white: #ffffff;
//           --nav-dark: #030712;
//           --nav-blue: #56CBE8;
//           --nav-slate: #4B5563;

//           position: fixed;
//           z-index: 1500;

//           top: 16px;
//           left: 50%;
//           transform: translateX(-50%);

//           display: grid;
//           grid-template-columns: 1fr auto 1fr;
//           align-items: center;

//           width: min(1250px, calc(100% - 32px));
//           height: 72px;

//           margin: 0;
//           padding: 0 30px 0 34px;

//           background: rgba(255, 255, 255, 0.94);

//           border: 1px solid rgba(0,0,0,0.045);
//           border-radius: 14px;

//           box-shadow:
//             0 1px 2px rgba(0,0,0,0.04),
//             0 24px 40px -18px rgba(20,30,60,0.20);

//           -webkit-backdrop-filter: blur(18px);
//           backdrop-filter: blur(18px);

//           transition:
//             width 420ms cubic-bezier(.22,1,.36,1),
//             height 420ms cubic-bezier(.22,1,.36,1),
//             top 420ms cubic-bezier(.22,1,.36,1),
//             left 420ms cubic-bezier(.22,1,.36,1),
//             right 420ms cubic-bezier(.22,1,.36,1),
//             transform 420ms cubic-bezier(.22,1,.36,1),
//             padding 420ms cubic-bezier(.22,1,.36,1),
//             border-radius 420ms cubic-bezier(.22,1,.36,1),
//             box-shadow 420ms ease,
//             background 420ms ease;
//         }

//         /* =========================================
//            SCROLLED NAVBAR
//         ========================================= */

//         .oqlo-navbar.is-scrolled {
//           top: 12px;
//           left: auto;
//           right: 20px;

//           transform: translateX(0);

//           display: flex;
//           justify-content: flex-end;

//           width: fit-content;
//           max-width: calc(100% - 40px);
//           height: 54px;

//           padding: 0 17px;

//           background: rgba(255,255,255,0.88);

//           border: 1px solid rgba(255,255,255,0.8);
//           border-radius: 12px;

//           box-shadow: 0 7px 28px rgba(20,30,60,0.14);

//           -webkit-backdrop-filter: blur(22px) saturate(1.4);
//           backdrop-filter: blur(22px) saturate(1.4);
//         }

//         .oqlo-navbar.is-scrolled .nav-logo {
//           display: none;
//         }

//         /* =========================================
//            LOGO
//         ========================================= */

//         .oqlo-navbar .nav-logo {
//           display: flex;
//           align-items: center;
//           justify-self: start;
//           flex-shrink: 0;
//         }

//         .oqlo-navbar .nav-logo a {
//           display: inline-flex;
//           align-items: center;
//           text-decoration: none;
//         }

//         .oqlo-navbar .nav-logo img {
//           display: block;
//           width: 120px;
//           height: auto;
//           max-height: 45px;
//           object-fit: contain;
//         }

//         /* =========================================
//            DESKTOP NAVIGATION
//         ========================================= */

//         .oqlo-navbar .nav-right {
//           grid-column: 2 / 4;

//           display: flex;
//           align-items: center;
//           justify-content: flex-end;
//           gap: 22px;
//         }

//         .oqlo-navbar .nav-items ul {
//           display: flex;
//           align-items: center;
//           gap: 18px;

//           margin: 0;
//           padding: 0;
//           list-style: none;
//         }

//         .oqlo-navbar .nav-items > ul > li {
//           position: relative;

//           display: inline-flex;
//           align-items: center;

//           padding: 10px 0;
//         }

//         .oqlo-navbar .nav-items li > a,
//         .oqlo-navbar .nav-dropdown-trigger {
//           position: relative;

//           color: var(--nav-slate);

//           font-family: inherit;
//           font-size: 14px;
//           font-weight: 700;
//           letter-spacing: 0.15px;

//           text-decoration: none;
//           white-space: nowrap;

//           transition: color 200ms ease;
//         }

//         .oqlo-navbar .nav-dropdown-trigger {
//           display: inline-flex;
//           align-items: center;
//           gap: 5px;

//           padding: 0;
//           border: none;
//           background: transparent;
//           cursor: pointer;
//         }

//         .oqlo-navbar .nav-items li > a:hover,
//         .oqlo-navbar .nav-dropdown-trigger:hover,
//         .oqlo-navbar .nav-dropdown-trigger.active {
//           color: var(--nav-dark);
//         }

//         /* Underline */

//         .oqlo-navbar .nav-items > ul > li::after {
//           content: "";

//           position: absolute;
//           left: 0;
//           bottom: 1px;

//           width: 100%;
//           height: 2px;

//           border-radius: 5px;
//           background: var(--nav-blue);

//           transform: scaleX(0);
//           transform-origin: left;

//           transition: transform 220ms ease;
//         }

//         .oqlo-navbar .nav-items > ul > li:hover::after,
//         .oqlo-navbar .nav-items > ul > li:focus-within::after {
//           transform: scaleX(1);
//         }

//         /* =========================================
//            DESKTOP DROPDOWN
//         ========================================= */

//         .oqlo-navbar .nav-dropdown {
//           position: relative;
//         }

//         .oqlo-navbar .dropdown-menu {
//           position: absolute;
//           top: 100%;
//           left: -12px;

//           display: flex;
//           flex-direction: column;
//           gap: 1px;

//           min-width: 190px;

//           margin: 0;
//           padding: 7px;

//           list-style: none;

//           background: #ffffff;
//           border: 1px solid #E5E7EB;
//           border-radius: 10px;

//           box-shadow: 0 14px 30px rgba(3,7,18,0.12);

//           opacity: 0;
//           visibility: hidden;
//           pointer-events: none;

//           transform: translateY(5px);

//           transition:
//             opacity 180ms ease,
//             transform 180ms ease,
//             visibility 180ms ease;

//           z-index: 1600;
//         }

//         .oqlo-navbar .nav-dropdown:hover .dropdown-menu,
//         .oqlo-navbar .nav-dropdown.dropdown-open .dropdown-menu,
//         .oqlo-navbar .nav-dropdown:focus-within .dropdown-menu {
//           opacity: 1;
//           visibility: visible;
//           pointer-events: auto;
//           transform: translateY(0);
//         }

//         .oqlo-navbar .dropdown-menu li {
//           display: block;
//           width: 100%;
//           padding: 0;
//         }

//         .oqlo-navbar .dropdown-menu li::after {
//           display: none;
//         }

//         .oqlo-navbar .dropdown-menu li a {
//           display: block;
//           width: 100%;

//           padding: 10px 12px;

//           color: #4B5563;
//           font-size: 13px;
//           font-weight: 600;
//           line-height: 1.35;

//           border-radius: 6px;
//           text-decoration: none;

//           transition:
//             color 180ms ease,
//             background 180ms ease,
//             padding 180ms ease;
//         }

//         .oqlo-navbar .dropdown-menu li a:hover {
//           color: #030712;
//           background: #EAF9FD;
//           padding-left: 17px;
//         }

//         /* =========================================
//            SCROLLED DESKTOP NAVBAR
//         ========================================= */

//         .oqlo-navbar.is-scrolled .nav-right {
//           grid-column: auto;
//           gap: 15px;
//         }

//         .oqlo-navbar.is-scrolled .nav-items ul {
//           gap: 15px;
//         }

//         .oqlo-navbar.is-scrolled .nav-items li > a,
//         .oqlo-navbar.is-scrolled .nav-dropdown-trigger {
//           font-size: 12px;
//           font-weight: 700;
//         }

//         .oqlo-navbar.is-scrolled .nav-items > ul > li {
//           padding: 8px 0;
//         }

//         .oqlo-navbar.is-scrolled .nav-button a {
//           padding: 9px 13px;
//           font-size: 10px;
//         }

//         /* =========================================
//            GET DEMO BUTTON
//         ========================================= */

//         .oqlo-navbar .nav-button {
//           position: relative;
//           display: inline-block;
//           flex-shrink: 0;
//           overflow: hidden;

//           border: 1px solid var(--nav-blue);
//           border-radius: 9px;
//           background: var(--nav-blue);

//           transition:
//             transform 180ms ease,
//             box-shadow 180ms ease;
//         }

//         .oqlo-navbar .nav-button .anim-layer {
//           position: absolute;
//           top: 0;
//           left: 50%;

//           width: 0;
//           height: 100%;

//           background: #172554;

//           transition:
//             width 280ms ease,
//             left 280ms ease;
//         }

//         .oqlo-navbar .nav-button:hover .anim-layer {
//           left: 0;
//           width: 100%;
//         }

//         .oqlo-navbar .nav-button a {
//           position: relative;
//           z-index: 1;

//           display: block;
//           padding: 12px 17px;

//           color: var(--nav-dark);
//           font-size: 12px;
//           font-weight: 800;
//           letter-spacing: 0.5px;

//           text-decoration: none;
//           white-space: nowrap;

//           transition: color 250ms ease;
//         }

//         .oqlo-navbar .nav-button:hover a {
//           color: #ffffff;
//         }

//         .oqlo-navbar .nav-button:hover {
//           box-shadow: 0 7px 18px rgba(86,203,232,0.25);
//           transform: translateY(-1px);
//         }

//         /* =========================================
//            HAMBURGER
//         ========================================= */

//         .oqlo-navbar .hamburger-menu {
//           display: none;
//           justify-self: end;

//           padding: 5px;
//           border: none;

//           background: transparent;
//           color: var(--nav-dark);

//           font-size: 28px;
//           line-height: 1;
//           cursor: pointer;
//         }

//         /* =========================================
//            MOBILE FULL SCREEN MENU
//         ========================================= */

//         .oqlo-mobile-menu {
//           --nav-white: #ffffff;
//           --nav-dark: #030712;
//           --nav-blue: #56CBE8;

//           position: fixed;
//           inset: 0;
//           z-index: 3000;

//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           justify-content: flex-start;

//           width: 100%;
//           height: 100vh;
//           height: 100dvh;

//           overflow-y: auto;
//           padding: 75px 20px 35px;

//           background: var(--nav-dark);

//           opacity: 0;
//           visibility: hidden;
//           pointer-events: none;

//           transform: translateX(-100%);

//           transition:
//             transform 350ms ease,
//             opacity 350ms ease,
//             visibility 350ms ease;
//         }

//         .oqlo-mobile-menu.open {
//           opacity: 1;
//           visibility: visible;
//           pointer-events: auto;
//           transform: translateX(0);
//         }

//         .oqlo-mobile-menu .mobile-nav-items {
//           width: 100%;
//           text-align: center;
//         }

//         .oqlo-mobile-menu .mobile-nav-list {
//           margin: 0;
//           padding: 0;
//           list-style: none;
//         }

//         .oqlo-mobile-menu .mobile-nav-list > li {
//           position: relative;
//           width: 100%;
//           margin: 7px auto;
//           padding: 7px 15px;
//         }

//         .oqlo-mobile-menu .mobile-nav-list > li > a {
//           color: var(--nav-white);
//           font-size: 18px;
//           font-weight: 700;
//           text-decoration: none;
//           transition: color 200ms ease;
//         }

//         .oqlo-mobile-menu .mobile-nav-list > li > a:hover {
//           color: var(--nav-blue);
//         }

//         /* Mobile dropdown button */

//         .oqlo-mobile-menu .mobile-dropdown-button {
//           display: inline-flex;
//           align-items: center;
//           justify-content: center;
//           gap: 8px;

//           width: 100%;
//           padding: 5px;

//           color: var(--nav-blue);
//           font-family: inherit;
//           font-size: 17px;
//           font-weight: 800;

//           border: none;
//           background: transparent;
//           cursor: pointer;
//         }

//         .oqlo-mobile-menu .mobile-dropdown-arrow {
//           display: inline-block;
//           font-size: 12px;
//           transition: transform 200ms ease;
//         }

//         .oqlo-mobile-menu
//         .mobile-dropdown-button.expanded
//         .mobile-dropdown-arrow {
//           transform: rotate(180deg);
//         }

//         /* Mobile dropdown options */

//         .oqlo-mobile-menu .mobile-sub-links {
//           display: none;

//           width: 100%;
//           margin: 6px 0 0;
//           padding: 5px 0;

//           list-style: none;
//           background: rgba(255,255,255,0.055);
//           border-radius: 10px;
//         }

//         .oqlo-mobile-menu .mobile-sub-links.expanded {
//           display: block;
//           animation: oqloMobileDropdownIn 220ms ease;
//         }

//         @keyframes oqloMobileDropdownIn {
//           from {
//             opacity: 0;
//             transform: translateY(-5px);
//           }

//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         .oqlo-mobile-menu .mobile-sub-links li {
//           margin: 0;
//           padding: 8px 12px;
//         }

//         .oqlo-mobile-menu .mobile-sub-links li a {
//           color: #D1D5DB;
//           font-size: 15px;
//           font-weight: 500;
//           text-decoration: none;
//           transition: color 180ms ease;
//         }

//         .oqlo-mobile-menu .mobile-sub-links li a:hover {
//           color: var(--nav-blue);
//         }

//         /* Mobile demo button */

//         .oqlo-mobile-menu .mobile-nav-button {
//           position: relative;
//           display: inline-block;
//           overflow: hidden;

//           margin-top: 20px;

//           border: 1px solid var(--nav-blue);
//           border-radius: 9px;
//           background: var(--nav-blue);
//         }

//         .oqlo-mobile-menu .mobile-nav-button .anim-layer {
//           position: absolute;
//           top: 0;
//           left: 50%;

//           width: 0;
//           height: 100%;

//           background: #ffffff;

//           transition:
//             width 280ms ease,
//             left 280ms ease;
//         }

//         .oqlo-mobile-menu .mobile-nav-button:hover .anim-layer {
//           width: 100%;
//           left: 0;
//         }

//         .oqlo-mobile-menu .mobile-nav-button a {
//           position: relative;
//           z-index: 1;

//           display: block;
//           padding: 12px 25px;

//           color: var(--nav-dark);
//           font-size: 12px;
//           font-weight: 800;
//           letter-spacing: 0.6px;
//           text-decoration: none;
//         }

//         /* Mobile close button */

//         .oqlo-mobile-menu .hamburger-cross {
//           position: absolute;
//           top: 18px;
//           right: 22px;

//           display: block;
//           padding: 5px;
//           border: none;

//           background: transparent;
//           color: var(--nav-blue);

//           font-size: 36px;
//           line-height: 1;
//           cursor: pointer;

//           transition:
//             transform 220ms ease,
//             color 220ms ease;
//         }

//         .oqlo-mobile-menu .hamburger-cross:hover {
//           color: #ffffff;
//           transform: rotate(90deg);
//         }

//         /* Accessibility */

//         .oqlo-navbar a:focus-visible,
//         .oqlo-navbar button:focus-visible,
//         .oqlo-mobile-menu a:focus-visible,
//         .oqlo-mobile-menu button:focus-visible {
//           outline: 2px solid #0186ff;
//           outline-offset: 3px;
//         }

//         /* =========================================
//            TABLET
//         ========================================= */

//         @media (max-width: 1100px) and (min-width: 771px) {

//           .oqlo-navbar {
//             width: calc(100% - 28px);
//             padding: 0 18px 0 22px;
//           }

//           .oqlo-navbar .nav-right {
//             gap: 13px;
//           }

//           .oqlo-navbar .nav-items ul {
//             gap: 12px;
//           }

//           .oqlo-navbar .nav-items li > a,
//           .oqlo-navbar .nav-dropdown-trigger {
//             font-size: 13px;
//           }

//           .oqlo-navbar .nav-logo img {
//             width: 108px;
//           }

//           .oqlo-navbar .nav-button a {
//             padding: 11px 13px;
//             font-size: 11px;
//           }

//           .oqlo-navbar.is-scrolled {
//             padding: 0 12px;
//           }

//           .oqlo-navbar.is-scrolled .nav-right {
//             gap: 10px;
//           }

//           .oqlo-navbar.is-scrolled .nav-items ul {
//             gap: 10px;
//           }

//           .oqlo-navbar.is-scrolled .nav-items li > a,
//           .oqlo-navbar.is-scrolled .nav-dropdown-trigger {
//             font-size: 11px;
//           }
//         }

//         /* =========================================
//            MOBILE
//         ========================================= */

//         @media (max-width: 770px) {

//           .oqlo-navbar {
//             display: flex;
//             justify-content: space-between;

//             width: calc(100% - 28px);
//             height: 66px;

//             padding: 0 18px;

//             border-radius: 12px;
//           }

//           .oqlo-navbar .nav-logo img {
//             width: 105px;
//           }

//           .oqlo-navbar .nav-right {
//             display: none;
//           }

//           .oqlo-navbar .hamburger-menu {
//             display: block;
//           }

//           /* Scrolled mobile navbar */

//           .oqlo-navbar.is-scrolled {
//             top: 10px;
//             right: 12px;
//             left: auto;

//             width: 56px;
//             max-width: none;
//             height: 50px;

//             margin: 0;
//             padding: 0;

//             justify-content: center;
//             border-radius: 11px;
//           }

//           .oqlo-navbar.is-scrolled .nav-logo {
//             display: none;
//           }

//           .oqlo-navbar.is-scrolled .hamburger-menu {
//             display: block;
//           }

//           .oqlo-mobile-menu .mobile-nav-list > li > a {
//             font-size: 18px;
//           }

//           .oqlo-mobile-menu .mobile-dropdown-button {
//             font-size: 17px;
//           }

//           .oqlo-mobile-menu .mobile-sub-links li a {
//             font-size: 15px;
//           }
//         }

//         /* Small mobile */

//         @media (max-width: 380px) {

//           .oqlo-navbar {
//             width: calc(100% - 20px);
//             height: 62px;
//             padding: 0 13px;
//           }

//           .oqlo-navbar .nav-logo img {
//             width: 95px;
//           }

//           .oqlo-navbar .hamburger-menu {
//             font-size: 25px;
//           }

//           .oqlo-mobile-menu {
//             padding-top: 68px;
//           }

//           .oqlo-mobile-menu .mobile-nav-list > li > a {
//             font-size: 16px;
//           }

//           .oqlo-mobile-menu .mobile-dropdown-button {
//             font-size: 15px;
//           }

//           .oqlo-mobile-menu .mobile-sub-links li a {
//             font-size: 14px;
//           }

//           .oqlo-mobile-menu .hamburger-cross {
//             font-size: 32px;
//             right: 18px;
//           }
//         }

//         /* Large desktop */

//         @media (min-width: 1400px) {

//           .oqlo-navbar {
//             width: min(1320px, calc(100% - 48px));
//           }

//           .oqlo-navbar .nav-logo img {
//             width: 125px;
//           }

//           .oqlo-navbar .nav-items ul {
//             gap: 23px;
//           }

//           .oqlo-navbar .nav-items li > a,
//           .oqlo-navbar .nav-dropdown-trigger {
//             font-size: 14px;
//           }
//         }

//         /* Reduced motion */

//         @media (prefers-reduced-motion: reduce) {

//           .oqlo-navbar *,
//           .oqlo-mobile-menu * {
//             transition-duration: 0.01ms !important;
//             animation-duration: 0.01ms !important;
//           }
//         }

//       `}</style>

//       {/* =========================================
//           DESKTOP NAVBAR
//       ========================================= */}

//       <nav
//         className={`oqlo-navbar ${isScrolled ? "is-scrolled" : ""}`}
//         aria-label="Main navigation"
//       >

//         {/* LOGO */}

//         <div className="nav-logo">
//           <Link to="/" aria-label="OQLO.AI Home">
//             <img
//               // src="https://www.oqlo.ai/assets/logo-KsNTBHeE.png"
//               src={logo}
//               alt="OQLO.AI Logo"
//             />
//           </Link>
//         </div>

//         {/* DESKTOP LINKS */}

//         <div className="nav-right">

//           <div className="nav-items">

//             <ul>

//               {/* HOME AND PROCESS */}

//               {navLinks.map((link) => (
//                 <li key={link.name}>
//                   <Link to={link.path}>
//                     {link.name}
//                   </Link>
//                 </li>
//               ))}

//               {/* SERVICES AND SECTORS */}

//               {dropdownGroups.map((group) => (
//                 <li
//                   key={group.key}
//                   className={`nav-dropdown ${
//                     activeDropdown === group.key
//                       ? "dropdown-open"
//                       : ""
//                   }`}
//                   onMouseEnter={() =>
//                     setActiveDropdown(group.key)
//                   }
//                   onMouseLeave={() =>
//                     setActiveDropdown((current) =>
//                       current === group.key ? null : current
//                     )
//                   }
//                 >

//                   <button
//                     type="button"
//                     className={`nav-dropdown-trigger ${
//                       activeDropdown === group.key ? "active" : ""
//                     }`}
//                     aria-expanded={activeDropdown === group.key}
//                     onClick={() =>
//                       toggleDesktopDropdown(group.key)
//                     }
//                   >
//                     {group.name}
//                     <span aria-hidden="true">▾</span>
//                   </button>

//                   <ul className="dropdown-menu">

//                     {group.links.map((link) => (
//                       <li key={link.path}>
//                         <Link
//                           to={link.path}
//                           onClick={() => setActiveDropdown(null)}
//                         >
//                           {link.name}
//                         </Link>
//                       </li>
//                     ))}

//                   </ul>

//                 </li>
//               ))}

//               {/* BLOGS */}

//               <li>
//                 <Link to="/blogs">
//                   Blogs
//                 </Link>
//               </li>

//               {/* ABOUT */}

//               <li>
//                 <Link to="/about">
//                   About
//                 </Link>
//               </li>

//             </ul>

//           </div>

//           {/* GET DEMO */}

//           <div className="nav-button">
//             <div className="anim-layer"></div>

//             <Link to="/contact">
//               GET DEMO
//             </Link>
//           </div>

//         </div>

//         {/* MOBILE HAMBURGER */}

//         <button
//           type="button"
//           className="hamburger-menu"
//           aria-label="Open mobile navigation"
//           aria-expanded={mobileMenuOpen}
//           onClick={() => setMobileMenuOpen(true)}
//         >
//           &#9776;
//         </button>

//       </nav>

//       {/* =========================================
//           MOBILE FULL SCREEN MENU
//       ========================================= */}

//       <div
//         className={`oqlo-mobile-menu ${
//           mobileMenuOpen ? "open" : ""
//         }`}
//         aria-hidden={!mobileMenuOpen}
//         inert={!mobileMenuOpen}
//       >

//         {/* CLOSE BUTTON */}

//         <button
//           type="button"
//           className="hamburger-cross"
//           aria-label="Close mobile navigation"
//           onClick={closeMobileMenu}
//         >
//           &#10006;
//         </button>

//         <div className="mobile-nav-items">

//           <ul className="mobile-nav-list">

//             {/* HOME AND PROCESS */}

//             {navLinks.map((link) => (
//               <li key={link.path}>
//                 <Link
//                   to={link.path}
//                   onClick={closeMobileMenu}
//                 >
//                   {link.name}
//                 </Link>
//               </li>
//             ))}

//             {/* SERVICES AND SECTORS */}

//             {dropdownGroups.map((group) => (
//               <li
//                 key={group.key}
//                 className="mobile-dropdown"
//               >

//                 <button
//                   type="button"
//                   className={`mobile-dropdown-button ${
//                     mobileExpanded === group.key ? "expanded" : ""
//                   }`}
//                   onClick={() =>
//                     toggleMobileDropdown(group.key)
//                   }
//                   aria-expanded={mobileExpanded === group.key}
//                 >
//                   {group.name}

//                   <span className="mobile-dropdown-arrow">
//                     ▼
//                   </span>
//                 </button>

//                 <ul
//                   className={`mobile-sub-links ${
//                     mobileExpanded === group.key ? "expanded" : ""
//                   }`}
//                   aria-hidden={mobileExpanded !== group.key}
//                 >

//                   {group.links.map((link) => (
//                     <li key={link.path}>
//                       <Link
//                         to={link.path}
//                         onClick={closeMobileMenu}
//                         tabIndex={
//                           mobileExpanded === group.key ? 0 : -1
//                         }
//                       >
//                         {link.name}
//                       </Link>
//                     </li>
//                   ))}

//                 </ul>

//               </li>
//             ))}

//             {/* BLOGS */}

//             <li>
//               <Link
//                 to="/blogs"
//                 onClick={closeMobileMenu}
//               >
//                 Blogs
//               </Link>
//             </li>

//             {/* ABOUT */}

//             <li>
//               <Link
//                 to="/about"
//                 onClick={closeMobileMenu}
//               >
//                 About
//               </Link>
//             </li>

//           </ul>

//         </div>

//         {/* MOBILE GET DEMO */}

//         <div className="mobile-nav-button">
//           <div className="anim-layer"></div>

//           <Link
//             to="/contact"
//             onClick={closeMobileMenu}
//           >
//             GET DEMO
//           </Link>
//         </div>

//       </div>
//     </>
//   );
// }

