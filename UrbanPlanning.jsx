import React from "react";
import { Link } from "react-router-dom";

// import villaOrthomosaic from "../../assets/images/Villa_Orthomosaic.png";

// import urbanOrthomosaic from "../../assets/images/urbanorthomosaic.png";
// import urbanMesh from "../../assets/images/urbanmesh.png";
// import urbanContourLines from "../../assets/images/urbancontourlines.png";
// import urbanDSM from "../../assets/images/urbandsm.png";
// import urbanVolumetricAnalysis from "../../assets/images/urbanvolumetricanalysis.png";
// import urbanMeasuringTool from "../../assets/images/urbanmeasuringtool.png";
// import urbanPointCloud from "../../assets/images/urbanpointcloud.png";
import villaOrthomosaic from "../../assets/images/Villa_Orthomosaic.svg";

import villaGCP from "../../assets/images/zresta_villa_2.svg";

import urbanOrthomosaic from "../../assets/images/urbanorthomosaic.svg";
import urbanMesh from "../../assets/images/urbanmesh.svg";
import urbanContourLines from "../../assets/images/urbancontourlines.svg";
import urbanDSM from "../../assets/images/urbandsm.svg";
import urbanVolumetricAnalysis from "../../assets/images/urbanvolumetricanalysis.svg";
import urbanMeasuringTool from "../../assets/images/urbanmeasuringtool.svg";
import urbanPointCloud from "../../assets/images/urbanpointcloud.svg";

const UrbanPlanning = () => {
  const applications = [
    {
      icon: "🏙️",
      title: "Urban Area Mapping",
      desc: "Create detailed aerial maps to visualize urban areas, buildings, roads and surrounding land."
    },
    {
      icon: "🛣️",
      title: "Road & Infrastructure Surveys",
      desc: "Capture aerial imagery and spatial data to support infrastructure documentation and planning."
    },
    {
      icon: "🌳",
      title: "Land Use Visualization",
      desc: "Use orthomosaic imagery and mapping outputs to understand land patterns and site characteristics."
    },
    {
      icon: "🏢",
      title: "3D City Modeling",
      desc: "Transform drone imagery into 3D models and point clouds for detailed urban visualization."
    },
    {
      icon: "📏",
      title: "Land Measurement",
      desc: "Use spatial data and measurement tools to understand distances, areas and site dimensions."
    },
    {
      icon: "🌐",
      title: "Urban Digital Twins",
      desc: "Create digital representations of surveyed urban environments for visualization and analysis."
    }
  ];

  const deliverables = [
    {
      image: urbanOrthomosaic,
      number: "01",
      title: "Urban Orthomosaic Mapping",
      desc: "High-resolution, georeferenced aerial maps that provide a detailed top-down view of urban areas, buildings, roads and land boundaries."
    },
    {
      image: urbanMesh,
      number: "02",
      title: "3D Mesh Model",
      desc: "Detailed 3D representations of buildings, structures and surrounding environments generated from processed drone survey data."
    },
    {
      image: urbanContourLines,
      number: "03",
      title: "Contour Mapping",
      desc: "Generate elevation contour lines to understand ground levels, terrain variations, slopes and site characteristics."
    },
    {
      image: urbanDSM,
      number: "04",
      title: "Digital Surface Model",
      desc: "Visualize surface elevations, buildings, vegetation and terrain variations to support urban planning and site analysis."
    },
    {
      image: urbanVolumetricAnalysis,
      number: "05",
      title: "Volumetric Analysis",
      desc: "Estimate the volume of earthwork, excavation, stockpiles and other materials using processed 3D survey data."
    },
    {
      image: urbanMeasuringTool,
      number: "06",
      title: "Precision Measurement",
      desc: "Measure distances, areas, heights and other spatial dimensions to support infrastructure and land-use planning."
    },
    {
      image: urbanPointCloud,
      number: "07",
      title: "3D Point Cloud",
      desc: "Detailed 3D spatial data representing buildings, terrain, roads and surrounding urban features."
    }
  ];

  const benefits = [
    {
      icon: "🏙️",
      title: "Better Urban Planning & Visualization",
      points: [
        "Provides high-resolution aerial imagery for understanding urban areas and surrounding infrastructure.",
        "Creates detailed 3D representations of buildings, roads and terrain.",
        "Helps visualize existing site conditions for better planning and documentation."
      ]
    },
    {
      icon: "📏",
      title: "Accurate Measurements & Spatial Analysis",
      points: [
        "Supports distance, area and elevation measurements using processed survey data.",
        "Provides contour maps and surface models to understand terrain characteristics.",
        "Helps estimate excavation, earthwork and material volumes."
      ]
    },
    {
      icon: "🛡️",
      title: "Improved Infrastructure Documentation",
      points: [
        "Captures detailed spatial information for roads, buildings and infrastructure.",
        "Reduces the need for repeated manual site inspections.",
        "Provides digital records that can support project monitoring and documentation."
      ]
    },
    {
      icon: "⚡",
      title: "Time & Operational Efficiency",
      points: [
        "Accelerates large-area data collection through drone-based surveying.",
        "Transforms captured information into multiple geospatial deliverables.",
        "Makes survey outputs easier to visualize, measure and share."
      ]
    }
  ];

  return (
    <main className="urban-page">
      <style>{`
        .urban-page {
          --oqlo-blue: #1677D2;
          --oqlo-blue-dark: #105CA8;
          --oqlo-blue-soft: #EAF4FF;
          --oqlo-blue-border: #D6E8FA;

          --urban-bg: #FFFFFF;
          --urban-card-bg: #FFFFFF;
          --urban-section-bg: #FFFFFF;

          --urban-heading: #173B60;
          --urban-description: #647B91;
          --urban-tag: #1677D2;

          font-family: Inter, Arial, sans-serif;
          color: var(--urban-heading);
          background: var(--urban-bg);
          overflow: hidden;
        }

        .urban-page * {
          box-sizing: border-box;
        }

        .urban-container {
          width: min(1180px, 91%);
          margin: auto;
        }

        .urban-hero {
          min-height: 620px;
          display: flex;
          align-items: center;
          background-color: #FFFFFF;
          background-image:
            linear-gradient(
              115deg,
              rgba(16, 92, 168, 0.82),
              rgba(22, 119, 210, 0.55),
              rgba(16, 92, 168, 0.35)
            ),
            url(${villaOrthomosaic});
          background-position: center;
          background-size: cover;
          background-repeat: no-repeat;
          position: relative;
        }

        .urban-hero-content {
          max-width: 720px;
          padding: 100px 0;
        }

        .urban-tag {
          color: var(--urban-tag);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .urban-hero .urban-tag {
          color: #FFFFFF;
        }

        .urban-hero h1 {
          font-size: clamp(42px, 6vw, 72px);
          line-height: 1.08;
          margin: 22px 0;
          letter-spacing: -2px;
          color: #FFFFFF;
        }

        .urban-hero h1 span {
          color: #FFFFFF;
          display: inline;
        }

        .urban-hero p {
          color: #F1F7FF;
          font-size: 17px;
          line-height: 1.8;
          max-width: 620px;
        }

        .urban-btn {
          display: inline-block;
          margin-top: 22px;
          padding: 14px 24px;
          background: var(--oqlo-blue);
          color: #FFFFFF;
          text-decoration: none;
          border-radius: 7px;
          font-weight: 800;
          font-size: 13px;
          transition: .25s ease;
        }

        .urban-btn:hover {
          background: var(--oqlo-blue-dark);
          transform: translateY(-3px);
        }

        .urban-section {
          padding: 85px 0;
          background: var(--urban-section-bg);
        }

        .urban-heading {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 45px;
        }

        .urban-heading small {
          color: var(--urban-tag);
          font-weight: 800;
          letter-spacing: 2px;
        }

        .urban-heading h2 {
          color: var(--urban-heading);
          font-size: clamp(30px, 4vw, 43px);
          margin: 14px 0;
        }

        .urban-heading p {
          color: var(--urban-description);
          line-height: 1.8;
          font-size: 15px;
        }

        .urban-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .urban-card {
          padding: 27px;
          border: 1px solid #e1eaf3;
          background: linear-gradient(145deg, #ffffff, #f5f9fe);
          border-radius: 13px;
          transition: .35s ease;
          position: relative;
          overflow: hidden;
        }

        .urban-card::before {
          content: "";
          position: absolute;
          width: 4px;
          height: 0;
          left: 0;
          top: 0;
          background: var(--oqlo-blue);
          transition: height .35s ease;
        }

        .urban-card:hover::before {
          height: 100%;
        }

        .urban-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 16px 35px rgba(24, 58, 80, .10);
          border-color: #a9d3f5;
          background: #ffffff;
        }

        .urban-icon {
          width: 55px;
          height: 55px;
          display: grid;
          place-items: center;
          font-size: 28px;
          border-radius: 12px;
          background: var(--oqlo-blue-soft);
          transition: .35s ease;
        }

        .urban-card:hover .urban-icon {
          transform: rotate(-7deg) scale(1.08);
          background: #d8ebff;
        }

        .urban-card h3 {
          font-size: 18px;
          margin: 18px 0 10px;
          color: var(--urban-heading);
        }

        .urban-card p {
          color: var(--urban-description);
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        .urban-feature {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 55px;
          padding: 75px 0;
          background: var(--urban-bg);
        }

        .urban-feature img {
          width: 100%;
          height: 390px;
          object-fit: cover;
          border-radius: 15px;
          display: block;
          filter: none;
          opacity: 1;
          box-shadow: 0 15px 35px rgba(22, 119, 210, .09);
        }

        .urban-feature h2 {
          font-size: 38px;
          line-height: 1.2;
          margin: 12px 0;
          color: var(--oqlo-blue-dark);
        }

        .urban-feature p {
          color: #526D87;
          font-size: 14px;
          line-height: 1.9;
        }

        .urban-deliverables {
          padding: 90px 0;
          background: #F7FAFE;
        }

        .urban-deliverables-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .urban-deliverable-card {
          background: #FFFFFF;
          border: 1px solid var(--oqlo-blue-border);
          border-radius: 14px;
          overflow: hidden;
          transition: .3s ease;
        }

        .urban-deliverable-card:hover {
          transform: translateY(-6px);
          border-color: var(--oqlo-blue);
          box-shadow: 0 15px 35px rgba(22, 119, 210, .12);
        }

        .urban-deliverable-image {
          width: 100%;
          height: 230px;
          display: block;
          object-fit: cover;
          background: #EAF4FF;
        }

        .urban-deliverable-content {
          padding: 23px;
        }

        .urban-deliverable-number {
          color: var(--oqlo-blue);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .urban-deliverable-content h3 {
          color: #173B60;
          font-size: 19px;
          margin: 12px 0;
        }

        .urban-deliverable-content p {
          color: #647B91;
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        .urban-benefits {
          padding: 90px 0;
          background: #FFFFFF;
        }

        .urban-benefits-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 22px;
        }

        .urban-benefit-card {
          padding: 30px;
          border: 1px solid var(--oqlo-blue-border);
          border-radius: 14px;
          background: #FFFFFF;
          transition: .25s ease;
        }

        .urban-benefit-card:hover {
          border-color: var(--oqlo-blue);
          box-shadow: 0 12px 30px rgba(22, 119, 210, .08);
          transform: translateY(-4px);
        }

        .urban-benefit-icon {
          width: 54px;
          height: 54px;
          display: grid;
          place-items: center;
          border-radius: 12px;
          background: var(--oqlo-blue-soft);
          font-size: 27px;
          margin-bottom: 18px;
        }

        .urban-benefit-card h3 {
          color: #173B60;
          font-size: 19px;
          margin: 0 0 17px;
        }

        .urban-benefit-card ul {
          padding-left: 19px;
          margin: 0;
        }

        .urban-benefit-card li {
          color: #647B91;
          font-size: 13px;
          line-height: 1.8;
          margin-bottom: 10px;
        }

        .urban-benefit-card li::marker {
          color: var(--oqlo-blue);
        }

        @media(max-width: 950px) {
          .urban-grid,
          .urban-deliverables-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .urban-feature {
            gap: 30px;
          }
        }

        @media(max-width: 600px) {
          .urban-hero {
            min-height: 540px;
            background-position: center;
          }

          .urban-hero-content {
            padding: 75px 0;
          }

          .urban-hero h1 {
            letter-spacing: -1px;
          }

          .urban-grid,
          .urban-feature,
          .urban-deliverables-grid,
          .urban-benefits-grid {
            grid-template-columns: 1fr;
          }

          .urban-feature img {
            height: 260px;
          }

          .urban-feature h2 {
            font-size: 30px;
          }

          .urban-deliverable-image {
            height: 220px;
          }

          .urban-section,
          .urban-deliverables,
          .urban-benefits {
            padding: 60px 0;
          }

          .urban-benefit-card {
            padding: 24px;
          }
        }
      `}</style>

      <section className="urban-hero">
        <div className="urban-container">
          <div className="urban-hero-content">
            <div className="urban-tag">
              OQLO · Urban Planning
            </div>

            <h1>
              Mapping Cities.
              <span> Shaping Tomorrow.</span>
            </h1>

            <p>
              Understand urban environments through drone surveys,
              aerial mapping, 3D city models and geospatial data
              visualization. Transform real-world data into detailed
              digital representations for smarter urban planning.
            </p>

            <Link className="urban-btn" to="/contact">
              Explore OQLO Solutions →
            </Link>
          </div>
        </div>
      </section>

      <section className="urban-section">
        <div className="urban-container">
          <div className="urban-heading">
            <small>URBAN PLANNING APPLICATIONS</small>

            <h2>
              See the City from a New Perspective
            </h2>

            <p>
              Transform aerial survey data into useful spatial
              information for urban visualization, infrastructure
              documentation and land understanding.
            </p>
          </div>

          <div className="urban-grid">
            {applications.map((item) => (
              <article className="urban-card" key={item.title}>
                <div className="urban-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="urban-container urban-feature">
        <div>
          <div className="urban-tag">
            SMART CITY VISUALIZATION
          </div>

          <h2>
            Build a Digital View of Urban Environments
          </h2>

          <p>
            OQLO captures real-world spatial data using RGB and
            LiDAR drone survey technologies. The captured
            information can be processed into orthomosaic maps,
            point clouds and 3D models.
          </p>

          <p>
            These digital outputs provide detailed visual
            references for understanding buildings, roads,
            land surfaces and surrounding infrastructure.
          </p>

          <Link className="urban-btn" to="/">
            Discover OQLO →
          </Link>
        </div>

        <img
          // src={urbanMesh}
          src={villaGCP}
          alt="Urban 3D mesh model generated from drone survey data"
          loading="lazy"
        />
      </section>

      <section className="urban-deliverables">
        <div className="urban-container">
          <div className="urban-heading">
            <small>DELIVERABLES · WHAT WE PROVIDE</small>

            <h2>
              Urban Drone Survey and Mapping Outputs
            </h2>

            <p>
              Transform urban survey data into detailed geospatial
              outputs. Explore orthomosaic maps, 3D models, point
              clouds, elevation models, measurements and volumetric
              analysis generated from drone survey data.
            </p>
          </div>

          <div className="urban-deliverables-grid">
            {deliverables.map((item) => (
              <article
                className="urban-deliverable-card"
                key={item.number}
              >
                <img
                  className="urban-deliverable-image"
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />

                <div className="urban-deliverable-content">
                  <div className="urban-deliverable-number">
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

      <section className="urban-benefits">
        <div className="urban-container">
          <div className="urban-heading">
            <small>WHY DRONE TECHNOLOGY</small>

            <h2>
              Benefits of Drone Technology in Urban Planning
            </h2>

            <p>
              Drone surveying and geospatial analysis provide
              valuable information for urban visualization,
              infrastructure documentation, spatial measurements
              and efficient planning.
            </p>
          </div>

          <div className="urban-benefits-grid">
            {benefits.map((item) => (
              <article
                className="urban-benefit-card"
                key={item.title}
              >
                <div className="urban-benefit-icon">
                  {item.icon}
                </div>

                <h3>{item.title}</h3>

                <ul>
                  {item.points.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default UrbanPlanning;

