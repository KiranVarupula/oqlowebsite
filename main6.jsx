
import React from "react";
import { Link } from "react-router-dom";

// import agri1 from "../assets/images/agri1.png";
// import Buddhavanam1 from "../assets/images/Buddhavanam_image_1.jpg";
// // import villaGCP from "../assets/images/Zresta_Villas_GroundControlPoints.jpg";
// import agri1 from "../assets/images/agri1.svg";
// import Buddhavanam1 from "../assets/images/Buddhavanam_image_1.svg";
// // import villaGCP from "../assets/images/Zresta_Villas_GroundControlPoints.jpg";
// // import villaGCP from "../assets/images/zresta_villa_2.jpg";
// import villaGCP from "../assets/images/zresta_villa_2.svg";
// import mining1 from "../assets/images/mining1.svg";
import agri1 from "../assets/images/agri1.svg";
import Buddhavanam1 from "../assets/images/Buddhavanam_image_1.svg";
import villaGCP from "../assets/images/zresta_villa_2.svg";
import mining1 from "../assets/images/mining1.svg";

const SECTORS = [
  {
    id: "construction",
    name: "Construction",
    number: "01",
    path: "/sectors/construction",
    tag: "INFRASTRUCTURE & BIM",
    metric: "3x Faster Site Audits",
    description:
      "Monitor construction progress, measure earthwork volumes, compare site conditions with CAD/BIM designs and inspect infrastructure remotely.",
    image: Buddhavanam1,
    capabilities: ["Site Monitoring", "3D Models", "BIM Integration"],
  },
  {
    id: "agriculture",
    name: "Agriculture",
    number: "02",
    path: "/sectors/agriculture",
    tag: "PLANTATIONS & AGRI-TECH",
    metric: "1,200+ Acre Estates",
    description:
      "Transform agricultural landscapes into accurate digital maps with terrain analysis, drainage mapping and crop monitoring insights.",
    image: agri1,
    capabilities: ["Terrain Mapping", "Crop Monitoring", "GIS Analytics"],
  },
  {
  id: "mining",
  name: "Mining",
  number: "03",
  path: "/sectors/mining",
  tag: "VOLUMETRICS & QUARRIES",
  metric: "Accurate Volume Analysis",
  description:
    "Calculate stockpile volumes, monitor excavation progress, analyze terrain changes and improve quarry operations with geospatial intelligence.",
  image: mining1,
  capabilities: ["Stockpile Analysis", "Volume Calculation", "Pit Monitoring"],
},
  // {
  //   id: "mining",
  //   name: "Mining",
  //   number: "03",
  //   path: "/sectors/mining",
  //   tag: "VOLUMETRICS & QUARRIES",
  //   metric: "Accurate Volume Analysis",
  //   description:
  //     "Calculate stockpile volumes, monitor excavation progress, analyze terrain changes and improve quarry operations with geospatial intelligence.",
  //   image:
  //     "../assets/images/mining1.svg",
  //   capabilities: ["Stockpile Analysis", "Volume Calculation", "Pit Monitoring"],
  // },
  {
    id: "urban-planning",
    name: "Urban Planning",
    number: "04",
    path: "/sectors/urban-planning",
    tag: "SMART CITIES & GIS",
    metric: "City-Scale Intelligence",
    description:
      "Build smarter cities using high-resolution aerial mapping, infrastructure visualization, terrain analysis and interactive digital twins.",
    image: villaGCP,
    capabilities: ["Smart Cities", "Urban GIS", "Digital Twins"],
  },
];

export default function Main5() {
  const goToTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  };

  return (
    <section className="main5" aria-label="Industries We Serve">

      <style>{`

        /* =====================================
           OQLO MAIN 5 - MODERN INDUSTRIES
        ===================================== */

        .main5 {
          --m5-blue: #1769c2;
          --m5-dark-blue: #103b70;
          --m5-light-blue: #eaf3ff;
          --m5-text: #172d49;
          --m5-muted: #64748b;

          width: 100%;
          position: relative;
          overflow: hidden;
          padding: 105px 6% 110px;
          background: #ffffff;
          font-family: "Plus Jakarta Sans", "DM Sans", Arial, sans-serif;
          isolation: isolate;
        }

        .main5 *,
        .main5 *::before,
        .main5 *::after {
          box-sizing: border-box;
        }

        .m5-container {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
        }

        /* BACKGROUND DECORATION */

        .main5::before {
          content: "";
          position: absolute;
          width: 480px;
          height: 480px;
          top: -220px;
          right: -150px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(36, 119, 210, 0.09),
            transparent 70%
          );
          pointer-events: none;
          z-index: -1;
        }

        .main5::after {
          content: "";
          position: absolute;
          width: 400px;
          height: 400px;
          bottom: -220px;
          left: -150px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(36, 119, 210, 0.07),
            transparent 70%
          );
          pointer-events: none;
          z-index: -1;
        }

        /* HEADER */

        .m5-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 35px;
          margin-bottom: 48px;
        }

        .m5-header-left {
          max-width: 720px;
        }

        .m5-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 20px;
          color: var(--m5-blue);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .m5-eyebrow::before {
          content: "";
          width: 27px;
          height: 2px;
          background: var(--m5-blue);
        }

        .m5-header h2 {
          margin: 0;
          color: var(--m5-text);
          font-size: clamp(36px, 4.5vw, 58px);
          line-height: 1.1;
          letter-spacing: -2px;
          font-weight: 800;
        }

        .m5-header h2 span {
          color: var(--m5-blue);
        }

        .m5-header p {
          max-width: 650px;
          margin: 19px 0 0;
          color: var(--m5-muted);
          font-size: 14px;
          line-height: 1.9;
        }

        .m5-header-side {
          max-width: 250px;
          padding: 20px 22px;
          border-left: 2px solid var(--m5-blue);
          background: #f5f9ff;
          flex-shrink: 0;
        }

        .m5-header-side strong {
          display: block;
          color: var(--m5-dark-blue);
          font-size: 14px;
          margin-bottom: 7px;
        }

        .m5-header-side span {
          display: block;
          color: var(--m5-muted);
          font-size: 11px;
          line-height: 1.7;
        }

        /* GRID */

        .m5-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 25px;
        }

        /* CARD */

        .m5-card {
          position: relative;
          display: flex;
          min-width: 0;
          min-height: 380px;
          overflow: hidden;
          border-radius: 17px;
          background: #102d4d;
          text-decoration: none;
          isolation: isolate;
          box-shadow: 0 12px 35px rgba(16, 59, 112, 0.09);
          transition:
            transform 0.4s ease,
            box-shadow 0.4s ease;
        }

        .m5-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 24px 55px rgba(16, 59, 112, 0.19);
        }

        .m5-card:focus-visible {
          outline: 3px solid var(--m5-blue);
          outline-offset: 5px;
        }

        /* IMAGE */

        .m5-card-image {
          position: absolute;
          inset: 0;
          z-index: -2;
          overflow: hidden;
        }

        .m5-card-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          transition: transform 0.8s cubic-bezier(0.2, 0.7, 0.2, 1);
        }

        .m5-card:hover .m5-card-image img {
          transform: scale(1.09);
        }

        /* IMAGE OVERLAY */

        .m5-card::after {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          background: linear-gradient(
            90deg,
            rgba(8, 28, 52, 0.94) 0%,
            rgba(8, 37, 69, 0.79) 48%,
            rgba(8, 37, 69, 0.20) 100%
          );
        }

        /* CARD CONTENT */

        .m5-card-content {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          width: 100%;
          min-height: 380px;
          padding: 30px 32px;
          color: #ffffff;
        }

        .m5-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
        }

        .m5-card-tag {
          display: inline-flex;
          align-items: center;
          padding: 8px 12px;
          border: 1px solid rgba(255,255,255,0.28);
          border-radius: 4px;
          background: rgba(255,255,255,0.12);
          backdrop-filter: blur(10px);
          color: #ffffff;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.4px;
        }

        .m5-card-number {
          color: rgba(255,255,255,0.65);
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 1px;
        }

        .m5-card-bottom {
          max-width: 470px;
        }

        .m5-card-metric {
          display: inline-block;
          margin-bottom: 14px;
          padding: 7px 11px;
          border-radius: 4px;
          background: rgba(31, 125, 220, 0.88);
          color: #ffffff;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.4px;
        }

        .m5-card-content h3 {
          margin: 0 0 12px;
          color: #ffffff;
          font-size: clamp(27px, 3vw, 37px);
          font-weight: 800;
          letter-spacing: -1px;
          line-height: 1.15;
        }

        .m5-card-description {
          max-width: 430px;
          margin: 0;
          color: rgba(255,255,255,0.82);
          font-size: 12px;
          line-height: 1.9;
        }

        /* CAPABILITIES */

        .m5-capabilities {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 19px;
        }

        .m5-capabilities span {
          padding: 7px 10px;
          border: 1px solid rgba(255,255,255,0.25);
          border-radius: 3px;
          background: rgba(255,255,255,0.09);
          color: #ffffff;
          font-size: 9px;
          font-weight: 600;
        }

        /* EXPLORE */

        .m5-explore {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          margin-top: 24px;
          padding-top: 17px;
          border-top: 1px solid rgba(255,255,255,0.27);
        }

        .m5-explore-text {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: #ffffff;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.4px;
        }

        .m5-explore-arrow {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          border: 1px solid rgba(255,255,255,0.6);
          border-radius: 50%;
          color: #ffffff;
          font-size: 19px;
          transition:
            background 0.3s ease,
            color 0.3s ease,
            transform 0.3s ease;
        }

        .m5-card:hover .m5-explore-arrow {
          background: #ffffff;
          color: var(--m5-blue);
          transform: translateX(4px);
        }

        /* BOTTOM SECTION */

        .m5-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-top: 35px;
          padding: 22px 25px;
          border: 1px solid #e6eef8;
          border-radius: 9px;
          background: #f7faff;
        }

        .m5-bottom-left {
          display: flex;
          align-items: center;
          gap: 13px;
        }

        .m5-bottom-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 39px;
          height: 39px;
          flex-shrink: 0;
          border-radius: 8px;
          background: #e4f0ff;
          color: var(--m5-blue);
          font-size: 19px;
        }

        .m5-bottom-text strong {
          display: block;
          color: var(--m5-dark-blue);
          font-size: 12px;
          margin-bottom: 4px;
        }

        .m5-bottom-text span {
          color: var(--m5-muted);
          font-size: 11px;
        }

        .m5-bottom-label {
          color: var(--m5-blue);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.4px;
          text-transform: uppercase;
        }

        /* RESPONSIVE */

        @media (max-width: 950px) {
          .main5 {
            padding: 85px 5%;
          }

          .m5-header {
            align-items: flex-start;
            flex-direction: column;
          }

          .m5-header-side {
            max-width: 100%;
          }

          .m5-grid {
            gap: 18px;
          }

          .m5-card,
          .m5-card-content {
            min-height: 400px;
          }

          .m5-card-content {
            padding: 24px;
          }
        }

        @media (max-width: 650px) {
          .main5 {
            padding: 70px 5%;
          }

          .m5-header {
            margin-bottom: 32px;
          }

          .m5-header h2 {
            font-size: 37px;
            letter-spacing: -1.3px;
          }

          .m5-header p {
            font-size: 13px;
          }

          .m5-grid {
            grid-template-columns: 1fr;
            gap: 18px;
          }

          .m5-card,
          .m5-card-content {
            min-height: 390px;
          }

          .m5-card-content {
            padding: 23px;
          }

          .m5-card-content h3 {
            font-size: 30px;
          }

          .m5-card-description {
            font-size: 11px;
          }

          .m5-bottom {
            align-items: flex-start;
            flex-direction: column;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .m5-card,
          .m5-card-image img,
          .m5-explore-arrow {
            transition: none;
          }
        }

      `}</style>

      <div className="m5-container">

        {/* SECTION HEADER */}

        <header className="m5-header">

          <div className="m5-header-left">

            <div className="m5-eyebrow">
              INDUSTRIES WE SERVE
            </div>

            <h2>
              Geospatial Intelligence
              <br />
              Across <span>Industries.</span>
            </h2>

            <p>
              From construction sites to agricultural estates,
              mining operations and smart cities — transform
              real-world environments into accurate digital
              information with OQLO's geospatial solutions.
            </p>

          </div>

          <div className="m5-header-side">
            <strong>One Platform. Multiple Industries.</strong>
            <span>
              Capture, process, visualize and analyze
              geospatial data in one connected workflow.
            </span>
          </div>

        </header>

        {/* SECTOR CARDS */}

        <div className="m5-grid">

          {SECTORS.map((sector) => (

            <Link
              to={sector.path}
              className="m5-card"
              key={sector.id}
              onClick={goToTop}
              aria-label={`Explore ${sector.name} solutions`}
            >

              {/* BACKGROUND IMAGE */}

              <div className="m5-card-image">
                <img
                  src={sector.image}
                  alt={`${sector.name} geospatial solutions`}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="m5-card-content">

                {/* TOP */}

                <div className="m5-card-top">

                  <span className="m5-card-tag">
                    {sector.tag}
                  </span>

                  <span className="m5-card-number">
                    / {sector.number}
                  </span>

                </div>

                {/* BOTTOM */}

                <div className="m5-card-bottom">

                  <span className="m5-card-metric">
                    {sector.metric}
                  </span>

                  <h3>{sector.name}</h3>

                  <p className="m5-card-description">
                    {sector.description}
                  </p>

                  {/* KEY CAPABILITIES */}

                  <div className="m5-capabilities">
                    {sector.capabilities.map((capability) => (
                      <span key={capability}>
                        {capability}
                      </span>
                    ))}
                  </div>

                  {/* NAVIGATION */}

                  <div className="m5-explore">

                    <span className="m5-explore-text">
                      Explore Solutions
                    </span>

                    <span
                      className="m5-explore-arrow"
                      aria-hidden="true"
                    >
                      →
                    </span>

                  </div>

                </div>

              </div>

            </Link>

          ))}

        </div>

        {/* BOTTOM NOTE */}

        <div className="m5-bottom">

          <div className="m5-bottom-left">

            <div className="m5-bottom-icon">
              ✦
            </div>

            <div className="m5-bottom-text">
              <strong>
                From Reality Capture to Digital Twins
              </strong>

              <span>
                Turning aerial data into actionable intelligence.
              </span>
            </div>

          </div>

          <span className="m5-bottom-label">
            Powered by OQLO
          </span>

        </div>

      </div>

    </section>
  );
}
