

import React from "react";
import { Link } from "react-router-dom";

// import Buddhavanam1 from "../../assets/images/Buddhavanam_image_1.jpg";
// import Buddhavanam3 from "../../assets/images/Buddhavanam_image_3.jpg";

// // Construction survey deliverable images
// import contourImage from "../../assets/images/constructioncontourlines.png";
// import dsmImage from "../../assets/images/constructiondsm.png";
// import volumetricImage from "../../assets/images/constructionvolumetricanalysis.png";
// import measurementImage from "../../assets/images/constructionmeasuringtool.png";
// import pointCloudImage from "../../assets/images/constructionpointcloud.png";
// import orthomosaicImage from "../../assets/images/constructionorthomosaic.png";
// import meshImage from "../../assets/images/constructionmesh.png";
import Buddhavanam1 from "../../assets/images/Buddhavanam_image_1.svg";
import Buddhavanam3 from "../../assets/images/Buddhavanam_image_3.svg";

// Construction survey deliverable images
import contourImage from "../../assets/images/constructioncontourlines.svg";
import dsmImage from "../../assets/images/constructiondsm.svg";
import volumetricImage from "../../assets/images/constructionvolumetricanalysis.svg";
import measurementImage from "../../assets/images/constructionmeasuringtool.svg";
import pointCloudImage from "../../assets/images/constructionpointcloud.svg";
import orthomosaicImage from "../../assets/images/constructionorthomosaic.svg";
import meshImage from "../../assets/images/constructionmesh.svg";

const Construction = () => {

  const applications = [
    {
      icon: "🏗️",
      title: "Construction Progress Monitoring",
      desc: "Capture repeat aerial surveys to visually compare site conditions and monitor project development."
    },
    {
      icon: "🗺️",
      title: "Site Mapping",
      desc: "Generate orthomosaic maps and detailed aerial representations for construction site understanding."
    },
    {
      icon: "📐",
      title: "3D Site Modeling",
      desc: "Convert drone imagery into detailed 3D models and point clouds for spatial visualization."
    },
    {
      icon: "📊",
      title: "Earthwork Analysis",
      desc: "Use terrain models and volume measurement workflows to evaluate excavated and accumulated materials."
    },
    {
      icon: "📁",
      title: "CAD Integration",
      desc: "Use generated CAD-ready outputs to support planning, engineering and design workflows."
    },
    {
      icon: "🤝",
      title: "Project Collaboration",
      desc: "Share survey outputs and visual project information to support communication and decision-making."
    }
  ];

  // Construction survey deliverables
  const deliverables = [
    {
      image: orthomosaicImage,
      number: "01",
      title: "Orthomosaic Mapping",
      desc: "High-resolution, georeferenced aerial maps that provide a detailed top-down view of construction sites, buildings and surrounding land."
    },
    {
      image: pointCloudImage,
      number: "02",
      title: "3D Point Cloud",
      desc: "Detailed 3D spatial data representing buildings, structures, terrain and surrounding site features for accurate visualization and analysis."
    },
    {
      image: measurementImage,
      number: "03",
      title: "Precision Measurement",
      desc: "Measure distances, areas, heights and other spatial dimensions to support construction planning, inspection and site management."
    },
    {
      image: volumetricImage,
      number: "04",
      title: "Volumetric Analysis",
      desc: "Calculate the volume of excavated earth, stockpiles and accumulated construction materials using processed 3D survey data."
    },
    {
      image: dsmImage,
      number: "05",
      title: "Digital Surface Model",
      desc: "Visualize surface elevations, building structures and terrain variations to support construction site analysis and planning."
    },
    {
      image: contourImage,
      number: "06",
      title: "Contour Mapping",
      desc: "Generate elevation contour lines to understand ground levels, slopes and terrain characteristics for construction and engineering."
    },
    {
      image: meshImage,
      number: "07",
      title: "3D Mesh Model",
      desc: "Create realistic 3D representations of construction sites and structures using drone photogrammetry and processed survey imagery."
    }
  ];

  const benefits = [
    {
      icon: "🏗️",
      title: "Improved Construction Monitoring",
      points: [
        "Capture aerial survey data to monitor construction progress and site conditions.",
        "Compare survey outputs from different project stages to understand site development.",
        "Provide visual documentation to support project reviews and reporting."
      ]
    },
    {
      icon: "📏",
      title: "Accurate Measurements & Analysis",
      points: [
        "Measure distances, areas, elevations and volumes using processed survey data.",
        "Support earthwork calculations and material quantity estimation.",
        "Use geospatial outputs to improve site planning and engineering workflows."
      ]
    },
    {
      icon: "🛡️",
      title: "Improved Site Safety & Inspection",
      points: [
        "Capture visual information from difficult-to-access construction areas.",
        "Support site inspections using aerial imagery and 3D visualization.",
        "Reduce the need for certain manual site documentation activities."
      ]
    },
    {
      icon: "⚡",
      title: "Better Time & Project Efficiency",
      points: [
        "Collect large-scale site information through drone-based surveys.",
        "Organize survey outputs for easier project documentation and review.",
        "Support faster communication between construction and engineering teams."
      ]
    }
  ];

  return (
    <main className="const-page">

      <style>{`

        /* =====================================
           OQLO CONSTRUCTION COLOR SYSTEM
        ===================================== */

        .const-page {
          --oqlo-blue: #1677D2;
          --oqlo-blue-dark: #105CA8;
          --oqlo-blue-soft: #EAF4FF;
          --oqlo-blue-border: #D6E8FA;

          --const-bg: #FFFFFF;
          --const-card-bg: #FFFFFF;
          --const-section-bg: #FFFFFF;

          --const-heading: #173B60;
          --const-description: #647B91;
          --const-feature-heading: #105CA8;

          --const-tag: #1677D2;

          --const-button-bg: #1677D2;
          --const-button-text: #FFFFFF;
          --const-button-hover: #105CA8;

          font-family: Inter, Arial, sans-serif;
          color: var(--const-heading);
          background: var(--const-bg);
          overflow: hidden;
        }

        .const-page * {
          box-sizing: border-box;
        }

        .const-container {
          width: min(1180px, 91%);
          margin: auto;
        }

        /* =====================================
           HERO SECTION
        ===================================== */

        .const-hero {
          min-height: 630px;
          display: flex;
          align-items: center;
          color: #FFFFFF;

          background:
            linear-gradient(
              115deg,
              rgba(10, 48, 91, .88),
              rgba(16, 92, 168, .60),
              rgba(22, 119, 210, .35)
            ),
            url(${Buddhavanam1}) center/cover no-repeat;

          position: relative;
        }

        .const-hero-content {
          max-width: 720px;
          padding: 100px 0;
        }

        .const-tag {
          color: var(--const-tag);
          font-size: 12px;
          letter-spacing: 2px;
          font-weight: 800;
          text-transform: uppercase;
        }

        .const-hero .const-tag {
          color: #FFFFFF;
        }

        .const-hero h1 {
          font-size: clamp(42px, 6vw, 72px);
          line-height: 1.08;
          letter-spacing: -2px;
          margin: 22px 0;
          color: #FFFFFF;
        }

        .const-hero h1 span {
          color: #A9D3FF;
        }

        .const-hero p {
          color: #EAF4FF;
          font-size: 17px;
          line-height: 1.8;
          max-width: 620px;
        }

        .const-btn {
          display: inline-block;
          background: var(--const-button-bg);
          color: var(--const-button-text);
          text-decoration: none;
          padding: 14px 24px;
          border-radius: 7px;
          margin-top: 22px;
          font-size: 13px;
          font-weight: 800;
          transition: .25s ease;
        }

        .const-btn:hover {
          background: var(--const-button-hover);
          color: #FFFFFF;
          transform: translateY(-3px);
        }

        /* =====================================
           COMMON SECTIONS
        ===================================== */

        .const-section {
          padding: 85px 0;
          background: var(--const-section-bg);
        }

        .const-heading {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 45px;
        }

        .const-heading small {
          color: var(--const-tag);
          font-weight: 800;
          letter-spacing: 2px;
        }

        .const-heading h2 {
          font-size: clamp(30px, 4vw, 43px);
          margin: 14px 0;
          color: var(--const-heading);
        }

        .const-heading p {
          font-size: 15px;
          color: var(--const-description);
          line-height: 1.8;
        }

        /* =====================================
           APPLICATION CARDS
           CORRIDOR MAPPING DESIGN APPLIED
        ===================================== */

        .const-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .const-card {
          padding: 27px;
          border: 1px solid #e1eaf3;
          background: linear-gradient(145deg, #ffffff, #f5f9fe);
          border-radius: 13px;
          transition: .35s ease;
          position: relative;
          overflow: hidden;
        }

        .const-card::before {
          content: "";
          position: absolute;
          width: 4px;
          height: 0;
          left: 0;
          top: 0;
          background: var(--oqlo-blue);
          transition: height .35s ease;
        }

        .const-card:hover::before {
          height: 100%;
        }

        .const-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 16px 35px rgba(24, 58, 80, .10);
          border-color: #a9d3f5;
          background: #ffffff;
        }

        .const-icon {
          width: 55px;
          height: 55px;
          display: grid;
          place-items: center;
          font-size: 28px;
          border-radius: 12px;
          background: var(--oqlo-blue-soft);
          transition: .35s ease;
        }

        .const-card:hover .const-icon {
          transform: rotate(-7deg) scale(1.08);
          background: #d8ebff;
        }

        .const-card h3 {
          font-size: 18px;
          margin: 18px 0 10px;
          color: var(--const-heading);
        }

        .const-card p {
          color: var(--const-description);
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        /* =====================================
           FEATURE SECTION
        ===================================== */

        .const-feature {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 55px;
          padding: 75px 0;
          background: #FFFFFF;
        }

        .const-feature img {
          width: 100%;
          height: 390px;
          object-fit: cover;
          border-radius: 15px;
          display: block;
          box-shadow: 0 15px 40px rgba(18, 59, 112, .12);
        }

        .const-feature h2 {
          font-size: 38px;
          line-height: 1.2;
          margin: 14px 0;
          color: var(--const-feature-heading);
        }

        .const-feature p {
          color: #526D87;
          font-size: 14px;
          line-height: 1.9;
        }

        /* =====================================
           PROJECT SHOWCASE
        ===================================== */

        .const-project {
          padding: 85px 0;
          background: #FFFFFF;
        }

        .const-project-grid {
          display: grid;
          grid-template-columns: 1.15fr .85fr;
          gap: 25px;
          align-items: stretch;
        }

        .const-project-main,
        .const-project-side {
          position: relative;
          overflow: hidden;
          border-radius: 16px;
          min-height: 340px;
          background: var(--oqlo-blue-soft);
        }

        .const-project-main img,
        .const-project-side img {
          width: 100%;
          height: 100%;
          min-height: 340px;
          object-fit: cover;
          display: block;
          transition: transform .5s ease;
        }

        .const-project-main:hover img,
        .const-project-side:hover img {
          transform: scale(1.04);
        }

        .const-project-caption {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          padding: 35px 25px 25px;
          color: #FFFFFF;

          background: linear-gradient(
            transparent,
            rgba(8, 43, 83, .94)
          );
        }

        .const-project-caption small {
          color: #A9D3FF;
          font-size: 11px;
          letter-spacing: 2px;
          font-weight: 800;
        }

        .const-project-caption h3 {
          font-size: 23px;
          margin: 9px 0 5px;
          color: #FFFFFF;
        }

        .const-project-caption p {
          font-size: 13px;
          color: #EAF4FF;
          line-height: 1.7;
          margin: 0;
        }

        /* =====================================
           CONSTRUCTION DELIVERABLES
        ===================================== */

        .const-deliverables {
          padding: 90px 0;
          background: #F7FAFE;
        }

        .const-deliverables-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .const-deliverable-card {
          background: #FFFFFF;
          border: 1px solid var(--oqlo-blue-border);
          border-radius: 14px;
          overflow: hidden;
          transition: .3s ease;
        }

        .const-deliverable-card:hover {
          transform: translateY(-6px);
          border-color: var(--oqlo-blue);
          box-shadow: 0 15px 35px rgba(22, 119, 210, .12);
        }

        .const-deliverable-image {
          width: 100%;
          height: 230px;
          display: block;
          object-fit: cover;
          background: #EAF4FF;
        }

        .const-deliverable-content {
          padding: 23px;
        }

        .const-deliverable-number {
          color: var(--oqlo-blue);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .const-deliverable-content h3 {
          color: #173B60;
          font-size: 19px;
          margin: 12px 0;
        }

        .const-deliverable-content p {
          color: #647B91;
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        /* =====================================
           PROJECT BENEFITS
        ===================================== */

        .const-benefits {
          padding: 90px 0;
          background: #FFFFFF;
        }

        .const-benefits-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 22px;
        }

        .const-benefit-card {
          padding: 30px;
          border: 1px solid var(--oqlo-blue-border);
          border-radius: 14px;
          background: #FFFFFF;
          transition: .25s ease;
        }

        .const-benefit-card:hover {
          border-color: var(--oqlo-blue);
          box-shadow: 0 12px 30px rgba(22, 119, 210, .08);
          transform: translateY(-4px);
        }

        .const-benefit-icon {
          width: 54px;
          height: 54px;
          display: grid;
          place-items: center;
          border-radius: 12px;
          background: var(--oqlo-blue-soft);
          font-size: 27px;
          margin-bottom: 18px;
        }

        .const-benefit-card h3 {
          color: #173B60;
          font-size: 19px;
          margin: 0 0 17px;
        }

        .const-benefit-card ul {
          padding-left: 19px;
          margin: 0;
        }

        .const-benefit-card li {
          color: #647B91;
          font-size: 13px;
          line-height: 1.8;
          margin-bottom: 10px;
        }

        .const-benefit-card li::marker {
          color: var(--oqlo-blue);
        }

        /* =====================================
           CALL TO ACTION
        ===================================== */

        .const-cta {
          margin: 80px auto;
          padding: 65px 25px;
          border-radius: 18px;
          text-align: center;
          color: #FFFFFF;

          background: linear-gradient(
            120deg,
            #10477F,
            #1769C2
          );
        }

        .const-cta h2 {
          font-size: clamp(27px, 4vw, 40px);
          margin: 0 0 15px;
          color: #FFFFFF;
        }

        .const-cta p {
          max-width: 650px;
          margin: auto;
          color: #EAF4FF;
          line-height: 1.8;
          font-size: 14px;
        }

        .const-cta .const-btn {
          background: #FFFFFF;
          color: var(--oqlo-blue-dark);
        }

        .const-cta .const-btn:hover {
          background: #EAF4FF;
          color: var(--oqlo-blue-dark);
        }

        /* =====================================
           TABLET RESPONSIVE
        ===================================== */

        @media(max-width: 950px) {
          .const-grid,
          .const-deliverables-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .const-feature {
            gap: 30px;
          }
        }

        /* =====================================
           MOBILE RESPONSIVE
        ===================================== */

        @media(max-width: 600px) {
          .const-hero {
            min-height: 540px;
            background-position: center;
          }

          .const-hero-content {
            padding: 75px 0;
          }

          .const-hero h1 {
            letter-spacing: -1px;
          }

          .const-grid,
          .const-feature,
          .const-deliverables-grid,
          .const-benefits-grid,
          .const-project-grid {
            grid-template-columns: 1fr;
          }

          .const-feature img {
            height: 260px;
          }

          .const-feature h2 {
            font-size: 30px;
          }

          .const-deliverable-image {
            height: 220px;
          }

          .const-section,
          .const-project,
          .const-deliverables,
          .const-benefits {
            padding: 60px 0;
          }

          .const-project-main,
          .const-project-side,
          .const-project-main img,
          .const-project-side img {
            min-height: 260px;
          }

          .const-benefit-card {
            padding: 24px;
          }
        }

      `}</style>

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="const-hero">
        <div className="const-container">
          <div className="const-hero-content">

            <div className="const-tag">
              OQLO · CONSTRUCTION
            </div>

            <h1>
              Build with
              <span> Precision. </span>
              Monitor with Intelligence.
            </h1>

            <p>
              Bring construction sites into a measurable digital
              environment through drone surveys, 3D mapping,
              point clouds and digital twin workflows.
            </p>

            <Link className="const-btn" to="/contact">
              Explore OQLO Solutions →
            </Link>

          </div>
        </div>
      </section>

      {/* =====================================
          CONSTRUCTION APPLICATIONS
      ===================================== */}

      <section className="const-section">
        <div className="const-container">

          <div className="const-heading">
            <small>CONSTRUCTION APPLICATIONS</small>

            <h2>
              Better Visibility Across Every Project
            </h2>

            <p>
              Capture, process and visualize construction site data
              to support project monitoring, measurements and
              engineering workflows.
            </p>
          </div>

          <div className="const-grid">
            {applications.map((item) => (
              <article className="const-card" key={item.title}>
                <div className="const-icon">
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
          DIGITAL CONSTRUCTION FEATURE
      ===================================== */}

      <section className="const-container const-feature">

        <div>
          <div className="const-tag">
            DIGITAL CONSTRUCTION
          </div>

          <h2>
            Turn Construction Sites into Digital Twins
          </h2>

          <p>
            OQLO's drone survey workflow uses RGB and LiDAR
            technologies to capture site information. Processed
            imagery can be transformed into orthomosaics,
            point clouds and detailed 3D models.
          </p>

          <p>
            These outputs help teams visualize site conditions,
            perform measurements, compare project data and
            work with CAD-ready information.
          </p>

          <Link className="const-btn" to="/">
            Discover OQLO →
          </Link>
        </div>

        <img
          src={Buddhavanam3}
          alt="Buddhavanam drone survey project"
          loading="lazy"
        />

      </section>

      {/* =====================================
          PROJECT SHOWCASE
      ===================================== */}

      <section className="const-project">
        <div className="const-container">

          <div className="const-heading">
            <small>OQLO PROJECT SHOWCASE</small>

            <h2>
              Real-World Survey Visualization
            </h2>

            <p>
              Explore project imagery captured and documented
              through drone survey and digital visualization workflows.
            </p>
          </div>

          <div className="const-project-grid">

            <div className="const-project-main">

              <img
                src={Buddhavanam1}
                alt="Buddhavanam aerial project view"
                loading="lazy"
              />

              <div className="const-project-caption">
                <small>PROJECT VISUALIZATION</small>

                <h3>
                  Buddhavanam – Aerial Survey
                </h3>

                <p>
                  Aerial project imagery for site understanding
                  and digital documentation.
                </p>
              </div>

            </div>

            <div className="const-project-side">

              <img
                src={Buddhavanam3}
                alt="Buddhavanam project survey view"
                loading="lazy"
              />

              <div className="const-project-caption">
                <small>DIGITAL DOCUMENTATION</small>

                <h3>
                  3D Survey Visualization
                </h3>

                <p>
                  Visual representation of real-world project
                  environments using survey imagery.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* =====================================
          CONSTRUCTION SURVEY DELIVERABLES
      ===================================== */}

      <section className="const-deliverables">
        <div className="const-container">

          <div className="const-heading">
            <small>DELIVERABLES · WHAT WE PROVIDE</small>

            <h2>
              Construction Survey and Mapping Outputs
            </h2>

            <p>
              Transform construction survey data into detailed
              geospatial outputs. Explore orthomosaic maps,
              point clouds, elevation models, measurements,
              volumetric analysis and realistic 3D representations
              generated from drone data.
            </p>
          </div>

          <div className="const-deliverables-grid">

            {deliverables.map((item) => (
              <article
                className="const-deliverable-card"
                key={item.number}
              >

                <img
                  className="const-deliverable-image"
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />

                <div className="const-deliverable-content">

                  <div className="const-deliverable-number">
                    DELIVERABLE {item.number}
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.desc}</p>

                </div>

              </article>
            ))}

          </div>

        </div>
      </section>

      {/* =====================================
          BENEFITS OF DRONE TECHNOLOGY
      ===================================== */}

      <section className="const-benefits">
        <div className="const-container">

          <div className="const-heading">
            <small>WHY DRONE TECHNOLOGY</small>

            <h2>
              Benefits of Drone Technology in Construction
            </h2>

            <p>
              Drone surveying and geospatial analysis provide
              valuable information for construction monitoring,
              site measurements, risk identification and
              efficient project planning.
            </p>
          </div>

          <div className="const-benefits-grid">

            {benefits.map((item) => (
              <article
                className="const-benefit-card"
                key={item.title}
              >

                <div className="const-benefit-icon">
                  {item.icon}
                </div>

                <h3>{item.title}</h3>

                <ul>
                  {item.points.map((point, index) => (
                    <li key={index}>
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================
          CALL TO ACTION
      ===================================== */}

      <section className="const-container">
        <div className="const-cta">
          <h2>
            Build Smarter with OQLO
          </h2>

          <p>
            Discover how drone surveying, 3D mapping and digital
            twin technologies can support your construction
            projects with better visualization and measurable
            site information.
          </p>

          <Link className="const-btn" to="/contact">
            Connect with OQLO →
          </Link>
        </div>
      </section>

    </main>
  );
};

export default Construction;
