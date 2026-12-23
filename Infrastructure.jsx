import React from "react";
import { Link } from "react-router-dom";

// import infrastructure1 from "../../assets/images/british_residency_1.jpg";
// import Zresta1 from "../../assets/images/zresta_villa_1.jpg";
import infrastructure1 from "../../assets/images/british_residency_1.svg";
import Zresta1 from "../../assets/images/zresta_villa_1.svg";

const Infrastructure = () => {
  const applications = [
    {
      icon: "🌉",
      title: "Bridge Inspection",
      desc: "Capture detailed aerial imagery and 3D spatial data to document bridge structures and identify visible surface conditions."
    },
    {
      icon: "🛣️",
      title: "Road Infrastructure Mapping",
      desc: "Generate aerial maps and geospatial information for road networks, highways and transportation infrastructure."
    },
    {
      icon: "🚆",
      title: "Railway Infrastructure",
      desc: "Visualize railway corridors, surrounding land and infrastructure assets through drone-based surveying."
    },
    {
      icon: "🏗️",
      title: "Construction Monitoring",
      desc: "Monitor construction progress using periodic drone surveys, 3D models and visual comparisons."
    },
    {
      icon: "💧",
      title: "Water Infrastructure",
      desc: "Map reservoirs, canals, drainage networks and other water-related infrastructure."
    },
    {
      icon: "🌐",
      title: "Infrastructure Digital Twins",
      desc: "Transform survey information into digital representations for infrastructure visualization and documentation."
    }
  ];

  const outputs = [
    "Infrastructure Orthomosaic Maps",
    "3D Infrastructure Models",
    "Dense Point Cloud Data",
    "Digital Surface Models",
    "Digital Terrain Models",
    "Contour Maps",
    "Bridge Inspection Documentation",
    "Construction Progress Reports",
    "CAD-ready Survey Outputs"
  ];

  const workflow = [
    [
      "01",
      "Data Capture",
      "Collect aerial images and spatial information using drone surveying technologies."
    ],
    [
      "02",
      "Data Processing",
      "Process captured data into orthomosaics, point clouds and 3D models."
    ],
    [
      "03",
      "Infrastructure Analysis",
      "Visualize infrastructure assets and examine spatial measurements and site conditions."
    ],
    [
      "04",
      "Reporting & Delivery",
      "Prepare survey outputs, visual documentation and project-ready deliverables."
    ]
  ];

  return (
    <main className="infra-page">

      <style>{`
        .infra-page {
          --oqlo-blue: #1677D2;
          --oqlo-blue-dark: #105CA8;
          --oqlo-blue-soft: #EAF4FF;
          --oqlo-blue-border: #D6E8FA;

          --infra-bg: #FFFFFF;
          --infra-card-bg: #FFFFFF;
          --infra-section-bg: #FFFFFF;

          --infra-heading: #173B60;
          --infra-description: #647B91;

          --infra-hero-heading: #FFFFFF;
          --infra-hero-description: #F1F7FF;

          font-family: Inter, Arial, sans-serif;
          color: var(--infra-heading);
          background: var(--infra-bg);
          overflow: hidden;
        }

        .infra-page * {
          box-sizing: border-box;
        }

        .infra-container {
          width: min(1180px, 91%);
          margin: auto;
        }

        /* =====================================
           HERO SECTION
        ===================================== */

        .infra-hero {
          min-height: 630px;
          display: flex;
          align-items: center;
          position: relative;

          background-color: #105CA8;

          background-image:
            linear-gradient(
              115deg,
              rgba(16, 92, 168, 0.78),
              rgba(22, 119, 210, 0.55),
              rgba(16, 92, 168, 0.30)
            ),
            url(${infrastructure1});

          background-position: center;
          background-size: cover;
          background-repeat: no-repeat;
        }

        .infra-hero-content {
          max-width: 720px;
          padding: 100px 0;
        }

        .infra-tag {
          color: var(--oqlo-blue);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .infra-hero .infra-tag {
          color: #FFFFFF;
        }

        .infra-hero h1 {
          font-size: clamp(42px, 6vw, 72px);
          line-height: 1.08;
          letter-spacing: -2px;
          margin: 22px 0;
          color: var(--infra-hero-heading);
        }

        .infra-hero h1 span {
          color: #FFFFFF;
          display: inline;
        }

        .infra-hero p {
          color: var(--infra-hero-description);
          font-size: 17px;
          line-height: 1.8;
          max-width: 620px;
        }

        .infra-btn {
          display: inline-block;
          background: var(--oqlo-blue);
          color: #FFFFFF;
          text-decoration: none;
          padding: 14px 24px;
          border-radius: 7px;
          margin-top: 22px;
          font-size: 13px;
          font-weight: 800;
          transition: .25s ease;
        }

        .infra-btn:hover {
          background: var(--oqlo-blue-dark);
          transform: translateY(-3px);
        }

        /* =====================================
           COMMON SECTIONS
        ===================================== */

        .infra-section {
          padding: 85px 0;
          background: var(--infra-section-bg);
        }

        .infra-heading {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 45px;
        }

        .infra-heading small {
          color: var(--oqlo-blue);
          font-weight: 800;
          letter-spacing: 2px;
        }

        .infra-heading h2 {
          font-size: clamp(30px, 4vw, 43px);
          margin: 14px 0;
          color: var(--infra-heading);
        }

        .infra-heading p {
          font-size: 15px;
          color: var(--infra-description);
          line-height: 1.8;
        }

        /* =====================================
           APPLICATIONS
           CORRIDOR MAPPING CARD DESIGN
        ===================================== */

        .infra-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .infra-card {
          padding: 27px;
          border: 1px solid #e1eaf3;
          background: linear-gradient(145deg, #ffffff, #f5f9fe);
          border-radius: 13px;
          transition: .35s ease;
          position: relative;
          overflow: hidden;
        }

        .infra-card::before {
          content: "";
          position: absolute;
          width: 4px;
          height: 0;
          left: 0;
          top: 0;
          background: var(--oqlo-blue);
          transition: height .35s ease;
        }

        .infra-card:hover::before {
          height: 100%;
        }

        .infra-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 16px 35px rgba(24, 58, 80, .10);
          border-color: #a9d3f5;
          background: #ffffff;
        }

        .infra-icon {
          width: 55px;
          height: 55px;
          display: grid;
          place-items: center;
          font-size: 28px;
          border-radius: 12px;
          background: var(--oqlo-blue-soft);
          transition: .35s ease;
        }

        .infra-card:hover .infra-icon {
          transform: rotate(-7deg) scale(1.08);
          background: #d8ebff;
        }

        .infra-card h3 {
          font-size: 18px;
          margin: 18px 0 10px;
          color: var(--infra-heading);
        }

        .infra-card p {
          color: var(--infra-description);
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        /* =====================================
           FEATURE + SINGLE IMAGE
        ===================================== */

        .infra-feature {
          display: grid;
          grid-template-columns: .9fr 1.1fr;
          gap: 45px;
          align-items: center;
          padding: 75px 0;
        }

        .infra-feature h2 {
          font-size: 38px;
          line-height: 1.2;
          margin: 14px 0;
          color: var(--oqlo-blue-dark);
        }

        .infra-feature p {
          color: #526D87;
          font-size: 14px;
          line-height: 1.9;
        }

        .infra-gallery {
          height: 390px;
          overflow: hidden;
          border-radius: 15px;
          background: #EAF4FF;
        }

        .infra-gallery-item {
          position: relative;
          width: 100%;
          height: 100%;
          overflow: hidden;
          border-radius: 15px;
        }

        .infra-gallery-item img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          transition: transform .4s ease;
        }

        .infra-gallery-item:hover img {
          transform: scale(1.06);
        }

        .infra-caption {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          padding: 35px 20px 18px;
          color: #FFFFFF;
          background: linear-gradient(
            transparent,
            rgba(8, 27, 39, .85)
          );
        }

        .infra-caption h4 {
          margin: 0 0 4px;
          font-size: 15px;
        }

        .infra-caption span {
          font-size: 12px;
          color: #DCEBED;
        }

        /* =====================================
           WORKFLOW
        ===================================== */

        .infra-workflow {
          background: #F3F8FD;
          padding: 75px 0;
        }

        .infra-steps {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 15px;
        }

        .infra-step {
          padding: 25px 20px;
          background: #FFFFFF;
          border: 1px solid var(--oqlo-blue-border);
          border-radius: 11px;
          transition: .25s ease;
        }

        .infra-step:hover {
          border-color: var(--oqlo-blue);
          transform: translateY(-4px);
          box-shadow: 0 10px 25px rgba(22, 119, 210, .07);
        }

        .infra-step b {
          color: var(--oqlo-blue);
          font-size: 25px;
        }

        .infra-step h3 {
          font-size: 16px;
          margin: 14px 0 8px;
          color: var(--infra-heading);
        }

        .infra-step p {
          font-size: 12px;
          line-height: 1.7;
          color: var(--infra-description);
        }

        /* =====================================
           OUTPUTS
        ===================================== */

        .infra-outputs {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
        }

        .infra-output {
          padding: 18px;
          border: 1px solid var(--oqlo-blue-border);
          background: #F5F9FE;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 700;
          color: var(--infra-heading);
          transition: .25s ease;
        }

        .infra-output:hover {
          border-color: var(--oqlo-blue);
          background: var(--oqlo-blue-soft);
          transform: translateY(-2px);
        }

        .infra-output span {
          color: var(--oqlo-blue);
          margin-right: 9px;
        }

        /* =====================================
           RESPONSIVE DESIGN
        ===================================== */

        @media(max-width: 950px) {
          .infra-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .infra-feature {
            gap: 30px;
          }

          .infra-steps {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media(max-width: 850px) {
          .infra-feature {
            grid-template-columns: 1fr;
            gap: 25px;
          }
        }

        @media(max-width: 600px) {
          .infra-hero {
            min-height: 540px;
            background-position: center;
          }

          .infra-hero-content {
            padding: 75px 0;
          }

          .infra-hero h1 {
            letter-spacing: -1px;
          }

          .infra-grid,
          .infra-feature,
          .infra-outputs,
          .infra-steps {
            grid-template-columns: 1fr;
          }

          .infra-section {
            padding: 60px 0;
          }

          .infra-feature h2 {
            font-size: 30px;
          }

          .infra-gallery {
            height: 330px;
          }

          .infra-caption {
            padding: 30px 14px 12px;
          }
        }

        @media(prefers-reduced-motion: reduce) {
          .infra-page *,
          .infra-page *::before,
          .infra-page *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="infra-hero">
        <div className="infra-container">
          <div className="infra-hero-content">

            <div className="infra-tag">
              OQLO · Infrastructure
            </div>

            <h1>
              Mapping Infrastructure.
              <span> Building Tomorrow.</span>
            </h1>

            <p>
              Transform infrastructure projects through drone surveys,
              geospatial mapping, 3D models and digital twin technologies.
            </p>

            <Link className="infra-btn" to="/contact">
              Explore OQLO Solutions →
            </Link>

          </div>
        </div>
      </section>

      {/* =====================================
          INFRASTRUCTURE APPLICATIONS
      ===================================== */}

      <section className="infra-section">
        <div className="infra-container">

          <div className="infra-heading">
            <small>INFRASTRUCTURE APPLICATIONS</small>

            <h2>
              Understand Infrastructure in Detail
            </h2>

            <p>
              Convert real-world infrastructure environments into useful
              spatial information for mapping, visualization and documentation.
            </p>
          </div>

          <div className="infra-grid">
            {applications.map((item) => (
              <article className="infra-card" key={item.title}>

                <div className="infra-icon">
                  {item.icon}
                </div>

                <h3>{item.title}</h3>

                <p>{item.desc}</p>

              </article>
            ))}
          </div>

        </div>
      </section>

      {/* =====================================
          FEATURE + SINGLE IMAGE
      ===================================== */}

      <section className="infra-container infra-feature">

        <div>
          <div className="infra-tag">
            DIGITAL INFRASTRUCTURE
          </div>

          <h2>
            Bring Infrastructure Data into a Digital Environment
          </h2>

          <p>
            Drone-based RGB and LiDAR surveys can capture detailed information
            about roads, bridges, buildings and construction sites.
          </p>

          <p>
            Processed outputs such as orthomosaic maps, point clouds and 3D
            models help teams visualize existing conditions and document
            infrastructure projects.
          </p>

          <Link className="infra-btn" to="/">
            Discover OQLO →
          </Link>
        </div>

        <div className="infra-gallery">
          <div className="infra-gallery-item">

            <img
              src={Zresta1}
              alt="Infrastructure project visualization"
              loading="lazy"
            />

            <div className="infra-caption">
              <h4>Infrastructure Site View</h4>
              <span>visualization and documentation</span>
            </div>

          </div>
        </div>

      </section>

      {/* =====================================
          INFRASTRUCTURE WORKFLOW
      ===================================== */}

      <section className="infra-workflow">
        <div className="infra-container">

          <div className="infra-heading">
            <small>OQLO WORKFLOW</small>

            <h2>
              From Survey to Infrastructure Intelligence
            </h2>

            <p>
              A structured workflow for capturing, processing and visualizing
              infrastructure survey information.
            </p>
          </div>

          <div className="infra-steps">
            {workflow.map(([number, title, desc]) => (
              <div className="infra-step" key={number}>

                <b>{number}</b>

                <h3>{title}</h3>

                <p>{desc}</p>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =====================================
          INFRASTRUCTURE OUTPUTS
      ===================================== */}

      <section className="infra-section">
        <div className="infra-container">

          <div className="infra-heading">
            <small>PROJECT DELIVERABLES</small>

            <h2>
              Infrastructure Survey Outputs
            </h2>

            <p>
              Digital survey products for infrastructure visualization,
              analysis and documentation.
            </p>
          </div>

          <div className="infra-outputs">
            {outputs.map((item) => (
              <div className="infra-output" key={item}>

                <span>✓</span>

                {item}

              </div>
            ))}
          </div>

        </div>
      </section>

    </main>
  );
};

export default Infrastructure;
