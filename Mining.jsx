import React from "react";
import { Link } from "react-router-dom";

// Local Mining Images
// import mining1 from "../../assets/images/mining1.png";
// import mining2 from "../../assets/images/mining2.png";
// import miningDSM from "../../assets/images/miningdsm.png";
// import miningContour from "../../assets/images/miningcontourlines.png";
// import miningMesh from "../../assets/images/miningmesh.png";
// import miningOrthomosaic from "../../assets/images/miningorthomosaic.png";
// import miningPointCloud from "../../assets/images/miningpointcloud.png";
// import miningMeasurement from "../../assets/images/miningmeasuringtool.png";
// import miningVolumetric from "../../assets/images/miningvolumetricanalysis.png";
import mining1 from "../../assets/images/mining1.svg";
import mining2 from "../../assets/images/mining2.svg";
import miningDSM from "../../assets/images/miningdsm.svg";
import miningContour from "../../assets/images/miningcontourlines.svg";
import miningMesh from "../../assets/images/miningmesh.svg";
import miningOrthomosaic from "../../assets/images/miningorthomosaic.svg";
import miningPointCloud from "../../assets/images/miningpointcloud.svg";
import miningMeasurement from "../../assets/images/miningmeasuringtool.svg";
import miningVolumetric from "../../assets/images/miningvolumetricanalysis.svg";

const Mining = () => {
  const applications = [
    {
      icon: "⛏️",
      title: "Mine Site Mapping",
      desc: "Capture aerial imagery and create orthomosaic maps for visualizing mining areas, site boundaries and ground conditions."
    },
    {
      icon: "📦",
      title: "Stockpile Volume Measurement",
      desc: "Use 3D survey data and volumetric analysis tools to estimate stockpile quantities and material volumes."
    },
    {
      icon: "⛰️",
      title: "Terrain Modeling",
      desc: "Generate point clouds, digital surface models and elevation data to understand mine terrain and surface variations."
    },
    {
      icon: "🚜",
      title: "Excavation Monitoring",
      desc: "Compare repeated survey datasets to visually assess changes in excavation areas and monitor site progress."
    },
    {
      icon: "🛰️",
      title: "Aerial Inspection",
      desc: "Capture high-resolution aerial information for visual assessment of large and difficult-to-access mining sites."
    },
    {
      icon: "📊",
      title: "Digital Reporting",
      desc: "Organize processed maps, 3D models and measurements into shareable mining survey reports."
    }
  ];

  const deliverables = [
    {
      image: miningOrthomosaic,
      number: "01",
      title: "Mining Site Orthomosaic",
      desc: "High-resolution, georeferenced aerial maps that provide a detailed top-down view of mining areas, site boundaries and surrounding features."
    },
    {
      image: miningPointCloud,
      number: "02",
      title: "3D Point Cloud",
      desc: "Detailed 3D spatial data representing mine surfaces, terrain features, structures and surrounding site conditions."
    },
    {
      image: miningMeasurement,
      number: "03",
      title: "Precision Measurement",
      desc: "Measure distances, areas and spatial dimensions to support mining site planning, inspection and survey analysis."
    },
    {
      image: miningVolumetric,
      number: "04",
      title: "Volumetric Analysis",
      desc: "Estimate the volume of stockpiles, excavated materials and other mining resources using processed 3D survey data."
    },
    {
      image: miningDSM,
      number: "05",
      title: "Digital Surface Model",
      desc: "Visualize surface elevations and terrain variations to support mine planning, slope assessment and site analysis."
    },
    {
      image: miningContour,
      number: "06",
      title: "Contour Mapping",
      desc: "Generate elevation contour lines to understand ground levels, slopes and terrain characteristics across mining areas."
    },
    {
      image: miningMesh,
      number: "07",
      title: "3D Mesh Model",
      desc: "Create realistic 3D surface representations of mining environments for visualization, documentation and spatial understanding."
    },
    {
      image: mining1,
      number: "08",
      title: "Mining Site Overview",
      desc: "Visualize mining environments through aerial survey imagery for site inspection, documentation and project understanding."
    },
    {
      image: mining2,
      number: "09",
      title: "Mining Survey Visualization",
      desc: "Use detailed survey imagery to observe mining site conditions and support digital mapping and analysis workflows."
    }
  ];

  const benefits = [
    {
      icon: "🗺️",
      title: "Detailed Mine Site Visualization",
      points: [
        "Capture high-resolution aerial images to understand mining site conditions.",
        "Generate orthomosaic maps and 3D representations of mining environments.",
        "Maintain visual records of mining areas for project documentation."
      ]
    },
    {
      icon: "📏",
      title: "Accurate Measurements & Volume Analysis",
      points: [
        "Estimate stockpile volumes using suitable 3D survey datasets.",
        "Measure distances, areas and surface dimensions.",
        "Support material quantity estimation and mining site planning."
      ]
    },
    {
      icon: "🛡️",
      title: "Improved Safety & Site Inspection",
      points: [
        "Capture visual information from difficult-to-access mining areas.",
        "Support remote inspection and documentation of site conditions.",
        "Reduce the need for frequent manual visual inspections in certain areas."
      ]
    },
    {
      icon: "⚡",
      title: "Efficient Surveying & Monitoring",
      points: [
        "Collect large-area survey information using drone-based workflows.",
        "Compare repeated survey datasets to observe surface changes.",
        "Organize spatial outputs for project monitoring and reporting."
      ]
    }
  ];

  return (
    <main className="mining-page">

      <style>{`
        .mining-page {
          --oqlo-blue: #1677D2;
          --oqlo-blue-dark: #105CA8;
          --oqlo-blue-soft: #EAF4FF;
          --oqlo-blue-border: #D6E8FA;

          --mining-bg: #FFFFFF;
          --mining-card-bg: #FFFFFF;

          --mining-heading: #173B60;
          --mining-description: #647B91;

          --mining-button-bg: #1677D2;
          --mining-button-hover: #105CA8;

          font-family: Inter, Arial, sans-serif;
          color: var(--mining-heading);
          background: var(--mining-bg);
          overflow: hidden;
        }

        .mining-page * {
          box-sizing: border-box;
        }

        .mining-container {
          width: min(1180px, 91%);
          margin: auto;
        }

        /* HERO SECTION */

        .mining-hero {
          min-height: 620px;
          display: flex;
          align-items: center;
          background-color: #105CA8;
          background-image:
            linear-gradient(
              115deg,
              rgba(16, 55, 95, 0.82),
              rgba(22, 119, 210, 0.55),
              rgba(16, 92, 168, 0.30)
            ),
            url(${mining1});
          background-position: center;
          background-size: cover;
          background-repeat: no-repeat;
          position: relative;
        }

        .mining-hero-content {
          max-width: 720px;
          padding: 100px 0;
        }

        .mining-tag {
          color: var(--oqlo-blue);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .mining-hero .mining-tag {
          color: #FFFFFF;
        }

        .mining-hero h1 {
          font-size: clamp(42px, 6vw, 72px);
          line-height: 1.08;
          margin: 22px 0;
          letter-spacing: -2px;
          color: #FFFFFF;
        }

        .mining-hero h1 span {
          color: #FFFFFF;
          display: inline;
        }

        .mining-hero p {
          color: #F1F7FF;
          font-size: 17px;
          line-height: 1.8;
          max-width: 620px;
        }

        .mining-btn {
          display: inline-block;
          margin-top: 22px;
          padding: 14px 24px;
          background: var(--mining-button-bg);
          color: #FFFFFF;
          text-decoration: none;
          border-radius: 7px;
          font-weight: 800;
          font-size: 13px;
          transition: .25s ease;
        }

        .mining-btn:hover {
          background: var(--mining-button-hover);
          transform: translateY(-3px);
        }

        /* COMMON SECTIONS */

        .mining-section {
          padding: 85px 0;
          background: #FFFFFF;
        }

        .mining-heading {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 45px;
        }

        .mining-heading small {
          color: var(--oqlo-blue);
          font-weight: 800;
          letter-spacing: 2px;
        }

        .mining-heading h2 {
          color: var(--mining-heading);
          font-size: clamp(30px, 4vw, 43px);
          margin: 14px 0;
        }

        .mining-heading p {
          color: var(--mining-description);
          line-height: 1.8;
          font-size: 15px;
        }

        /* APPLICATION CARDS - CORRIDOR MAPPING DESIGN */

        .mining-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .mining-card {
          padding: 27px;
          border: 1px solid #e1eaf3;
          background: linear-gradient(145deg, #ffffff, #f5f9fe);
          border-radius: 13px;
          transition: .35s ease;
          position: relative;
          overflow: hidden;
        }

        .mining-card::before {
          content: "";
          position: absolute;
          width: 4px;
          height: 0;
          left: 0;
          top: 0;
          background: var(--oqlo-blue);
          transition: height .35s ease;
        }

        .mining-card:hover::before {
          height: 100%;
        }

        .mining-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 16px 35px rgba(24, 58, 80, .10);
          border-color: #a9d3f5;
          background: #ffffff;
        }

        .mining-icon {
          width: 55px;
          height: 55px;
          display: grid;
          place-items: center;
          font-size: 28px;
          border-radius: 12px;
          background: var(--oqlo-blue-soft);
          transition: .35s ease;
        }

        .mining-card:hover .mining-icon {
          transform: rotate(-7deg) scale(1.08);
          background: #d8ebff;
        }

        .mining-card h3 {
          font-size: 18px;
          margin: 18px 0 10px;
          color: var(--mining-heading);
        }

        .mining-card p {
          color: var(--mining-description);
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        /* FEATURE SECTION */

        .mining-feature {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 55px;
          padding: 75px 0;
          background: #FFFFFF;
        }

        .mining-feature img {
          width: 100%;
          height: 390px;
          object-fit: cover;
          border-radius: 15px;
          display: block;
          box-shadow: 0 15px 35px rgba(22, 119, 210, .09);
        }

        .mining-feature h2 {
          font-size: 38px;
          line-height: 1.2;
          margin: 12px 0;
          color: var(--oqlo-blue-dark);
        }

        .mining-feature p {
          color: #526D87;
          font-size: 14px;
          line-height: 1.9;
        }

        /* MINING DELIVERABLES */

        .mining-deliverables {
          padding: 90px 0;
          background: #F7FAFE;
        }

        .mining-deliverables-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .mining-deliverable-card {
          background: #FFFFFF;
          border: 1px solid var(--oqlo-blue-border);
          border-radius: 14px;
          overflow: hidden;
          transition: .3s ease;
        }

        .mining-deliverable-card:hover {
          transform: translateY(-6px);
          border-color: var(--oqlo-blue);
          box-shadow: 0 15px 35px rgba(22, 119, 210, .12);
        }

        .mining-deliverable-image {
          width: 100%;
          height: 230px;
          display: block;
          object-fit: cover;
          background: #EAF4FF;
        }

        .mining-deliverable-content {
          padding: 23px;
        }

        .mining-deliverable-number {
          color: var(--oqlo-blue);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .mining-deliverable-content h3 {
          color: #173B60;
          font-size: 19px;
          margin: 12px 0;
        }

        .mining-deliverable-content p {
          color: #647B91;
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        /* MEASUREMENT & ANALYSIS */

        .mining-highlight {
          padding: 90px 0;
          background: #FFFFFF;
        }

        .mining-highlight-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .mining-highlight-item {
          background: #FFFFFF;
          border: 1px solid var(--oqlo-blue-border);
          border-radius: 13px;
          padding: 27px;
          transition: .25s ease;
        }

        .mining-highlight-item:hover {
          border-color: var(--oqlo-blue);
          box-shadow: 0 12px 30px rgba(22, 119, 210, .08);
          transform: translateY(-4px);
        }

        .mining-highlight-item b {
          display: block;
          font-size: 17px;
          color: var(--mining-heading);
          margin-bottom: 10px;
        }

        .mining-highlight-item p {
          font-size: 13px;
          color: var(--mining-description);
          line-height: 1.8;
          margin: 0;
        }

        /* BENEFITS */

        .mining-benefits {
          padding: 90px 0;
          background: #F7FAFE;
        }

        .mining-benefits-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 22px;
        }

        .mining-benefit-card {
          padding: 30px;
          border: 1px solid var(--oqlo-blue-border);
          border-radius: 14px;
          background: #FFFFFF;
          transition: .25s ease;
        }

        .mining-benefit-card:hover {
          border-color: var(--oqlo-blue);
          box-shadow: 0 12px 30px rgba(22, 119, 210, .08);
          transform: translateY(-4px);
        }

        .mining-benefit-icon {
          width: 54px;
          height: 54px;
          display: grid;
          place-items: center;
          border-radius: 12px;
          background: var(--oqlo-blue-soft);
          font-size: 27px;
          margin-bottom: 18px;
        }

        .mining-benefit-card h3 {
          color: #173B60;
          font-size: 19px;
          margin: 0 0 17px;
        }

        .mining-benefit-card ul {
          padding-left: 19px;
          margin: 0;
        }

        .mining-benefit-card li {
          color: #647B91;
          font-size: 13px;
          line-height: 1.8;
          margin-bottom: 10px;
        }

        .mining-benefit-card li::marker {
          color: var(--oqlo-blue);
        }

        /* CTA SECTION */

        .mining-cta {
          margin: 80px auto;
          padding: 65px 25px;
          text-align: center;
          color: #FFFFFF;
          background: linear-gradient(
            120deg,
            #105CA8,
            #1677D2
          );
          border-radius: 18px;
        }

        .mining-cta h2 {
          font-size: clamp(27px, 4vw, 40px);
          margin: 0 0 15px;
          color: #FFFFFF;
        }

        .mining-cta p {
          color: #EAF4FF;
          max-width: 650px;
          margin: auto;
          font-size: 14px;
          line-height: 1.8;
        }

        .mining-cta .mining-btn {
          background: #FFFFFF;
          color: var(--oqlo-blue-dark);
        }

        .mining-cta .mining-btn:hover {
          background: #EAF4FF;
        }

        /* RESPONSIVE DESIGN */

        @media(max-width: 950px) {
          .mining-grid,
          .mining-deliverables-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .mining-feature {
            gap: 30px;
          }

          .mining-highlight-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media(max-width: 600px) {
          .mining-hero {
            min-height: 540px;
            background-position: center;
          }

          .mining-hero-content {
            padding: 75px 0;
          }

          .mining-hero h1 {
            letter-spacing: -1px;
          }

          .mining-grid,
          .mining-feature,
          .mining-deliverables-grid,
          .mining-benefits-grid,
          .mining-highlight-grid {
            grid-template-columns: 1fr;
          }

          .mining-feature img {
            height: 260px;
          }

          .mining-feature h2 {
            font-size: 30px;
          }

          .mining-deliverable-image {
            height: 220px;
          }

          .mining-section,
          .mining-deliverables,
          .mining-benefits,
          .mining-highlight {
            padding: 60px 0;
          }

          .mining-benefit-card {
            padding: 24px;
          }

          .mining-cta {
            margin: 50px auto;
            padding: 45px 20px;
          }
        }
      `}</style>

      {/* HERO SECTION */}

      <section className="mining-hero">
        <div className="mining-container">
          <div className="mining-hero-content">

            <div className="mining-tag">
              OQLO · MINING
            </div>

            <h1>
              Measure More.
              <span> Understand Better.</span>
            </h1>

            <p>
              Bring mining landscapes into a digital environment
              using drone surveys, 3D terrain models, point clouds
              and volume measurement workflows. Transform mining
              data into meaningful geospatial information.
            </p>

            <Link className="mining-btn" to="/contact">
              Explore OQLO Solutions →
            </Link>

          </div>
        </div>
      </section>

      {/* MINING APPLICATIONS */}

      <section className="mining-section">
        <div className="mining-container">

          <div className="mining-heading">
            <small>MINING APPLICATIONS</small>

            <h2>
              Geospatial Intelligence for Mining Sites
            </h2>

            <p>
              Capture and process spatial data to improve site
              visualization, terrain understanding, material
              measurement and mining operations documentation.
            </p>
          </div>

          <div className="mining-grid">
            {applications.map((item) => (
              <article className="mining-card" key={item.title}>
                <div className="mining-icon">
                  {item.icon}
                </div>

                <h3>{item.title}</h3>

                <p>{item.desc}</p>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* MINING FEATURE */}

      <section className="mining-container mining-feature">

        <div>
          <div className="mining-tag">
            3D MINING SURVEYS
          </div>

          <h2>
            Visualize Mining Sites in Three Dimensions
          </h2>

          <p>
            OQLO's drone survey workflow captures spatial
            information using RGB and LiDAR technologies.
            Processed data can be transformed into orthomosaics,
            point clouds, digital surface models and 3D meshes.
          </p>

          <p>
            These outputs can support terrain visualization,
            stockpile volume estimation, excavation monitoring
            and mining site documentation.
          </p>

          <Link className="mining-btn" to="/">
            Discover OQLO →
          </Link>
        </div>

        <img
          src={mining1}
          alt="Mining site drone survey visualization"
          loading="lazy"
        />

      </section>

      {/* MINING SURVEY DELIVERABLES */}

      <section className="mining-deliverables">
        <div className="mining-container">

          <div className="mining-heading">
            <small>DELIVERABLES · WHAT WE PROVIDE</small>

            <h2>
              Drone Survey and Mining Mapping Outputs
            </h2>

            <p>
              Transform mining survey data into detailed
              geospatial outputs. Explore orthomosaic maps,
              point clouds, elevation models, measurements,
              volumetric analysis and realistic 3D representations.
            </p>
          </div>

          <div className="mining-deliverables-grid">
            {deliverables.map((item) => (
              <article
                className="mining-deliverable-card"
                key={item.number}
              >
                <img
                  className="mining-deliverable-image"
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />

                <div className="mining-deliverable-content">

                  <div className="mining-deliverable-number">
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

      {/* MEASUREMENT AND ANALYSIS */}

      <section className="mining-highlight">
        <div className="mining-container">

          <div className="mining-heading">
            <small>MEASUREMENT & ANALYSIS</small>

            <h2>
              Understand Materials and Terrain
            </h2>

            <p>
              Use processed 3D survey data to visualize surfaces,
              evaluate site conditions and support mining
              measurement workflows.
            </p>
          </div>

          <div className="mining-highlight-grid">

            {[
              [
                "Stockpile Analysis",
                "Estimate material volume from suitable 3D survey data and volumetric measurement workflows."
              ],
              [
                "Terrain Visualization",
                "Understand elevation, surface characteristics and terrain variations across mining areas."
              ],
              [
                "Site Documentation",
                "Maintain visual records of surveyed mining areas for project reference and reporting."
              ]
            ].map(([title, desc]) => (
              <div className="mining-highlight-item" key={title}>
                <b>{title}</b>
                <p>{desc}</p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* BENEFITS OF DRONE TECHNOLOGY */}

      <section className="mining-benefits">
        <div className="mining-container">

          <div className="mining-heading">
            <small>WHY DRONE TECHNOLOGY</small>

            <h2>
              Benefits of Drone Technology in Mining
            </h2>

            <p>
              Drone surveying and geospatial analysis provide
              valuable information for mine site visualization,
              material measurements, terrain assessment and
              efficient mining site documentation.
            </p>
          </div>

          <div className="mining-benefits-grid">

            {benefits.map((item) => (
              <article
                className="mining-benefit-card"
                key={item.title}
              >

                <div className="mining-benefit-icon">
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

      {/* FINAL CTA */}

      <section className="mining-container">

        <div className="mining-cta">

          <h2>
            Make Mining Data More Measurable
          </h2>

          <p>
            Explore OQLO's drone survey, 3D mapping,
            volumetric analysis and geospatial measurement
            workflows for mining environments.
          </p>

          <Link className="mining-btn" to="/contact">
            Get a Free Demo →
          </Link>

        </div>

      </section>

    </main>
  );
};

export default Mining;




