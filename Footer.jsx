
import React from "react";

// import logo from "../assets/images/logo1.png";

// import facebookLogo from "../assets/images/facebook.png";
// import instagramLogo from "../assets/images/instagram.png";
// import youtubeLogo from "../assets/images/youtube.png";
// import linkedinLogo from "../assets/images/linkedlin.png";
import logo from "../assets/images/logo.svg";

import facebookLogo from "../assets/images/facebook.svg";
import instagramLogo from "../assets/images/instagram.svg";
import youtubeLogo from "../assets/images/youtube.svg";
import linkedinLogo from "../assets/images/linkedlin.svg";

/* ---------- SOCIAL MEDIA LINKS ---------- */

const socialLinks = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/share/166zaWyRAu/",
    image: facebookLogo,
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/oqloai?igsh=ZHYxd2FvOGQ4Nmps",
    image: instagramLogo,
  },
  {
    name: "YouTube",
    url: "https://youtube.com/@oqloai?si=sm_IjyC0OpbmTuKY",
    image: youtubeLogo,
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/company/oqloai/posts/?feedView=all",
    image: linkedinLogo,
  },
];

/* ---------- FOOTER CONTENT ---------- */

const footerGroups = [
  {
    title: "Our Solutions",
    links: [
      "Drone Survey & Inspection",
      "3D Mapping & Modelling",
      "Digital Twin Solutions",
      "RGB & LiDAR Data Capture",
      "Spatial Data Analysis",
      "CAD & Survey Reporting",
    ],
  },
  {
    title: "Platform Capabilities",
    links: [
      "Drone Data Acquisition",
      "Data Processing & Analysis",
      "3D Visualisation",
      "Measurements & Comparisons",
      "CAD & Report Generation",
    ],
  },
  {
    title: "Who We Are",
    links: [
      "About Us",
      "Leadership",
      "Partners",
      "Awards and Recognition",
    ],
  },
];

/* ---------- FOOTER COMPONENT ---------- */

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <>
      <style>{`

        .oqlo-footer,
        .oqlo-footer * {
          box-sizing: border-box;
        }

        .oqlo-footer {
          --footer-bg: #ffffff;
          --footer-blue: #3988ed;
          --footer-text: #263750;
          --footer-muted: #65758d;

          width: 100%;
          height: auto;
          min-height: 0;

          padding: 55px clamp(20px, 4.5vw, 75px) 25px;

          color: var(--footer-text);
          font-family: "DM Sans", Arial, sans-serif;

          background: var(--footer-bg);
          border-top: 1px solid #eeeeee;

          overflow: hidden;
        }

        .footer-container {
          width: 100%;
          max-width: 1600px;
          margin: 0 auto;
        }

        /* FOUR MAIN COLUMNS */

        .footer-main {
          display: grid;

          grid-template-columns:
            1.15fr
            1.15fr
            .85fr
            1fr;

          column-gap: clamp(20px, 3vw, 45px);
          row-gap: 35px;

          align-items: start;
          padding-bottom: 40px;
        }

        .footer-column {
          min-width: 0;
        }

        /* HEADINGS */

        .footer-column h3 {
          position: relative;
          display: inline-block;

          margin: 0 0 20px;
          padding-bottom: 9px;

          color: #263750;

          font-size: clamp(13px, 1vw, 15px);
          font-weight: 900;
          line-height: 1.4;
          letter-spacing: -.2px;
        }

        .footer-column h3::after {
          content: "";

          position: absolute;
          left: 0;
          bottom: 0;

          width: 28px;
          height: 2px;

          border-radius: 10px;
          background: var(--footer-blue);

          transition: width .3s ease;
        }

        .footer-column h3:hover::after {
          width: 100%;
        }

        /* HEADING UNDERLINE ON COLUMN HOVER */

        .footer-column:has(.footer-links li:hover) h3::after,
        .footer-column:has(.footer-address:hover) h3::after,
        .footer-column:has(.footer-map-link:hover) h3::after,
        .footer-follow:has(.footer-social-item:hover) h3::after {
          width: 100%;
          height: 4px;
          background: #3988ed;
        }

        /* FOOTER LINKS */

        .footer-links {
          display: flex;
          flex-direction: column;
          align-items: flex-start;

          gap: 11px;

          margin: 0;
          padding: 0;

          list-style: none;
        }

        .footer-links li {
          max-width: 100%;

          color: #64758d;

          font-size: clamp(12px, .88vw, 13px);
          font-weight: 650;
          line-height: 1.6;
        }

        .footer-link-text {
          position: relative;
          display: inline-block;

          cursor: default;

          transition:
            color .25s ease,
            transform .25s ease;
        }

        .footer-link-text::after {
          content: "";

          position: absolute;
          left: 0;
          bottom: -3px;

          width: 0;
          height: 2px;

          border-radius: 5px;
          background: var(--footer-blue);

          transition: width .3s ease;
        }

        .footer-link-text:hover {
          color: var(--footer-blue);
          transform: translateX(3px);
        }

        .footer-link-text:hover::after {
          width: 100%;
        }

        /* LOCATION */

        .footer-address {
          margin: 0;

          color: var(--footer-muted);

          font-size: 12px;
          font-weight: 600;
          line-height: 1.9;

          overflow-wrap: anywhere;
        }

        .footer-address strong {
          display: block;
          margin-bottom: 8px;

          color: #40516a;

          font-size: 13px;
          font-weight: 900;
          line-height: 1.5;
        }

        .footer-map-link {
          position: relative;
          display: inline-block;

          margin-top: 12px;

          color: #347fd7;

          font-size: 12px;
          font-weight: 800;
          text-decoration: none;
        }

        .footer-map-link::after {
          content: "";

          position: absolute;
          left: 0;
          bottom: -3px;

          width: 0;
          height: 2px;

          background: var(--footer-blue);

          transition: width .3s ease;
        }

        .footer-map-link:hover::after {
          width: 100%;
        }

        /* BOTTOM SECTION */

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;

          flex-wrap: wrap;
          gap: 25px;

          padding-top: 22px;

          border-top: 1px solid #eeeeee;
        }

        /* LOGO AND COPYRIGHT */

        .footer-brand {
          display: flex;
          align-items: center;
          min-width: 0;
        }

        .footer-brand a {
          display: flex;
          flex-direction: column;
          align-items: flex-start;

          gap: 7px;

          text-decoration: none;
        }

        .footer-logo {
          display: block;

          width: 100px;
          height: auto;

          object-fit: contain;
        }

        .footer-copyright {
          color: #000000;

          font-size: 11px;
          font-weight: 700;

          white-space: nowrap;
        }

        .footer-copyright strong {
          color: #40516a;
          font-weight: 1000;
        }

        /* FOLLOW US */

        .footer-follow {
          min-width: 0;
        }

        .footer-follow h3 {
          margin-bottom: 14px;
          white-space: normal;
        }

        /* SOCIAL MEDIA CONTAINER */

        .footer-socials {
          display: flex;
          align-items: flex-start;

          flex-wrap: wrap;
          gap: 13px;
        }

        .footer-social-item {
          display: flex;
          flex-direction: column;
          align-items: center;

          gap: 7px;
          min-width: 40px;
        }

        /* SOCIAL MEDIA IMAGE BUTTON */

        .footer-social-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;

          flex-shrink: 0;

          width: 38px;
          height: 38px;

          background: #ffffff;

          border: 1px solid #dce5f0;
          border-radius: 9px;

          text-decoration: none;

          overflow: hidden;

          transition:
            background .25s ease,
            transform .25s ease,
            box-shadow .25s ease,
            border-color .25s ease;
        }

        .footer-social-link img {
          display: block;

          width: 23px;
          height: 23px;

          object-fit: contain;

          transition: transform .25s ease;
        }

        .footer-social-link:hover {
          background: #f0f6ff;

          border-color: var(--footer-blue);

          transform: translateY(-3px);

          box-shadow: 0 4px 12px rgba(0, 0, 0, .12);
        }

        .footer-social-link:hover img {
          transform: scale(1.12);
        }

        /* SOCIAL MEDIA NAME */

        .footer-social-name {
          font-size: 10px;
          font-weight: 800;

          opacity: 0;
          visibility: hidden;

          transform: translateY(-5px);

          transition:
            opacity .25s ease,
            visibility .25s ease,
            transform .25s ease;
        }

        .footer-social-item:hover .footer-social-name,
        .footer-social-item:focus-within .footer-social-name {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        /* LARGE TABLETS / SMALL LAPTOPS */

        @media (max-width: 1100px) {

          .oqlo-footer {
            padding: 45px 4% 23px;
          }

          .footer-main {
            grid-template-columns: repeat(2, minmax(0, 1fr));

            column-gap: 35px;
            row-gap: 35px;
          }
        }

        /* TABLETS */

        @media (max-width: 760px) {

          .oqlo-footer {
            padding: 38px 5% 22px;
          }

          .footer-main {
            grid-template-columns: repeat(2, minmax(0, 1fr));

            column-gap: 25px;
            row-gap: 30px;

            padding-bottom: 32px;
          }

          .footer-bottom {
            align-items: flex-start;
            gap: 25px;
          }

          .footer-socials {
            gap: 12px;
          }
        }

        /* MOBILE PHONES - KEEP TWO COLUMN LAYOUT */

        @media (max-width: 480px) {

          .oqlo-footer {
            padding: 32px 18px 20px;
          }

          .footer-main {
            display: grid;

            grid-template-columns: repeat(2, minmax(0, 1fr));

            column-gap: 18px;
            row-gap: 27px;

            padding-bottom: 28px;
          }

          .footer-column {
            min-width: 0;
          }

          .footer-column h3 {
            margin-bottom: 14px;
            font-size: 12px;
            line-height: 1.45;
          }

          .footer-links {
            gap: 9px;
          }

          .footer-links li {
            font-size: 11px;
            line-height: 1.55;
            overflow-wrap: anywhere;
          }

          .footer-address {
            font-size: 11px;
            line-height: 1.75;
          }

          .footer-address strong {
            font-size: 11px;
            line-height: 1.5;
          }

          .footer-map-link {
            font-size: 11px;
          }

          /* BOTTOM SECTION */

          .footer-bottom {
            flex-direction: row;
            justify-content: space-between;
            align-items: flex-start;

            gap: 18px;
            padding-top: 20px;
          }

          .footer-brand {
            flex: 0 0 auto;
          }

          .footer-logo {
            width: 82px;
          }

          .footer-copyright {
            font-size: 25px;
          }

          /* SOCIAL MEDIA */

          .footer-follow {
            flex: 1;
            min-width: 0;
          }

          .footer-follow h3 {
            margin-bottom: 12px;
            font-size: 11px;
            line-height: 1.5;
          }

          .footer-socials {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
          }

          .footer-social-item {
            min-width: 35px;
            gap: 5px;
          }

          .footer-social-link {
            width: 34px;
            height: 34px;
            border-radius: 8px;
          }

          .footer-social-link img {
            width: 20px;
            height: 20px;
          }

          /* Social names visible on touch screens */

          .footer-social-name {
            opacity: 1;
            visibility: visible;
            transform: none;

            font-size: 9px;
          }
        }

        /* VERY SMALL MOBILE SCREENS */

        @media (max-width: 360px) {

          .oqlo-footer {
            padding: 28px 13px 18px;
          }

          .footer-main {
            column-gap: 13px;
            row-gap: 24px;
          }

          .footer-column h3 {
            font-size: 11px;
          }

          .footer-links li {
            font-size: 10px;
          }

          .footer-address {
            font-size: 10px;
          }

          .footer-bottom {
            gap: 12px;
          }

          .footer-logo {
            width: 72px;
          }

          .footer-follow h3 {
            font-size: 10px;
          }

          .footer-socials {
            gap: 8px;
          }

          .footer-social-link {
            width: 31px;
            height: 31px;
          }

          .footer-social-link img {
            width: 18px;
            height: 18px;
          }
        }

        /* ACCESSIBILITY */

        .footer-social-link:focus-visible,
        .footer-map-link:focus-visible,
        .footer-brand a:focus-visible {
          outline: 2px solid #3988ed;
          outline-offset: 4px;
        }

        @media (prefers-reduced-motion: reduce) {

          .oqlo-footer *,
          .oqlo-footer *::before,
          .oqlo-footer *::after {
            transition-duration: .01ms !important;
            animation-duration: .01ms !important;
          }
        }

      `}</style>

      <footer className="oqlo-footer" id="footer">

        <div className="footer-container">

          {/* FOUR MAIN FOOTER COLUMNS */}

          <div className="footer-main">

            {/* OUR SOLUTIONS */}

            <div className="footer-column">

              <h3>Our Solutions</h3>

              <ul className="footer-links">
                {footerGroups[0].links.map((item) => (
                  <li key={item}>
                    <span className="footer-link-text">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

            </div>

            {/* PLATFORM CAPABILITIES */}

            <div className="footer-column">

              <h3>Platform Capabilities</h3>

              <ul className="footer-links">
                {footerGroups[1].links.map((item) => (
                  <li key={item}>
                    <span className="footer-link-text">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

            </div>

            {/* WHO WE ARE */}

            <div className="footer-column">

              <h3>Who We Are</h3>

              <ul className="footer-links">
                {footerGroups[2].links.map((item) => (
                  <li key={item}>
                    <span className="footer-link-text">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

            </div>

            {/* OUR LOCATION */}

            <div className="footer-column">

              <h3>Our Location</h3>

              <p className="footer-address">

                <strong>
                  IQLONE Technologies Private Limited
                </strong>

                Plot No. 1293/A,
                Road No. 63,
                Jubilee Hills,
                Hyderabad,
                Telangana,
                500033,
                India.

              </p>

              <a
                className="footer-map-link"
                href="https://www.google.com/maps/search/?api=1&query=Plot+No+1293%2FA+Road+No+63+Jubilee+Hills+Hyderabad+Telangana+500033"
                target="_blank"
                rel="noopener noreferrer"
              >
                View location on map →
              </a>

            </div>

          </div>

          {/* BOTTOM BAR: LOGO + COPYRIGHT + SOCIAL MEDIA */}

          <div className="footer-bottom">

            {/* COMPANY LOGO AND COPYRIGHT */}

            <div className="footer-brand">

              <a
                href="/"
                aria-label="OQLO.AI Home"
              >

                <img
                  className="footer-logo"
                  src={logo}
                  alt="OQLO.AI"
                />

                {/* <div className="footer-copyright">
                  <strong>© {year} OQLO.AI</strong>
                </div> */}
                <div className="footer-copyright">
                  © oqlo.ai. All Right Reserved.
                </div>

              </a>

            </div>

            {/* SOCIAL MEDIA */}

            <div className="footer-column footer-follow">

              <h3>Follow our journey. #AllTheWay</h3>

              <div className="footer-socials">

                {socialLinks.map((social) => (

                  <div
                    className="footer-social-item"
                    key={social.name}
                  >

                    <a
                      className="footer-social-link"
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Follow OQLO on ${social.name}`}
                      title={social.name}
                    >

                      <img
                        src={social.image}
                        alt={`${social.name} logo`}
                      />

                    </a>

                    <span className="footer-social-name">
                      {social.name}
                    </span>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

      </footer>
    </>
  );
}


