
// import React from "react";
// import { Link } from "react-router-dom";

// import agri1 from "../../assets/images/agri1.png";
// import agri2 from "../../assets/images/agri2.png";

// // Agriculture survey deliverable images
// import orthomosaicImage from "../../assets/images/Orthomosaic.png";
// import pointCloudImage from "../../assets/images/pointcloud.png";
// import measurementImage from "../../assets/images/measurementtool.png";
// import volumetricImage from "../../assets/images/volumetricanalysis.png";
// import dsmImage from "../../assets/images/dsm.png";
// import contourImage from "../../assets/images/contourimage.png";

// const Agriculture = () => {
//   const applications = [
//     {
//       icon: "🌱",
//       title: "Crop Monitoring",
//       desc: "Use high-resolution aerial imagery to observe crop conditions, identify visible variations and monitor agricultural land."
//     },
//     {
//       icon: "🗺️",
//       title: "Agricultural Mapping",
//       desc: "Create orthomosaic maps and detailed aerial views for understanding field boundaries and land conditions."
//     },
//     {
//       icon: "📐",
//       title: "Terrain Analysis",
//       desc: "Use elevation data and point clouds to understand field topography, slopes and surface variations."
//     },
//     {
//       icon: "💧",
//       title: "Irrigation Planning",
//       desc: "Visualize agricultural terrain and surface elevations to support irrigation and drainage planning."
//     },
//     {
//       icon: "📦",
//       title: "Volume Measurement",
//       desc: "Use 3D data and measurement tools to estimate the volume of agricultural stockpiles and materials."
//     },
//     {
//       icon: "🖥️",
//       title: "Digital Twin Visualization",
//       desc: "Transform drone survey data into interactive 3D representations of agricultural sites."
//     }
//   ];

//   const deliverables = [
//     {
//       image: orthomosaicImage,
//       number: "01",
//       title: "Orthomosaic Mapping",
//       desc: "High-resolution, georeferenced aerial maps that provide a detailed top-down view of agricultural fields and land boundaries."
//     },
//     {
//       image: pointCloudImage,
//       number: "02",
//       title: "3D Point Cloud",
//       desc: "Detailed 3D spatial data representing the surface, terrain and surrounding features of agricultural land."
//     },
//     {
//       image: measurementImage,
//       number: "03",
//       title: "Precision Measurement",
//       desc: "Measure distances, areas and other spatial dimensions to support field planning and land management."
//     },
//     {
//       image: volumetricImage,
//       number: "04",
//       title: "Volumetric Analysis",
//       desc: "Estimate the volume of soil, stockpiles and other materials using processed 3D survey data."
//     },
//     {
//       image: dsmImage,
//       number: "05",
//       title: "Digital Surface Model",
//       desc: "Visualize surface elevations and terrain variations to support drainage, irrigation and site analysis."
//     },
//     {
//       image: contourImage,
//       number: "06",
//       title: "Contour Mapping",
//       desc: "Generate elevation contour lines to understand ground levels, slopes and terrain characteristics."
//     }
//   ];

//   const benefits = [
//     {
//       icon: "🌱",
//       title: "Real-Time Crop Monitoring",
//       points: [
//         "Captures high-resolution aerial images to monitor crop health and field conditions.",
//         "Provides a detailed 3D view of farmland for better analysis and planning.",
//         "Enables frequent comparisons to track growth patterns and detect anomalies."
//       ]
//     },
//     {
//       icon: "📏",
//       title: "Precise Measurements for Better Yield",
//       points: [
//         "Supports accurate elevation and soil grading for irrigation and water pipeline planning.",
//         "Provides precise distance, area and volume measurements for efficient land-use planning.",
//         "Helps track crop yields, soil conditions and resource distribution to support productivity."
//       ]
//     },
//     {
//       icon: "🛡️",
//       title: "Improved Safety & Risk Prevention",
//       points: [
//         "Helps identify flood-prone zones and areas with unstable soil conditions.",
//         "Reduces the need for manual inspections in dangerous or hard-to-reach areas.",
//         "Supports agricultural safety planning through accurate spatial data and monitoring."
//       ]
//     },
//     {
//       icon: "⚡",
//       title: "Optimized Cost & Time Efficiency",
//       points: [
//         "Accelerates field data collection compared with traditional surveying methods.",
//         "Supports reduced resource wastage through precise crop and soil analysis.",
//         "Helps identify potential issues early, enabling timely interventions."
//       ]
//     }
//   ];

//   return (
//     <main className="agri-page">

//       <style>{`

//         /* =====================================
//            OQLO AGRICULTURE COLOR SYSTEM
//         ===================================== */

//         .agri-page {
//           --oqlo-blue: #1677D2;
//           --oqlo-blue-dark: #105CA8;
//           --oqlo-blue-soft: #EAF4FF;
//           --oqlo-blue-border: #D6E8FA;

//           --agri-bg: #FFFFFF;
//           --agri-card-bg: #FFFFFF;
//           --agri-section-bg: #FFFFFF;

//           --agri-hero-heading: #FFFFFF;
//           --agri-hero-highlight: #FFFFFF;
//           --agri-hero-description: #F1F7FF;

//           --agri-section-heading: #173B60;
//           --agri-section-description: #647B91;

//           --agri-card-heading: #173B60;
//           --agri-card-description: #647B91;

//           --agri-feature-heading: #105CA8;
//           --agri-feature-description: #526D87;

//           --agri-output-text: #173B60;
//           --agri-workflow-heading: #173B60;
//           --agri-workflow-description: #647B91;

//           --agri-tag-color: #1677D2;

//           --agri-button-bg: #1677D2;
//           --agri-button-text: #FFFFFF;
//           --agri-button-hover: #105CA8;

//           font-family: Inter, Arial, sans-serif;
//           color: var(--agri-section-heading);
//           background: var(--agri-bg);
//           overflow: hidden;
//         }

//         .agri-page * {
//           box-sizing: border-box;
//         }

//         .agri-container {
//           width: min(1180px, 91%);
//           margin: auto;
//         }

//         /* =====================================
//            HERO SECTION
//         ===================================== */

//         .agri-hero {
//           min-height: 620px;
//           display: flex;
//           align-items: center;
//           background-color: #FFFFFF;

//           background-image:
//             linear-gradient(
//               115deg,
//               rgba(16, 92, 168, 0.72),
//               rgba(22, 119, 210, 0.52),
//               rgba(16, 92, 168, 0.35)
//             ),
//             url(${agri1});

//           background-position: center;
//           background-size: cover;
//           background-repeat: no-repeat;
//           position: relative;
//         }

//         .agri-hero-content {
//           max-width: 690px;
//           padding: 100px 0;
//         }

//         .agri-tag {
//           color: var(--agri-tag-color);
//           font-size: 12px;
//           font-weight: 800;
//           letter-spacing: 2px;
//           text-transform: uppercase;
//         }

//         .agri-hero .agri-tag {
//           color: #FFFFFF;
//         }

//         .agri-hero h1 {
//           font-size: clamp(42px, 6vw, 72px);
//           line-height: 1.08;
//           margin: 22px 0;
//           letter-spacing: -2px;
//           color: var(--agri-hero-heading);
//         }

//         .agri-hero h1 span {
//           color: var(--agri-hero-highlight);
//           display: inline;
//         }

//         .agri-hero p {
//           color: var(--agri-hero-description);
//           font-size: 17px;
//           line-height: 1.8;
//           max-width: 620px;
//         }

//         .agri-btn {
//           display: inline-block;
//           margin-top: 22px;
//           padding: 14px 24px;
//           background: var(--agri-button-bg);
//           color: var(--agri-button-text);
//           text-decoration: none;
//           border-radius: 7px;
//           font-weight: 800;
//           font-size: 13px;
//           transition: .25s ease;
//         }

//         .agri-btn:hover {
//           background: var(--agri-button-hover);
//           transform: translateY(-3px);
//         }

//         /* =====================================
//            COMMON SECTIONS
//         ===================================== */

//         .agri-section {
//           padding: 85px 0;
//           background: var(--agri-section-bg);
//         }

//         .agri-heading {
//           text-align: center;
//           max-width: 720px;
//           margin: 0 auto 45px;
//         }

//         .agri-heading small {
//           color: var(--agri-tag-color);
//           font-weight: 800;
//           letter-spacing: 2px;
//         }

//         .agri-heading h2 {
//           color: var(--agri-section-heading);
//           font-size: clamp(30px, 4vw, 43px);
//           margin: 14px 0;
//         }

//         .agri-heading p {
//           color: var(--agri-section-description);
//           line-height: 1.8;
//           font-size: 15px;
//         }

//         /* =====================================
//            APPLICATION CARDS
//         ===================================== */

//         .agri-grid {
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//           gap: 20px;
//         }

//         .agri-card {
//           padding: 27px;
//           background: var(--agri-card-bg);
//           border: 1px solid var(--oqlo-blue-border);
//           border-radius: 13px;
//           transition: .25s ease;
//         }

//         .agri-card:hover {
//           transform: translateY(-5px);
//           box-shadow: 0 12px 30px rgba(22, 119, 210, .09);
//           border-color: var(--oqlo-blue);
//         }

//         .agri-icon {
//           font-size: 30px;
//         }

//         .agri-card h3 {
//           font-size: 18px;
//           margin: 18px 0 10px;
//           color: var(--agri-card-heading);
//         }

//         .agri-card p {
//           color: var(--agri-card-description);
//           font-size: 13px;
//           line-height: 1.8;
//           margin: 0;
//         }

//         /* =====================================
//            FEATURE SECTION
//         ===================================== */

//         .agri-feature {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           align-items: center;
//           gap: 55px;
//           padding: 75px 0;
//           background: var(--agri-bg);
//         }

//         .agri-feature img {
//           width: 100%;
//           height: 390px;
//           object-fit: cover;
//           border-radius: 15px;
//           display: block;
//           filter: none;
//           opacity: 1;
//           box-shadow: 0 15px 35px rgba(22, 119, 210, .09);
//         }

//         .agri-feature h2 {
//           font-size: 38px;
//           line-height: 1.2;
//           margin: 12px 0;
//           color: var(--agri-feature-heading);
//         }

//         .agri-feature p {
//           color: var(--agri-feature-description);
//           font-size: 14px;
//           line-height: 1.9;
//         }

//         /* =====================================
//            AGRICULTURE DELIVERABLES
//         ===================================== */

//         .agri-deliverables {
//           padding: 90px 0;
//           background: #F7FAFE;
//         }

//         .agri-deliverables-grid {
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//           gap: 24px;
//         }

//         .agri-deliverable-card {
//           background: #FFFFFF;
//           border: 1px solid var(--oqlo-blue-border);
//           border-radius: 14px;
//           overflow: hidden;
//           transition: .3s ease;
//         }

//         .agri-deliverable-card:hover {
//           transform: translateY(-6px);
//           border-color: var(--oqlo-blue);
//           box-shadow: 0 15px 35px rgba(22, 119, 210, .12);
//         }

//         .agri-deliverable-image {
//           width: 100%;
//           height: 230px;
//           display: block;
//           object-fit: cover;
//           background: #EAF4FF;
//         }

//         .agri-deliverable-content {
//           padding: 23px;
//         }

//         .agri-deliverable-number {
//           color: var(--oqlo-blue);
//           font-size: 12px;
//           font-weight: 800;
//           letter-spacing: 1.5px;
//         }

//         .agri-deliverable-content h3 {
//           color: #173B60;
//           font-size: 19px;
//           margin: 12px 0;
//         }

//         .agri-deliverable-content p {
//           color: #647B91;
//           font-size: 13px;
//           line-height: 1.8;
//           margin: 0;
//         }

//         /* =====================================
//            BENEFITS OF DRONE TECHNOLOGY
//         ===================================== */

//         .agri-benefits {
//           padding: 90px 0;
//           background: #FFFFFF;
//         }

//         .agri-benefits-grid {
//           display: grid;
//           grid-template-columns: repeat(2, 1fr);
//           gap: 22px;
//         }

//         .agri-benefit-card {
//           padding: 30px;
//           border: 1px solid var(--oqlo-blue-border);
//           border-radius: 14px;
//           background: #FFFFFF;
//           transition: .25s ease;
//         }

//         .agri-benefit-card:hover {
//           border-color: var(--oqlo-blue);
//           box-shadow: 0 12px 30px rgba(22, 119, 210, .08);
//           transform: translateY(-4px);
//         }

//         .agri-benefit-icon {
//           width: 54px;
//           height: 54px;
//           display: grid;
//           place-items: center;
//           border-radius: 12px;
//           background: var(--oqlo-blue-soft);
//           font-size: 27px;
//           margin-bottom: 18px;
//         }

//         .agri-benefit-card h3 {
//           color: #173B60;
//           font-size: 19px;
//           margin: 0 0 17px;
//         }

//         .agri-benefit-card ul {
//           padding-left: 19px;
//           margin: 0;
//         }

//         .agri-benefit-card li {
//           color: #647B91;
//           font-size: 13px;
//           line-height: 1.8;
//           margin-bottom: 10px;
//         }

//         .agri-benefit-card li::marker {
//           color: var(--oqlo-blue);
//         }

//         /* =====================================
//            TABLET
//         ===================================== */

//         @media(max-width: 950px) {
//           .agri-grid,
//           .agri-deliverables-grid {
//             grid-template-columns: repeat(2, 1fr);
//           }

//           .agri-feature {
//             gap: 30px;
//           }
//         }

//         /* =====================================
//            MOBILE
//         ===================================== */

//         @media(max-width: 600px) {
//           .agri-hero {
//             min-height: 540px;
//             background-position: center;
//           }

//           .agri-hero-content {
//             padding: 75px 0;
//           }

//           .agri-hero h1 {
//             letter-spacing: -1px;
//           }

//           .agri-grid,
//           .agri-feature,
//           .agri-deliverables-grid,
//           .agri-benefits-grid {
//             grid-template-columns: 1fr;
//           }

//           .agri-feature img {
//             height: 260px;
//           }

//           .agri-feature h2 {
//             font-size: 30px;
//           }

//           .agri-deliverable-image {
//             height: 220px;
//           }

//           .agri-section,
//           .agri-deliverables,
//           .agri-benefits {
//             padding: 60px 0;
//           }

//           .agri-benefit-card {
//             padding: 24px;
//           }
//         }

//       `}</style>

//       {/* HERO SECTION */}

//       <section className="agri-hero">
//         <div className="agri-container">
//           <div className="agri-hero-content">

//             <div className="agri-tag">
//               OQLO · Agriculture
//             </div>

//             <h1>
//               Smarter Agriculture Through
//               <span> Drone Intelligence.</span>
//             </h1>

//             <p>
//               We provide drone-based crop monitoring, accurate field
//               analysis and efficient farm management using advanced
//               aerial surveying and geospatial technologies. Our
//               solutions help identify field conditions early and
//               support better agricultural planning.
//             </p>

//             <Link className="agri-btn" to="/contact">
//               Explore OQLO Solutions →
//             </Link>

//           </div>
//         </div>
//       </section>

//       {/* APPLICATIONS SECTION */}

//       <section className="agri-section">
//         <div className="agri-container">

//           <div className="agri-heading">
//             <small>AGRICULTURE APPLICATIONS</small>

//             <h2>
//               Understand Your Land in Greater Detail
//             </h2>

//             <p>
//               Drone-based data capture and geospatial processing
//               help visualize agricultural sites and support
//               informed land management decisions.
//             </p>
//           </div>

//           <div className="agri-grid">
//             {applications.map((item) => (
//               <article className="agri-card" key={item.title}>
//                 <div className="agri-icon">{item.icon}</div>
//                 <h3>{item.title}</h3>
//                 <p>{item.desc}</p>
//               </article>
//             ))}
//           </div>

//         </div>
//       </section>

//       {/* DIGITAL AGRICULTURE FEATURE */}

//       <section className="agri-container agri-feature">

//         <div>
//           <div className="agri-tag">
//             DIGITAL AGRICULTURE
//           </div>

//           <h2>
//             From Aerial Data to Agricultural Intelligence
//           </h2>

//           <p>
//             OQLO uses RGB and LiDAR drone survey technologies
//             to capture spatial information. The collected data
//             can be processed into orthomosaics, point clouds
//             and 3D models for detailed visualization and analysis.
//           </p>

//           <p>
//             These outputs provide a clearer understanding of
//             agricultural land, terrain and site conditions.
//           </p>

//           <Link className="agri-btn" to="/">
//             Discover OQLO →
//           </Link>
//         </div>

//         <img
//           src={agri2}
//           alt="Agricultural land and drone survey visualization"
//         />

//       </section>

//       {/* SURVEY DELIVERABLES */}

//       <section className="agri-deliverables">
//         <div className="agri-container">

//           <div className="agri-heading">
//             <small>DELIVERABLES · WHAT WE PROVIDE</small>

//             <h2>
//               Drone Survey and Mapping Outputs
//             </h2>

//             <p>
//               Transform agricultural survey data into detailed
//               geospatial outputs. Explore orthomosaic maps,
//               point clouds, elevation models, measurements and
//               realistic 3D representations generated from drone data.
//             </p>
//           </div>

//           <div className="agri-deliverables-grid">
//             {deliverables.map((item) => (
//               <article
//                 className="agri-deliverable-card"
//                 key={item.number}
//               >
//                 <img
//                   className="agri-deliverable-image"
//                   src={item.image}
//                   alt={item.title}
//                   loading="lazy"
//                 />

//                 <div className="agri-deliverable-content">
//                   <div className="agri-deliverable-number">
//                     DELIVERABLE {item.number}
//                   </div>

//                   <h3>{item.title}</h3>

//                   <p>{item.desc}</p>
//                 </div>
//               </article>
//             ))}
//           </div>

//         </div>
//       </section>

//       {/* BENEFITS OF DRONE TECHNOLOGY */}

//       <section className="agri-benefits">
//         <div className="agri-container">

//           <div className="agri-heading">
//             <small>WHY DRONE TECHNOLOGY</small>

//             <h2>
//               Benefits of Drone Technology in Agriculture
//             </h2>

//             <p>
//               Drone surveying and geospatial analysis provide
//               valuable information for crop observation, field
//               measurements, risk identification and efficient
//               agricultural planning.
//             </p>
//           </div>

//           <div className="agri-benefits-grid">
//             {benefits.map((item) => (
//               <article
//                 className="agri-benefit-card"
//                 key={item.title}
//               >
//                 <div className="agri-benefit-icon">
//                   {item.icon}
//                 </div>

//                 <h3>{item.title}</h3>

//                 <ul>
//                   {item.points.map((point, index) => (
//                     <li key={index}>{point}</li>
//                   ))}
//                 </ul>
//               </article>
//             ))}
//           </div>

//         </div>
//       </section>

//     </main>
//   );
// };

// export default Agriculture;





import React from "react";
import { Link } from "react-router-dom";

import agri1 from "../../assets/images/agri1.svg";
import agri2 from "../../assets/images/agri2.svg";

// Agriculture survey deliverable images
import orthomosaicImage from "../../assets/images/Orthomosaic.svg";
import pointCloudImage from "../../assets/images/pointcloud.png";
import measurementImage from "../../assets/images/measurementtool.svg";
import volumetricImage from "../../assets/images/volumetricanalysis.svg";
import dsmImage from "../../assets/images/dsm.svg";
import contourImage from "../../assets/images/contourimage.svg";

const Agriculture = () => {
  const applications = [
    {
      icon: "🌱",
      title: "Crop Monitoring",
      desc: "Use high-resolution aerial imagery to observe crop conditions, identify visible variations and monitor agricultural land."
    },
    {
      icon: "🗺️",
      title: "Agricultural Mapping",
      desc: "Create orthomosaic maps and detailed aerial views for understanding field boundaries and land conditions."
    },
    {
      icon: "📐",
      title: "Terrain Analysis",
      desc: "Use elevation data and point clouds to understand field topography, slopes and surface variations."
    },
    {
      icon: "💧",
      title: "Irrigation Planning",
      desc: "Visualize agricultural terrain and surface elevations to support irrigation and drainage planning."
    },
    {
      icon: "📦",
      title: "Volume Measurement",
      desc: "Use 3D data and measurement tools to estimate the volume of agricultural stockpiles and materials."
    },
    {
      icon: "🖥️",
      title: "Digital Twin Visualization",
      desc: "Transform drone survey data into interactive 3D representations of agricultural sites."
    }
  ];

  const deliverables = [
    {
      image: orthomosaicImage,
      number: "01",
      title: "Orthomosaic Mapping",
      desc: "High-resolution, georeferenced aerial maps that provide a detailed top-down view of agricultural fields and land boundaries."
    },
    {
      image: pointCloudImage,
      number: "02",
      title: "3D Point Cloud",
      desc: "Detailed 3D spatial data representing the surface, terrain and surrounding features of agricultural land."
    },
    {
      image: measurementImage,
      number: "03",
      title: "Precision Measurement",
      desc: "Measure distances, areas and other spatial dimensions to support field planning and land management."
    },
    {
      image: volumetricImage,
      number: "04",
      title: "Volumetric Analysis",
      desc: "Estimate the volume of soil, stockpiles and other materials using processed 3D survey data."
    },
    {
      image: dsmImage,
      number: "05",
      title: "Digital Surface Model",
      desc: "Visualize surface elevations and terrain variations to support drainage, irrigation and site analysis."
    },
    {
      image: contourImage,
      number: "06",
      title: "Contour Mapping",
      desc: "Generate elevation contour lines to understand ground levels, slopes and terrain characteristics."
    }
  ];

  const benefits = [
    {
      icon: "🌱",
      title: "Real-Time Crop Monitoring",
      points: [
        "Captures high-resolution aerial images to monitor crop health and field conditions.",
        "Provides a detailed 3D view of farmland for better analysis and planning.",
        "Enables frequent comparisons to track growth patterns and detect anomalies."
      ]
    },
    {
      icon: "📏",
      title: "Precise Measurements for Better Yield",
      points: [
        "Supports accurate elevation and soil grading for irrigation and water pipeline planning.",
        "Provides precise distance, area and volume measurements for efficient land-use planning.",
        "Helps track crop yields, soil conditions and resource distribution to support productivity."
      ]
    },
    {
      icon: "🛡️",
      title: "Improved Safety & Risk Prevention",
      points: [
        "Helps identify flood-prone zones and areas with unstable soil conditions.",
        "Reduces the need for manual inspections in dangerous or hard-to-reach areas.",
        "Supports agricultural safety planning through accurate spatial data and monitoring."
      ]
    },
    {
      icon: "⚡",
      title: "Optimized Cost & Time Efficiency",
      points: [
        "Accelerates field data collection compared with traditional surveying methods.",
        "Supports reduced resource wastage through precise crop and soil analysis.",
        "Helps identify potential issues early, enabling timely interventions."
      ]
    }
  ];

  return (
    <main className="agri-page">

      <style>{`

        /* =====================================
           OQLO AGRICULTURE COLOR SYSTEM
        ===================================== */

        .agri-page {
          --oqlo-blue: #1677D2;
          --oqlo-blue-dark: #105CA8;
          --oqlo-blue-soft: #EAF4FF;
          --oqlo-blue-border: #D6E8FA;

          --agri-bg: #FFFFFF;
          --agri-card-bg: #FFFFFF;
          --agri-section-bg: #FFFFFF;

          --agri-hero-heading: #FFFFFF;
          --agri-hero-highlight: #FFFFFF;
          --agri-hero-description: #F1F7FF;

          --agri-section-heading: #173B60;
          --agri-section-description: #647B91;

          --agri-card-heading: #173B60;
          --agri-card-description: #647B91;

          --agri-feature-heading: #105CA8;
          --agri-feature-description: #526D87;

          --agri-output-text: #173B60;
          --agri-workflow-heading: #173B60;
          --agri-workflow-description: #647B91;

          --agri-tag-color: #1677D2;

          --agri-button-bg: #1677D2;
          --agri-button-text: #FFFFFF;
          --agri-button-hover: #105CA8;

          font-family: Inter, Arial, sans-serif;
          color: var(--agri-section-heading);
          background: var(--agri-bg);
          overflow: hidden;
        }

        .agri-page * {
          box-sizing: border-box;
        }

        .agri-container {
          width: min(1180px, 91%);
          margin: auto;
        }

        /* =====================================
           HERO SECTION
        ===================================== */

        .agri-hero {
          min-height: 620px;
          display: flex;
          align-items: center;
          background-color: #FFFFFF;

          background-image:
            linear-gradient(
              115deg,
              rgba(16, 92, 168, 0.72),
              rgba(22, 119, 210, 0.52),
              rgba(16, 92, 168, 0.35)
            ),
            url(${agri1});

          background-position: center;
          background-size: cover;
          background-repeat: no-repeat;
          position: relative;
        }

        .agri-hero-content {
          max-width: 690px;
          padding: 100px 0;
        }

        .agri-tag {
          color: var(--agri-tag-color);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .agri-hero .agri-tag {
          color: #FFFFFF;
        }

        .agri-hero h1 {
          font-size: clamp(42px, 6vw, 72px);
          line-height: 1.08;
          margin: 22px 0;
          letter-spacing: -2px;
          color: var(--agri-hero-heading);
        }

        .agri-hero h1 span {
          color: var(--agri-hero-highlight);
          display: inline;
        }

        .agri-hero p {
          color: var(--agri-hero-description);
          font-size: 17px;
          line-height: 1.8;
          max-width: 620px;
        }

        .agri-btn {
          display: inline-block;
          margin-top: 22px;
          padding: 14px 24px;
          background: var(--agri-button-bg);
          color: var(--agri-button-text);
          text-decoration: none;
          border-radius: 7px;
          font-weight: 800;
          font-size: 13px;
          transition: .25s ease;
        }

        .agri-btn:hover {
          background: var(--agri-button-hover);
          transform: translateY(-3px);
        }

        .agri-section {
          padding: 85px 0;
          background: var(--agri-section-bg);
        }

        .agri-heading {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 45px;
        }

        .agri-heading small {
          color: var(--agri-tag-color);
          font-weight: 800;
          letter-spacing: 2px;
        }

        .agri-heading h2 {
          color: var(--agri-section-heading);
          font-size: clamp(30px, 4vw, 43px);
          margin: 14px 0;
        }

        .agri-heading p {
          color: var(--agri-section-description);
          line-height: 1.8;
          font-size: 15px;
        }

        /* =====================================
           APPLICATION CARDS
           CORRIDOR MAPPING CSS APPLIED HERE
        ===================================== */

        .agri-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .agri-card {
          padding: 27px;
          border: 1px solid #e1eaf3;
          background: linear-gradient(145deg, #ffffff, #f5f9fe);
          border-radius: 13px;
          transition: .35s ease;
          position: relative;
          overflow: hidden;
        }

        .agri-card::before {
          content: "";
          position: absolute;
          width: 4px;
          height: 0;
          left: 0;
          top: 0;
          background: var(--oqlo-blue);
          transition: height .35s ease;
        }

        .agri-card:hover::before {
          height: 100%;
        }

        .agri-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 16px 35px rgba(24, 58, 80, .10);
          border-color: #a9d3f5;
          background: #ffffff;
        }

        .agri-icon {
          width: 55px;
          height: 55px;
          display: grid;
          place-items: center;
          font-size: 28px;
          border-radius: 12px;
          background: var(--oqlo-blue-soft);
          transition: .35s ease;
        }

        .agri-card:hover .agri-icon {
          transform: rotate(-7deg) scale(1.08);
          background: #d8ebff;
        }

        .agri-card h3 {
          font-size: 18px;
          margin: 18px 0 10px;
          color: var(--agri-card-heading);
        }

        .agri-card p {
          color: var(--agri-card-description);
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        /* =====================================
           FEATURE SECTION
        ===================================== */

        .agri-feature {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 55px;
          padding: 75px 0;
          background: var(--agri-bg);
        }

        .agri-feature img {
          width: 100%;
          height: 390px;
          object-fit: cover;
          border-radius: 15px;
          display: block;
          filter: none;
          opacity: 1;
          box-shadow: 0 15px 35px rgba(22, 119, 210, .09);
        }

        .agri-feature h2 {
          font-size: 38px;
          line-height: 1.2;
          margin: 12px 0;
          color: var(--agri-feature-heading);
        }

        .agri-feature p {
          color: var(--agri-feature-description);
          font-size: 14px;
          line-height: 1.9;
        }

        /* =====================================
           AGRICULTURE DELIVERABLES
        ===================================== */

        .agri-deliverables {
          padding: 90px 0;
          background: #F7FAFE;
        }

        .agri-deliverables-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .agri-deliverable-card {
          background: #FFFFFF;
          border: 1px solid var(--oqlo-blue-border);
          border-radius: 14px;
          overflow: hidden;
          transition: .3s ease;
        }

        .agri-deliverable-card:hover {
          transform: translateY(-6px);
          border-color: var(--oqlo-blue);
          box-shadow: 0 15px 35px rgba(22, 119, 210, .12);
        }

        .agri-deliverable-image {
          width: 100%;
          height: 230px;
          display: block;
          object-fit: cover;
          background: #EAF4FF;
        }

        .agri-deliverable-content {
          padding: 23px;
        }

        .agri-deliverable-number {
          color: var(--oqlo-blue);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .agri-deliverable-content h3 {
          color: #173B60;
          font-size: 19px;
          margin: 12px 0;
        }

        .agri-deliverable-content p {
          color: #647B91;
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        /* =====================================
           BENEFITS OF DRONE TECHNOLOGY
        ===================================== */

        .agri-benefits {
          padding: 90px 0;
          background: #FFFFFF;
        }

        .agri-benefits-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 22px;
        }

        .agri-benefit-card {
          padding: 30px;
          border: 1px solid var(--oqlo-blue-border);
          border-radius: 14px;
          background: #FFFFFF;
          transition: .25s ease;
        }

        .agri-benefit-card:hover {
          border-color: var(--oqlo-blue);
          box-shadow: 0 12px 30px rgba(22, 119, 210, .08);
          transform: translateY(-4px);
        }

        .agri-benefit-icon {
          width: 54px;
          height: 54px;
          display: grid;
          place-items: center;
          border-radius: 12px;
          background: var(--oqlo-blue-soft);
          font-size: 27px;
          margin-bottom: 18px;
        }

        .agri-benefit-card h3 {
          color: #173B60;
          font-size: 19px;
          margin: 0 0 17px;
        }

        .agri-benefit-card ul {
          padding-left: 19px;
          margin: 0;
        }

        .agri-benefit-card li {
          color: #647B91;
          font-size: 13px;
          line-height: 1.8;
          margin-bottom: 10px;
        }

        .agri-benefit-card li::marker {
          color: var(--oqlo-blue);
        }

        /* =====================================
           TABLET
        ===================================== */

        @media(max-width: 950px) {
          .agri-grid,
          .agri-deliverables-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .agri-feature {
            gap: 30px;
          }
        }

        /* =====================================
           MOBILE
        ===================================== */

        @media(max-width: 600px) {
          .agri-hero {
            min-height: 540px;
            background-position: center;
          }

          .agri-hero-content {
            padding: 75px 0;
          }

          .agri-hero h1 {
            letter-spacing: -1px;
          }

          .agri-grid,
          .agri-feature,
          .agri-deliverables-grid,
          .agri-benefits-grid {
            grid-template-columns: 1fr;
          }

          .agri-feature img {
            height: 260px;
          }

          .agri-feature h2 {
            font-size: 30px;
          }

          .agri-deliverable-image {
            height: 220px;
          }

          .agri-section,
          .agri-deliverables,
          .agri-benefits {
            padding: 60px 0;
          }

          .agri-benefit-card {
            padding: 24px;
          }
        }

      `}</style>

      {/* HERO SECTION */}

      <section className="agri-hero">
        <div className="agri-container">
          <div className="agri-hero-content">

            <div className="agri-tag">
              OQLO · Agriculture
            </div>

            <h1>
              Smarter Agriculture Through
              <span> Drone Intelligence.</span>
            </h1>

            <p>
              We provide drone-based crop monitoring, accurate field
              analysis and efficient farm management using advanced
              aerial surveying and geospatial technologies. Our
              solutions help identify field conditions early and
              support better agricultural planning.
            </p>

            <Link className="agri-btn" to="/contact">
              Explore OQLO Solutions →
            </Link>

          </div>
        </div>
      </section>

      {/* APPLICATIONS SECTION */}

      <section className="agri-section">
        <div className="agri-container">

          <div className="agri-heading">
            <small>AGRICULTURE APPLICATIONS</small>

            <h2>
              Understand Your Land in Greater Detail
            </h2>

            <p>
              Drone-based data capture and geospatial processing
              help visualize agricultural sites and support
              informed land management decisions.
            </p>
          </div>

          <div className="agri-grid">
            {applications.map((item) => (
              <article className="agri-card" key={item.title}>
                <div className="agri-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* DIGITAL AGRICULTURE FEATURE */}

      <section className="agri-container agri-feature">

        <div>
          <div className="agri-tag">
            DIGITAL AGRICULTURE
          </div>

          <h2>
            From Aerial Data to Agricultural Intelligence
          </h2>

          <p>
            OQLO uses RGB and LiDAR drone survey technologies
            to capture spatial information. The collected data
            can be processed into orthomosaics, point clouds
            and 3D models for detailed visualization and analysis.
          </p>

          <p>
            These outputs provide a clearer understanding of
            agricultural land, terrain and site conditions.
          </p>

          <Link className="agri-btn" to="/">
            Discover OQLO →
          </Link>
        </div>

        <img
          src={agri2}
          alt="Agricultural land and drone survey visualization"
        />

      </section>

      {/* SURVEY DELIVERABLES */}

      <section className="agri-deliverables">
        <div className="agri-container">

          <div className="agri-heading">
            <small>DELIVERABLES · WHAT WE PROVIDE</small>

            <h2>
              Drone Survey and Mapping Outputs
            </h2>

            <p>
              Transform agricultural survey data into detailed
              geospatial outputs. Explore orthomosaic maps,
              point clouds, elevation models, measurements and
              realistic 3D representations generated from drone data.
            </p>
          </div>

          <div className="agri-deliverables-grid">
            {deliverables.map((item) => (
              <article
                className="agri-deliverable-card"
                key={item.number}
              >
                <img
                  className="agri-deliverable-image"
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />

                <div className="agri-deliverable-content">
                  <div className="agri-deliverable-number">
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

      {/* BENEFITS OF DRONE TECHNOLOGY */}

      <section className="agri-benefits">
        <div className="agri-container">

          <div className="agri-heading">
            <small>WHY DRONE TECHNOLOGY</small>
            <h2>
              Benefits of Drone Technology in Agriculture
            </h2>
            <p>
              Drone surveying and geospatial analysis provide
              valuable information for crop observation, field
              measurements, risk identification and efficient
              agricultural planning.
            </p>
          </div>

          <div className="agri-benefits-grid">
            {benefits.map((item) => (
              <article
                className="agri-benefit-card"
                key={item.title}
              >
                <div className="agri-benefit-icon">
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

export default Agriculture;














// import React from "react";
// import { Link } from "react-router-dom";

// import agri1 from "../../assets/images/agri1.png";
// import agri2 from "../../assets/images/agri2.png";

// // Agriculture survey deliverable images
// import orthomosaicImage from "../../assets/images/Orthomosaic.png";
// import pointCloudImage from "../../assets/images/pointcloud.png";
// import measurementImage from "../../assets/images/measurementtool.png";
// import volumetricImage from "../../assets/images/volumetricanalysis.png";
// import dsmImage from "../../assets/images/dsm.png";
// import contourImage from "../../assets/images/contourimage.png";
// // import meshViewImage from "../../assets/images/meshview.png";

// const Agriculture = () => {
//   const applications = [
//     {
//       icon: "🌱",
//       title: "Crop Monitoring",
//       desc: "Use high-resolution aerial imagery to observe crop conditions, identify visible variations and monitor agricultural land."
//     },
//     {
//       icon: "🗺️",
//       title: "Agricultural Mapping",
//       desc: "Create orthomosaic maps and detailed aerial views for understanding field boundaries and land conditions."
//     },
//     {
//       icon: "📐",
//       title: "Terrain Analysis",
//       desc: "Use elevation data and point clouds to understand field topography, slopes and surface variations."
//     },
//     {
//       icon: "💧",
//       title: "Irrigation Planning",
//       desc: "Visualize agricultural terrain and surface elevations to support irrigation and drainage planning."
//     },
//     {
//       icon: "📦",
//       title: "Volume Measurement",
//       desc: "Use 3D data and measurement tools to estimate the volume of agricultural stockpiles and materials."
//     },
//     {
//       icon: "🖥️",
//       title: "Digital Twin Visualization",
//       desc: "Transform drone survey data into interactive 3D representations of agricultural sites."
//     }
//   ];

//   const outputs = [
//     "High-resolution Orthomosaic Maps",
//     "3D Terrain Models",
//     "Digital Elevation Models",
//     "Point Clouds",
//     "Contour Maps",
//     "Volume Measurement Reports"
//   ];

//   const workflow = [
//     {
//       number: "01",
//       title: "Data Capture",
//       desc: "Capture aerial images and spatial data using drone survey technologies."
//     },
//     {
//       number: "02",
//       title: "Data Processing",
//       desc: "Process survey images and geospatial information into accurate mapping outputs."
//     },
//     {
//       number: "03",
//       title: "3D Reconstruction",
//       desc: "Generate terrain models, point clouds and three-dimensional site representations."
//     },
//     {
//       number: "04",
//       title: "Visualization",
//       desc: "Present processed outputs for site understanding, measurement and planning."
//     }
//   ];

//   // Survey deliverables with your local images
//   const deliverables = [
//     {
//       image: orthomosaicImage,
//       number: "01",
//       title: "Orthomosaic Mapping",
//       desc: "High-resolution, georeferenced aerial maps that provide a detailed top-down view of agricultural fields and land boundaries."
//     },
//     {
//       image: pointCloudImage,
//       number: "02",
//       title: "3D Point Cloud",
//       desc: "Detailed 3D spatial data representing the surface, terrain and surrounding features of agricultural land."
//     },
//     {
//       image: measurementImage,
//       number: "03",
//       title: "Precision Measurement",
//       desc: "Measure distances, areas and other spatial dimensions to support field planning and land management."
//     },
//     {
//       image: volumetricImage,
//       number: "04",
//       title: "Volumetric Analysis",
//       desc: "Estimate the volume of soil, stockpiles and other materials using processed 3D survey data."
//     },
//     {
//       image: dsmImage,
//       number: "05",
//       title: "Digital Surface Model",
//       desc: "Visualize surface elevations and terrain variations to support drainage, irrigation and site analysis."
//     },
//     {
//       image: contourImage,
//       number: "06",
//       title: "Contour Mapping",
//       desc: "Generate elevation contour lines to understand ground levels, slopes and terrain characteristics."
//     }
//     // ,
//     // {
//     //   image: meshViewImage,
//     //   number: "07",
//     //   title: "3D Mesh Model",
//     //   desc: "Explore realistic three-dimensional representations of surveyed agricultural areas for visualization and analysis."
//     // }
//   ];

//   const benefits = [
//     {
//       icon: "🌱",
//       title: "Real-Time Crop Monitoring",
//       points: [
//         "Captures high-resolution aerial images to monitor crop health and field conditions.",
//         "Provides a detailed 3D view of farmland for better analysis and planning.",
//         "Enables frequent comparisons to track growth patterns and detect anomalies."
//       ]
//     },
//     {
//       icon: "📏",
//       title: "Precise Measurements for Better Yield",
//       points: [
//         "Supports accurate elevation and soil grading for irrigation and water pipeline planning.",
//         "Provides precise distance, area and volume measurements for efficient land-use planning.",
//         "Helps track crop yields, soil conditions and resource distribution to support productivity."
//       ]
//     },
//     {
//       icon: "🛡️",
//       title: "Improved Safety & Risk Prevention",
//       points: [
//         "Helps identify flood-prone zones and areas with unstable soil conditions.",
//         "Reduces the need for manual inspections in dangerous or hard-to-reach areas.",
//         "Supports agricultural safety planning through accurate spatial data and monitoring."
//       ]
//     },
//     {
//       icon: "⚡",
//       title: "Optimized Cost & Time Efficiency",
//       points: [
//         "Accelerates field data collection compared with traditional surveying methods.",
//         "Supports reduced resource wastage through precise crop and soil analysis.",
//         "Helps identify potential issues early, enabling timely interventions."
//       ]
//     }
//   ];

//   return (
//     <main className="agri-page">

//       <style>{`

//         /* =====================================
//            OQLO AGRICULTURE COLOR SYSTEM
//         ===================================== */

//         .agri-page {
//           --oqlo-blue: #1677D2;
//           --oqlo-blue-dark: #105CA8;
//           --oqlo-blue-soft: #EAF4FF;
//           --oqlo-blue-border: #D6E8FA;

//           --agri-bg: #FFFFFF;
//           --agri-card-bg: #FFFFFF;
//           --agri-section-bg: #FFFFFF;

//           --agri-hero-heading: #FFFFFF;
//           --agri-hero-highlight: #FFFFFF;
//           --agri-hero-description: #F1F7FF;

//           --agri-section-heading: #173B60;
//           --agri-section-description: #647B91;

//           --agri-card-heading: #173B60;
//           --agri-card-description: #647B91;

//           --agri-feature-heading: #105CA8;
//           --agri-feature-description: #526D87;

//           --agri-output-text: #173B60;
//           --agri-workflow-heading: #173B60;
//           --agri-workflow-description: #647B91;

//           --agri-tag-color: #1677D2;

//           --agri-button-bg: #1677D2;
//           --agri-button-text: #FFFFFF;
//           --agri-button-hover: #105CA8;

//           font-family: Inter, Arial, sans-serif;
//           color: var(--agri-section-heading);
//           background: var(--agri-bg);
//           overflow: hidden;
//         }

//         .agri-page * {
//           box-sizing: border-box;
//         }

//         .agri-container {
//           width: min(1180px, 91%);
//           margin: auto;
//         }

//         /* =====================================
//            HERO SECTION
//         ===================================== */

//         .agri-hero {
//           min-height: 620px;
//           display: flex;
//           align-items: center;
//           background-color: #FFFFFF;

//           background-image:
//             linear-gradient(
//               115deg,
//               rgba(16, 92, 168, 0.72),
//               rgba(22, 119, 210, 0.52),
//               rgba(16, 92, 168, 0.35)
//             ),
//             url(${agri1});

//           background-position: center;
//           background-size: cover;
//           background-repeat: no-repeat;
//           position: relative;
//         }

//         .agri-hero-content {
//           max-width: 690px;
//           padding: 100px 0;
//         }

//         .agri-tag {
//           color: var(--agri-tag-color);
//           font-size: 12px;
//           font-weight: 800;
//           letter-spacing: 2px;
//           text-transform: uppercase;
//         }

//         .agri-hero .agri-tag {
//           color: #FFFFFF;
//         }

//         .agri-hero h1 {
//           font-size: clamp(42px, 6vw, 72px);
//           line-height: 1.08;
//           margin: 22px 0;
//           letter-spacing: -2px;
//           color: var(--agri-hero-heading);
//         }

//         .agri-hero h1 span {
//           color: var(--agri-hero-highlight);
//           display: inline;
//         }

//         .agri-hero p {
//           color: var(--agri-hero-description);
//           font-size: 17px;
//           line-height: 1.8;
//           max-width: 620px;
//         }

//         .agri-btn {
//           display: inline-block;
//           margin-top: 22px;
//           padding: 14px 24px;
//           background: var(--agri-button-bg);
//           color: var(--agri-button-text);
//           text-decoration: none;
//           border-radius: 7px;
//           font-weight: 800;
//           font-size: 13px;
//           transition: .25s ease;
//         }

//         .agri-btn:hover {
//           background: var(--agri-button-hover);
//           transform: translateY(-3px);
//         }

//         /* =====================================
//            COMMON SECTIONS
//         ===================================== */

//         .agri-section {
//           padding: 85px 0;
//           background: var(--agri-section-bg);
//         }

//         .agri-heading {
//           text-align: center;
//           max-width: 720px;
//           margin: 0 auto 45px;
//         }

//         .agri-heading small {
//           color: var(--agri-tag-color);
//           font-weight: 800;
//           letter-spacing: 2px;
//         }

//         .agri-heading h2 {
//           color: var(--agri-section-heading);
//           font-size: clamp(30px, 4vw, 43px);
//           margin: 14px 0;
//         }

//         .agri-heading p {
//           color: var(--agri-section-description);
//           line-height: 1.8;
//           font-size: 15px;
//         }

//         /* =====================================
//            APPLICATION CARDS
//         ===================================== */

//         .agri-grid {
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//           gap: 20px;
//         }

//         .agri-card {
//           padding: 27px;
//           background: var(--agri-card-bg);
//           border: 1px solid var(--oqlo-blue-border);
//           border-radius: 13px;
//           transition: .25s ease;
//         }

//         .agri-card:hover {
//           transform: translateY(-5px);
//           box-shadow: 0 12px 30px rgba(22, 119, 210, .09);
//           border-color: var(--oqlo-blue);
//         }

//         .agri-icon {
//           font-size: 30px;
//         }

//         .agri-card h3 {
//           font-size: 18px;
//           margin: 18px 0 10px;
//           color: var(--agri-card-heading);
//         }

//         .agri-card p {
//           color: var(--agri-card-description);
//           font-size: 13px;
//           line-height: 1.8;
//           margin: 0;
//         }

//         /* =====================================
//            FEATURE SECTION
//         ===================================== */

//         .agri-feature {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           align-items: center;
//           gap: 55px;
//           padding: 75px 0;
//           background: var(--agri-bg);
//         }

//         .agri-feature img {
//           width: 100%;
//           height: 390px;
//           object-fit: cover;
//           border-radius: 15px;
//           display: block;
//           filter: none;
//           opacity: 1;
//           box-shadow: 0 15px 35px rgba(22, 119, 210, .09);
//         }

//         .agri-feature h2 {
//           font-size: 38px;
//           line-height: 1.2;
//           margin: 12px 0;
//           color: var(--agri-feature-heading);
//         }

//         .agri-feature p {
//           color: var(--agri-feature-description);
//           font-size: 14px;
//           line-height: 1.9;
//         }

//         /* =====================================
//            AGRICULTURE DELIVERABLES
//         ===================================== */

//         .agri-deliverables {
//           padding: 90px 0;
//           background: #F7FAFE;
//         }

//         .agri-deliverables-grid {
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//           gap: 24px;
//         }

//         .agri-deliverable-card {
//           background: #FFFFFF;
//           border: 1px solid var(--oqlo-blue-border);
//           border-radius: 14px;
//           overflow: hidden;
//           transition: .3s ease;
//         }

//         .agri-deliverable-card:hover {
//           transform: translateY(-6px);
//           border-color: var(--oqlo-blue);
//           box-shadow: 0 15px 35px rgba(22, 119, 210, .12);
//         }

//         .agri-deliverable-image {
//           width: 100%;
//           height: 230px;
//           display: block;
//           object-fit: cover;
//           background: #EAF4FF;
//         }

//         .agri-deliverable-content {
//           padding: 23px;
//         }

//         .agri-deliverable-number {
//           color: var(--oqlo-blue);
//           font-size: 12px;
//           font-weight: 800;
//           letter-spacing: 1.5px;
//         }

//         .agri-deliverable-content h3 {
//           color: #173B60;
//           font-size: 19px;
//           margin: 12px 0;
//         }

//         .agri-deliverable-content p {
//           color: #647B91;
//           font-size: 13px;
//           line-height: 1.8;
//           margin: 0;
//         }

//         /* =====================================
//            BENEFITS OF DRONE TECHNOLOGY
//         ===================================== */

//         .agri-benefits {
//           padding: 90px 0;
//           background: #FFFFFF;
//         }

//         .agri-benefits-grid {
//           display: grid;
//           grid-template-columns: repeat(2, 1fr);
//           gap: 22px;
//         }

//         .agri-benefit-card {
//           padding: 30px;
//           border: 1px solid var(--oqlo-blue-border);
//           border-radius: 14px;
//           background: #FFFFFF;
//           transition: .25s ease;
//         }

//         .agri-benefit-card:hover {
//           border-color: var(--oqlo-blue);
//           box-shadow: 0 12px 30px rgba(22, 119, 210, .08);
//           transform: translateY(-4px);
//         }

//         .agri-benefit-icon {
//           width: 54px;
//           height: 54px;
//           display: grid;
//           place-items: center;
//           border-radius: 12px;
//           background: var(--oqlo-blue-soft);
//           font-size: 27px;
//           margin-bottom: 18px;
//         }

//         .agri-benefit-card h3 {
//           color: #173B60;
//           font-size: 19px;
//           margin: 0 0 17px;
//         }

//         .agri-benefit-card ul {
//           padding-left: 19px;
//           margin: 0;
//         }

//         .agri-benefit-card li {
//           color: #647B91;
//           font-size: 13px;
//           line-height: 1.8;
//           margin-bottom: 10px;
//         }

//         .agri-benefit-card li::marker {
//           color: var(--oqlo-blue);
//         }

//         /* =====================================
//            PROJECT OUTPUTS
//         ===================================== */

//         .agri-outputs {
//           background: var(--agri-bg);
//           padding: 75px 0;
//         }

//         .agri-output-grid {
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//           gap: 13px;
//         }

//         .agri-output {
//           background: #FFFFFF;
//           border: 1px solid var(--oqlo-blue-border);
//           border-radius: 9px;
//           padding: 18px;
//           font-size: 13px;
//           font-weight: 700;
//           color: var(--agri-output-text);
//           transition: .2s;
//         }

//         .agri-output:hover {
//           border-color: var(--oqlo-blue);
//           transform: translateY(-3px);
//         }

//         .agri-output span {
//           color: var(--oqlo-blue);
//           margin-right: 9px;
//         }

//         /* =====================================
//            PROCESS SECTION
//         ===================================== */

//         .agri-process {
//           padding: 85px 0;
//           background: var(--agri-bg);
//         }

//         .agri-process-grid {
//           display: grid;
//           grid-template-columns: repeat(4, 1fr);
//           gap: 18px;
//         }

//         .agri-process-card {
//           padding: 25px 20px;
//           background: #FFFFFF;
//           border: 1px solid var(--oqlo-blue-border);
//           border-radius: 12px;
//           text-align: center;
//           transition: .25s ease;
//         }

//         .agri-process-card:hover {
//           transform: translateY(-5px);
//           border-color: var(--oqlo-blue);
//           box-shadow: 0 12px 30px rgba(22, 119, 210, .08);
//         }

//         .agri-process-number {
//           width: 43px;
//           height: 43px;
//           display: grid;
//           place-items: center;
//           margin: 0 auto 15px;
//           border-radius: 50%;
//           background: var(--oqlo-blue-soft);
//           color: var(--oqlo-blue);
//           font-weight: 800;
//         }

//         .agri-process-card h3 {
//           font-size: 16px;
//           margin: 10px 0;
//           color: var(--agri-workflow-heading);
//         }

//         .agri-process-card p {
//           color: var(--agri-workflow-description);
//           font-size: 13px;
//           line-height: 1.7;
//         }

//         /* =====================================
//            CALL TO ACTION
//         ===================================== */

//         .agri-cta {
//           margin: 80px auto;
//           padding: 65px 25px;
//           border-radius: 18px;
//           text-align: center;
//           color: #FFFFFF;
//           background: var(--oqlo-blue);
//         }

//         .agri-cta h2 {
//           font-size: clamp(27px, 4vw, 40px);
//           margin: 0 0 15px;
//           color: #FFFFFF;
//         }

//         .agri-cta p {
//           color: #FFFFFF;
//           line-height: 1.8;
//           max-width: 650px;
//           margin: auto;
//           font-size: 14px;
//         }

//         .agri-cta .agri-btn {
//           background: #FFFFFF;
//           color: var(--oqlo-blue);
//         }

//         .agri-cta .agri-btn:hover {
//           background: var(--oqlo-blue-soft);
//         }

//         /* =====================================
//            TABLET
//         ===================================== */

//         @media(max-width: 950px) {
//           .agri-grid,
//           .agri-deliverables-grid {
//             grid-template-columns: repeat(2, 1fr);
//           }

//           .agri-feature {
//             gap: 30px;
//           }

//           .agri-process-grid {
//             grid-template-columns: repeat(2, 1fr);
//           }
//         }

//         /* =====================================
//            MOBILE
//         ===================================== */

//         @media(max-width: 600px) {
//           .agri-hero {
//             min-height: 540px;
//             background-position: center;
//           }

//           .agri-hero-content {
//             padding: 75px 0;
//           }

//           .agri-hero h1 {
//             letter-spacing: -1px;
//           }

//           .agri-grid,
//           .agri-feature,
//           .agri-output-grid,
//           .agri-process-grid,
//           .agri-deliverables-grid,
//           .agri-benefits-grid {
//             grid-template-columns: 1fr;
//           }

//           .agri-feature img {
//             height: 260px;
//           }

//           .agri-feature h2 {
//             font-size: 30px;
//           }

//           .agri-deliverable-image {
//             height: 220px;
//           }

//           .agri-section,
//           .agri-process,
//           .agri-deliverables,
//           .agri-benefits {
//             padding: 60px 0;
//           }

//           .agri-benefit-card {
//             padding: 24px;
//           }

//           .agri-cta {
//             margin: 50px auto;
//             padding: 45px 20px;
//           }
//         }

//       `}</style>

//       {/* =====================================
//           HERO SECTION
//       ===================================== */}

//       <section className="agri-hero">
//         <div className="agri-container">
//           <div className="agri-hero-content">

//             <div className="agri-tag">
//               OQLO · Agriculture
//             </div>

//             <h1>
//               Smarter Agriculture Through
//               <span> Drone Intelligence.</span>
//             </h1>

//             <p>
//               We provide drone-based crop monitoring, accurate field
//               analysis and efficient farm management using advanced
//               aerial surveying and geospatial technologies. Our
//               solutions help identify field conditions early and
//               support better agricultural planning.
//             </p>

//             <Link className="agri-btn" to="/contact">
//               Explore OQLO Solutions →
//             </Link>

//           </div>
//         </div>
//       </section>

//       {/* =====================================
//           APPLICATIONS SECTION
//       ===================================== */}

//       <section className="agri-section">
//         <div className="agri-container">

//           <div className="agri-heading">
//             <small>AGRICULTURE APPLICATIONS</small>

//             <h2>
//               Understand Your Land in Greater Detail
//             </h2>

//             <p>
//               Drone-based data capture and geospatial processing
//               help visualize agricultural sites and support
//               informed land management decisions.
//             </p>
//           </div>

//           <div className="agri-grid">
//             {applications.map((item) => (
//               <article className="agri-card" key={item.title}>
//                 <div className="agri-icon">{item.icon}</div>
//                 <h3>{item.title}</h3>
//                 <p>{item.desc}</p>
//               </article>
//             ))}
//           </div>

//         </div>
//       </section>

//       {/* =====================================
//           DIGITAL AGRICULTURE FEATURE
//       ===================================== */}

//       <section className="agri-container agri-feature">

//         <div>
//           <div className="agri-tag">
//             DIGITAL AGRICULTURE
//           </div>

//           <h2>
//             From Aerial Data to Agricultural Intelligence
//           </h2>

//           <p>
//             OQLO uses RGB and LiDAR drone survey technologies
//             to capture spatial information. The collected data
//             can be processed into orthomosaics, point clouds
//             and 3D models for detailed visualization and analysis.
//           </p>

//           <p>
//             These outputs provide a clearer understanding of
//             agricultural land, terrain and site conditions.
//           </p>

//           <Link className="agri-btn" to="/">
//             Discover OQLO →
//           </Link>
//         </div>

//         <img
//           src={agri2}
//           alt="Agricultural land and drone survey visualization"
//         />

//       </section>

//       {/* =====================================
//           NEW SECTION: SURVEY DELIVERABLES
//       ===================================== */}

//       <section className="agri-deliverables">
//         <div className="agri-container">

//           <div className="agri-heading">
//             <small>DELIVERABLES · WHAT WE PROVIDE</small>

//             <h2>
//               Drone Survey and Mapping Outputs
//             </h2>

//             <p>
//               Transform agricultural survey data into detailed
//               geospatial outputs. Explore orthomosaic maps,
//               point clouds, elevation models, measurements and
//               realistic 3D representations generated from drone data.
//             </p>
//           </div>

//           <div className="agri-deliverables-grid">
//             {deliverables.map((item) => (
//               <article
//                 className="agri-deliverable-card"
//                 key={item.number}
//               >
//                 <img
//                   className="agri-deliverable-image"
//                   src={item.image}
//                   alt={item.title}
//                   loading="lazy"
//                 />

//                 <div className="agri-deliverable-content">
//                   <div className="agri-deliverable-number">
//                     DELIVERABLE {item.number}
//                   </div>

//                   <h3>{item.title}</h3>

//                   <p>{item.desc}</p>
//                 </div>
//               </article>
//             ))}
//           </div>

//         </div>
//       </section>

//       {/* =====================================
//           NEW SECTION: BENEFITS OF DRONE TECHNOLOGY
//       ===================================== */}

//       <section className="agri-benefits">
//         <div className="agri-container">

//           <div className="agri-heading">
//             <small>WHY DRONE TECHNOLOGY</small>

//             <h2>
//               Benefits of Drone Technology in Agriculture
//             </h2>

//             <p>
//               Drone surveying and geospatial analysis provide
//               valuable information for crop observation, field
//               measurements, risk identification and efficient
//               agricultural planning.
//             </p>
//           </div>

//           <div className="agri-benefits-grid">
//             {benefits.map((item) => (
//               <article
//                 className="agri-benefit-card"
//                 key={item.title}
//               >
//                 <div className="agri-benefit-icon">
//                   {item.icon}
//                 </div>

//                 <h3>{item.title}</h3>

//                 <ul>
//                   {item.points.map((point, index) => (
//                     <li key={index}>{point}</li>
//                   ))}
//                 </ul>
//               </article>
//             ))}
//           </div>

//         </div>
//       </section>

//       {/* {/* =====================================
//           PROJECT OUTPUTS
//       ===================================== 

//       <section className="agri-outputs">
//         <div className="agri-container">

//           <div className="agri-heading">
//             <small>PROJECT DELIVERABLES</small>

//             <h2>
//               Agricultural Survey Outputs
//             </h2>

//             <p>
//               Explore useful spatial data products generated
//               through drone survey and processing workflows.
//             </p>
//           </div>

//           <div className="agri-output-grid">
//             {outputs.map((item) => (
//               <div className="agri-output" key={item}>
//                 <span>✓</span>
//                 {item}
//               </div>
//             ))}
//           </div>

//         </div>
//       </section>

//       {/* =====================================
//           WORKFLOW SECTION
//       ===================================== 

//       <section className="agri-process">
//         <div className="agri-container">

//           <div className="agri-heading">
//             <small>OUR WORKFLOW</small>

//             <h2>
//               From Survey to Digital Insights
//             </h2>

//             <p>
//               A structured drone survey workflow converts
//               real-world agricultural sites into useful
//               geospatial information.
//             </p>
//           </div>

//           <div className="agri-process-grid">
//             {workflow.map((item) => (
//               <article
//                 className="agri-process-card"
//                 key={item.number}
//               >
//                 <div className="agri-process-number">
//                   {item.number}
//                 </div>

//                 <h3>{item.title}</h3>

//                 <p>{item.desc}</p>
//               </article>
//             ))}
//           </div>

//         </div>
//       </section>

//       {/* =====================================
//           CALL TO ACTION
//       ===================================== 

//       <section className="agri-container">
//         <div className="agri-cta">

//           <h2>
//             Transform Agricultural Data into Insights
//           </h2>

//           <p>
//             Discover how drone surveying, geospatial mapping
//             and 3D visualization can help you understand
//             agricultural land in greater detail.
//           </p>

//           <Link className="agri-btn" to="/contact">
//             Get in Touch →
//           </Link>

//         </div>
//       </section> */}

//     </main>
//   );
// };

// export default Agriculture;

// import React from "react";
// import { Link } from "react-router-dom";

// import agri1 from "../../assets/images/agri1.png";
// import agri2 from "../../assets/images/agri2.png";

// const Agriculture = () => {
//   const applications = [
//     {
//       icon: "🌱",
//       title: "Crop Monitoring",
//       desc: "Use high-resolution aerial imagery to observe crop conditions, identify visible variations and monitor agricultural land."
//     },
//     {
//       icon: "🗺️",
//       title: "Agricultural Mapping",
//       desc: "Create orthomosaic maps and detailed aerial views for understanding field boundaries and land conditions."
//     },
//     {
//       icon: "📐",
//       title: "Terrain Analysis",
//       desc: "Use elevation data and point clouds to understand field topography, slopes and surface variations."
//     },
//     {
//       icon: "💧",
//       title: "Irrigation Planning",
//       desc: "Visualize agricultural terrain and surface elevations to support irrigation and drainage planning."
//     },
//     {
//       icon: "📦",
//       title: "Volume Measurement",
//       desc: "Use 3D data and measurement tools to estimate the volume of agricultural stockpiles and materials."
//     },
//     {
//       icon: "🖥️",
//       title: "Digital Twin Visualization",
//       desc: "Transform drone survey data into interactive 3D representations of agricultural sites."
//     }
//   ];

//   const outputs = [
//     "High-resolution Orthomosaic Maps",
//     "3D Terrain Models",
//     "Digital Elevation Models",
//     "Point Clouds",
//     "Contour Maps",
//     "Volume Measurement Reports"
//   ];

//   const workflow = [
//     {
//       number: "01",
//       title: "Data Capture",
//       desc: "Capture aerial images and spatial data using drone survey technologies."
//     },
//     {
//       number: "02",
//       title: "Data Processing",
//       desc: "Process survey images and geospatial information into accurate mapping outputs."
//     },
//     {
//       number: "03",
//       title: "3D Reconstruction",
//       desc: "Generate terrain models, point clouds and three-dimensional site representations."
//     },
//     {
//       number: "04",
//       title: "Visualization",
//       desc: "Present processed outputs for site understanding, measurement and planning."
//     }
//   ];

//   return (
//     <main className="agri-page">
//       <style>{`

//         /* =====================================
//            OQLO AGRICULTURE COLOR SYSTEM
//         ===================================== */

//         .agri-page {

//           /* OQLO BRAND COLORS */
//           --oqlo-blue: #1677D2;
//           --oqlo-blue-dark: #105CA8;
//           --oqlo-blue-soft: #EAF4FF;
//           --oqlo-blue-border: #D6E8FA;

//           /* BACKGROUND COLORS */
//           --agri-bg: #FFFFFF;
//           --agri-card-bg: #FFFFFF;
//           --agri-section-bg: #FFFFFF;

//           /* INDIVIDUAL TEXT COLORS */
//           --agri-hero-heading: #ffffff;
//           --agri-hero-highlight: #ffffff;
//           --agri-hero-description: #526D87;

//           --agri-section-heading: #173B60;
//           --agri-section-description: #647B91;

//           --agri-card-heading: #173B60;
//           --agri-card-description: #647B91;

//           --agri-feature-heading: #105CA8;
//           --agri-feature-description: #526D87;

//           --agri-output-text: #173B60;
//           --agri-workflow-heading: #173B60;
//           --agri-workflow-description: #647B91;

//           --agri-tag-color: #ffffff;

//           /* BUTTON COLORS */
//           --agri-button-bg: #1677D2;
//           --agri-button-text: #FFFFFF;
//           --agri-button-hover: #105CA8;

//           font-family: Inter, Arial, sans-serif;
//           color: var(--agri-section-heading);
//           background: var(--agri-bg);
//           overflow: hidden;
//         }

//         .agri-page * {
//           box-sizing: border-box;
//         }

//         .agri-container {
//           width: min(1180px, 91%);
//           margin: auto;
//         }

//         /* =====================================
//            HERO SECTION
//         ===================================== */

//         .agri-hero {
//           min-height: 620px;
//           display: flex;
//           align-items: center;

//           background-color: #FFFFFF;

//           /* BLUE OVERLAY ON EXISTING GREEN IMAGE */
//           background-image:
//             linear-gradient(
//               115deg,
//               rgba(16, 92, 168, 0.58),
//               rgba(22, 119, 210, 0.38),
//               rgba(16, 92, 168, 0.25)
//             ),
//             url(${agri1});

//           background-position: center;
//           background-size: cover;
//           background-repeat: no-repeat;

//           position: relative;
//         }

//         .agri-hero-content {
//           max-width: 690px;
//           padding: 100px 0;
//         }

//         .agri-tag {
//           color: var(--agri-tag-color);
//           font-size: 12px;
//           font-weight: 800;
//           letter-spacing: 2px;
//           text-transform: uppercase;
//         }

//         .agri-hero h1 {
//           font-size: clamp(42px, 6vw, 72px);
//           line-height: 1.08;
//           margin: 22px 0;
//           letter-spacing: -2px;
//           color: var(--agri-hero-heading);
//         }

//         .agri-hero h1 span {
//           color: var(--agri-hero-highlight);
//           display: inline;
//         }

//         .agri-hero p {
//           color: var(--agri-hero-description);
//           font-size: 17px;
//           line-height: 1.8;
//           max-width: 620px;
//         }

//         .agri-btn {
//           display: inline-block;
//           margin-top: 22px;
//           padding: 14px 24px;

//           background: var(--agri-button-bg);
//           color: var(--agri-button-text);

//           text-decoration: none;
//           border-radius: 7px;
//           font-weight: 800;
//           font-size: 13px;
//           transition: .25s ease;
//         }

//         .agri-btn:hover {
//           background: var(--agri-button-hover);
//           transform: translateY(-3px);
//         }

//         /* =====================================
//            COMMON SECTIONS
//         ===================================== */

//         .agri-section {
//           padding: 85px 0;
//           background: var(--agri-section-bg);
//         }

//         .agri-heading {
//           text-align: center;
//           max-width: 720px;
//           margin: 0 auto 45px;
//         }

//         .agri-heading small {
//           color: var(--agri-tag-color);
//           font-weight: 800;
//           letter-spacing: 2px;
//         }

//         .agri-heading h2 {
//           color: var(--agri-section-heading);
//           font-size: clamp(30px, 4vw, 43px);
//           margin: 14px 0;
//         }

//         .agri-heading p {
//           color: var(--agri-section-description);
//           line-height: 1.8;
//           font-size: 15px;
//         }

//         /* =====================================
//            APPLICATION CARDS
//         ===================================== */

//         .agri-grid {
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//           gap: 20px;
//         }

//         .agri-card {
//           padding: 27px;
//           background: var(--agri-card-bg);
//           border: 1px solid var(--oqlo-blue-border);
//           border-radius: 13px;
//           transition: .25s ease;
//         }

//         .agri-card:hover {
//           transform: translateY(-5px);
//           box-shadow: 0 12px 30px rgba(22, 119, 210, .09);
//           border-color: var(--oqlo-blue);
//         }

//         .agri-icon {
//           font-size: 30px;
//         }

//         .agri-card h3 {
//           font-size: 18px;
//           margin: 18px 0 10px;
//           color: var(--agri-card-heading);
//         }

//         .agri-card p {
//           color: var(--agri-card-description);
//           font-size: 13px;
//           line-height: 1.8;
//           margin: 0;
//         }

//         /* =====================================
//            FEATURE SECTION
//         ===================================== */

//         .agri-feature {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           align-items: center;
//           gap: 55px;
//           padding: 75px 0;
//           background: var(--agri-bg);
//         }

//         .agri-feature img {
//           width: 100%;
//           height: 390px;
//           object-fit: cover;
//           border-radius: 15px;
//           display: block;

//           /* No image tint or overlay */
//           filter: none;
//           opacity: 1;

//           box-shadow: 0 15px 35px rgba(22, 119, 210, .09);
//         }

//         .agri-feature h2 {
//           font-size: 38px;
//           line-height: 1.2;
//           margin: 12px 0;
//           color: var(--agri-feature-heading);
//         }

//         .agri-feature p {
//           color: var(--agri-feature-description);
//           font-size: 14px;
//           line-height: 1.9;
//         }

//         /* =====================================
//            PROJECT OUTPUTS
//         ===================================== */

//         .agri-outputs {
//           background: var(--agri-bg);
//           padding: 75px 0;
//         }

//         .agri-output-grid {
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//           gap: 13px;
//         }

//         .agri-output {
//           background: #FFFFFF;
//           border: 1px solid var(--oqlo-blue-border);
//           border-radius: 9px;
//           padding: 18px;
//           font-size: 13px;
//           font-weight: 700;
//           color: var(--agri-output-text);
//           transition: .2s;
//         }

//         .agri-output:hover {
//           border-color: var(--oqlo-blue);
//           transform: translateY(-3px);
//         }

//         .agri-output span {
//           color: var(--oqlo-blue);
//           margin-right: 9px;
//         }

//         /* =====================================
//            PROCESS SECTION
//         ===================================== */

//         .agri-process {
//           padding: 85px 0;
//           background: var(--agri-bg);
//         }

//         .agri-process-grid {
//           display: grid;
//           grid-template-columns: repeat(4, 1fr);
//           gap: 18px;
//         }

//         .agri-process-card {
//           padding: 25px 20px;
//           background: #FFFFFF;
//           border: 1px solid var(--oqlo-blue-border);
//           border-radius: 12px;
//           text-align: center;
//           transition: .25s ease;
//         }

//         .agri-process-card:hover {
//           transform: translateY(-5px);
//           border-color: var(--oqlo-blue);
//           box-shadow: 0 12px 30px rgba(22, 119, 210, .08);
//         }

//         .agri-process-number {
//           width: 43px;
//           height: 43px;
//           display: grid;
//           place-items: center;
//           margin: 0 auto 15px;
//           border-radius: 50%;
//           background: var(--oqlo-blue-soft);
//           color: var(--oqlo-blue);
//           font-weight: 800;
//         }

//         .agri-process-card h3 {
//           font-size: 16px;
//           margin: 10px 0;
//           color: var(--agri-workflow-heading);
//         }

//         .agri-process-card p {
//           color: var(--agri-workflow-description);
//           font-size: 13px;
//           line-height: 1.7;
//         }

//         /* =====================================
//            CALL TO ACTION
//         ===================================== */

//         .agri-cta {
//           margin: 80px auto;
//           padding: 65px 25px;
//           border-radius: 18px;
//           text-align: center;

//           color: #FFFFFF;
//           background: var(--oqlo-blue);
//         }

//         .agri-cta h2 {
//           font-size: clamp(27px, 4vw, 40px);
//           margin: 0 0 15px;
//           color: #FFFFFF;
//         }

//         .agri-cta p {
//           color: #FFFFFF;
//           line-height: 1.8;
//           max-width: 650px;
//           margin: auto;
//           font-size: 14px;
//         }

//         .agri-cta .agri-btn {
//           background: #FFFFFF;
//           color: var(--oqlo-blue);
//         }

//         .agri-cta .agri-btn:hover {
//           background: var(--oqlo-blue-soft);
//         }

//         /* =====================================
//            TABLET
//         ===================================== */

//         @media(max-width: 950px) {
//           .agri-grid {
//             grid-template-columns: repeat(2, 1fr);
//           }

//           .agri-feature {
//             gap: 30px;
//           }

//           .agri-process-grid {
//             grid-template-columns: repeat(2, 1fr);
//           }
//         }

//         /* =====================================
//            MOBILE
//         ===================================== */

//         @media(max-width: 600px) {
//           .agri-hero {
//             min-height: 540px;
//             background-position: center;
//           }

//           .agri-hero-content {
//             padding: 75px 0;
//           }

//           .agri-hero h1 {
//             letter-spacing: -1px;
//           }

//           .agri-grid,
//           .agri-feature,
//           .agri-output-grid,
//           .agri-process-grid {
//             grid-template-columns: 1fr;
//           }

//           .agri-feature img {
//             height: 260px;
//           }

//           .agri-feature h2 {
//             font-size: 30px;
//           }

//           .agri-section,
//           .agri-process {
//             padding: 60px 0;
//           }

//           .agri-cta {
//             margin: 50px auto;
//             padding: 45px 20px;
//           }
//         }

//       `}</style>

//       {/* HERO SECTION */}

//       <section className="agri-hero">
//         <div className="agri-container">
//           <div className="agri-hero-content">

//             <div className="agri-tag">
//               OQLO · Agriculture
//             </div>

//             <h1>
//               Smarter Agriculture Through
//               <span> Drone Intelligence.</span>
//             </h1>

//             <Link className="agri-btn" to="/contact">
//               Explore OQLO Solutions →
//             </Link>

//           </div>
//         </div>
//       </section>

//       {/* APPLICATIONS SECTION */}

//       <section className="agri-section">
//         <div className="agri-container">

//           <div className="agri-heading">
//             <small>AGRICULTURE APPLICATIONS</small>

//             <h2>
//               Understand Your Land in Greater Detail
//             </h2>

//             <p>
//               Drone-based data capture and geospatial processing
//               help visualize agricultural sites and support
//               informed land management decisions.
//             </p>
//           </div>

//           <div className="agri-grid">
//             {applications.map((item) => (
//               <article className="agri-card" key={item.title}>
//                 <div className="agri-icon">{item.icon}</div>
//                 <h3>{item.title}</h3>
//                 <p>{item.desc}</p>
//               </article>
//             ))}
//           </div>

//         </div>
//       </section>

//       {/* DIGITAL AGRICULTURE FEATURE */}

//       <section className="agri-container agri-feature">

//         <div>
//           <div className="agri-tag">
//             DIGITAL AGRICULTURE
//           </div>

//           <h2>
//             From Aerial Data to Agricultural Intelligence
//           </h2>

//           <p>
//             OQLO uses RGB and LiDAR drone survey technologies
//             to capture spatial information. The collected data
//             can be processed into orthomosaics, point clouds
//             and 3D models for detailed visualization and analysis.
//           </p>

//           <p>
//             These outputs provide a clearer understanding of
//             agricultural land, terrain and site conditions.
//           </p>

//           <Link className="agri-btn" to="/">
//             Discover OQLO →
//           </Link>
//         </div>

//         <img
//           src={agri2}
//           alt="Agricultural land and drone survey visualization"
//         />

//       </section>

//       {/* PROJECT OUTPUTS */}

//       <section className="agri-outputs">
//         <div className="agri-container">

//           <div className="agri-heading">
//             <small>PROJECT DELIVERABLES</small>

//             <h2>
//               Agricultural Survey Outputs
//             </h2>

//             <p>
//               Explore useful spatial data products generated
//               through drone survey and processing workflows.
//             </p>
//           </div>

//           <div className="agri-output-grid">
//             {outputs.map((item) => (
//               <div className="agri-output" key={item}>
//                 <span>✓</span>
//                 {item}
//               </div>
//             ))}
//           </div>

//         </div>
//       </section>

//       {/* SURVEY WORKFLOW */}

//       <section className="agri-process">
//         <div className="agri-container">

//           <div className="agri-heading">
//             <small>OUR WORKFLOW</small>

//             <h2>
//               From Survey to Digital Insights
//             </h2>

//             <p>
//               A structured drone survey workflow converts
//               real-world agricultural sites into useful
//               geospatial information.
//             </p>
//           </div>

//           <div className="agri-process-grid">
//             {workflow.map((item) => (
//               <article
//                 className="agri-process-card"
//                 key={item.number}
//               >
//                 <div className="agri-process-number">
//                   {item.number}
//                 </div>

//                 <h3>{item.title}</h3>
//                 <p>{item.desc}</p>
//               </article>
//             ))}
//           </div>

//         </div>
//       </section>

//     </main>
//   );
// };

// export default Agriculture;
