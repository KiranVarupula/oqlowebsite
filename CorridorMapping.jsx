
// import React from "react";

// export default function CorridorMapping() {
//   return (
//     <section className="sector-page corridor-mapping-page">
//       <h1>Corridor Mapping</h1>
//       <p>
//         Advanced aerial mapping and geospatial solutions
//         for roads, railways, pipelines and utility corridors.
//       </p>
//     </section>
//   );
// }




// import React from "react";

// export default function CorridorMapping() {
//   const applications = [
//     {
//       icon: "🛣️",
//       title: "Road Corridor Mapping",
//       desc: "Capture road alignments, surrounding terrain and roadside features using drone-based aerial surveys.",
//     },
//     {
//       icon: "🚆",
//       title: "Railway Corridor Mapping",
//       desc: "Visualize railway routes, adjacent land and infrastructure assets through geospatial survey data.",
//     },
//     {
//       icon: "🛢️",
//       title: "Pipeline Corridor Surveys",
//       desc: "Map pipeline routes and surrounding terrain to support route documentation and spatial visualization.",
//     },
//     {
//       icon: "⚡",
//       title: "Powerline Corridor Mapping",
//       desc: "Document electricity transmission corridors, utility routes and surrounding environments.",
//     },
//     {
//       icon: "🌊",
//       title: "Canal & Utility Mapping",
//       desc: "Generate aerial mapping outputs for canals, drainage systems and utility infrastructure.",
//     },
//     {
//       icon: "📐",
//       title: "Terrain & Elevation Analysis",
//       desc: "Use elevation models and contour information to understand terrain along linear infrastructure routes.",
//     },
//   ];

//   const outputs = [
//     "Corridor Orthomosaic Maps",
//     "Linear Infrastructure Maps",
//     "3D Point Cloud Data",
//     "Digital Surface Models",
//     "Digital Terrain Models",
//     "Contour Maps",
//     "Elevation Profiles",
//     "Cross-section Information",
//     "CAD-ready Survey Outputs",
//   ];

//   const workflow = [
//     [
//       "01",
//       "Route Planning",
//       "Define the survey corridor, route boundaries and required data coverage.",
//     ],
//     [
//       "02",
//       "Aerial Data Capture",
//       "Collect overlapping drone images and spatial information along the corridor.",
//     ],
//     [
//       "03",
//       "Processing & Mapping",
//       "Generate orthomosaics, point clouds, elevation models and 3D outputs.",
//     ],
//     [
//       "04",
//       "Analysis & Delivery",
//       "Review corridor information and prepare maps, profiles and project deliverables.",
//     ],
//   ];

//   const projectImages = [
//     {
//       src: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=85",
//       title: "Railway Corridor Mapping",
//       desc: "Infrastructure route visualization",
//     },
//     {
//       src: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1000&q=85",
//       title: "Road Networks",
//       desc: "Transportation infrastructure",
//     },
//     {
//       src: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1000&q=85",
//     //   title: "Terrain Mapping",
//     // title: "Utility Corridor",
//     title: "Utility Corridor",
//       desc: "Landscape and elevation context",
//     },
//     {
//       src: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1000&q=85",
//     //   title: "Power Infrastructure",
//     title: "Powerline Mapping",
//       desc: "Utility network documentation",
//     },
//     {
//       src: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1000&q=85",
//       title: "Linear Infrastructure",
//       desc: "Corridor environment visualization",
//     },
//   ];

//   return (
//     <main className="corridor-page">
//       <style>{`
//         .corridor-page {
//           font-family: Inter, Arial, sans-serif;
//           color: #183a50;
//           background: #fff;
//           overflow: hidden;
//         }

//         .corridor-page * {
//           box-sizing: border-box;
//         }

//         .corridor-container {
//           width: min(1180px, 91%);
//           margin: auto;
//         }

//         .corridor-hero {
//           min-height: 630px;
//           display: flex;
//           align-items: center;
//           color: white;
//           background:
//             linear-gradient(90deg, rgba(8,31,57,.91), rgba(8,31,57,.25)),
//             url("https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=2000&q=90")
//             center/cover no-repeat;
//         }

//         .corridor-hero-content {
//           max-width: 720px;
//           padding: 100px 0;
//         }

//         .corridor-tag {
//           color: #1677d2;
//           font-size: 12px;
//           font-weight: 800;
//           letter-spacing: 2px;
//         }

//         .corridor-hero .corridor-tag {
//           color: #9bd2ff;
//         }

//         .corridor-hero h1 {
//           font-size: clamp(42px,6vw,72px);
//           line-height: 1.08;
//           letter-spacing: -2px;
//           margin: 22px 0;
//         }

//         .corridor-hero h1 span {
//           color: #8bcaff;
//         }

//         .corridor-hero p {
//           color: #e1edf7;
//           font-size: 17px;
//           line-height: 1.8;
//           max-width: 620px;
//         }

//         .corridor-btn {
//           display: inline-block;
//           background: #1677d2;
//           color: white;
//           text-decoration: none;
//           padding: 14px 24px;
//           border-radius: 7px;
//           margin-top: 22px;
//           font-size: 13px;
//           font-weight: 800;
//           transition: .25s;
//         }

//         .corridor-btn:hover {
//           background: #0c5eae;
//           transform: translateY(-2px);
//         }

//         .corridor-section {
//           padding: 85px 0;
//         }

//         .corridor-heading {
//           text-align: center;
//           max-width: 720px;
//           margin: 0 auto 45px;
//         }

//         .corridor-heading small {
//           color: #1677d2;
//           font-weight: 800;
//           letter-spacing: 2px;
//         }

//         .corridor-heading h2 {
//           font-size: clamp(30px,4vw,43px);
//           margin: 14px 0;
//           color: #183a50;
//         }

//         .corridor-heading p {
//           font-size: 15px;
//           color: #71838d;
//           line-height: 1.8;
//         }

//         .corridor-grid {
//           display: grid;
//           grid-template-columns: repeat(3,1fr);
//           gap: 20px;
//         }

//         .corridor-card {
//           padding: 27px;
//           border: 1px solid #e1eaf3;
//           background: #f5f9fe;
//           border-radius: 13px;
//           transition: .25s;
//         }

//         .corridor-card:hover {
//           transform: translateY(-5px);
//           box-shadow: 0 12px 30px #183a5012;
//           border-color: #a9d3f5;
//         }

//         .corridor-icon {
//           font-size: 30px;
//         }

//         .corridor-card h3 {
//           font-size: 18px;
//           margin: 18px 0 10px;
//         }

//         .corridor-card p {
//           color: #71838d;
//           font-size: 13px;
//           line-height: 1.8;
//           margin: 0;
//         }

//         .corridor-feature {
//           display: grid;
//           grid-template-columns: .9fr 1.1fr;
//           gap: 45px;
//           align-items: center;
//           padding: 75px 0;
//         }

//         .corridor-feature h2 {
//           font-size: 38px;
//           line-height: 1.2;
//           margin: 14px 0;
//         }

//         .corridor-feature p {
//           color: #71838d;
//           font-size: 14px;
//           line-height: 1.9;
//         }

//         .corridor-gallery {
//           height: 390px;
//           display: grid;
//           grid-template-columns: 1.2fr 1fr 1fr;
//           grid-template-rows: 1fr 1fr;
//           gap: 10px;
//           overflow: hidden;
//           border-radius: 15px;
//         }

//         .corridor-gallery-item {
//           position: relative;
//           overflow: hidden;
//           border-radius: 9px;
//           background: #eaf0f5;
//         }

//         .corridor-gallery-item:first-child {
//           grid-row: span 2;
//         }

//         .corridor-gallery-item img {
//           width: 100%;
//           height: 100%;
//           display: block;
//           object-fit: cover;
//           transition: transform .4s ease;
//         }

//         .corridor-gallery-item:hover img {
//           transform: scale(1.06);
//         }

//         .corridor-caption {
//           position: absolute;
//           left: 0;
//           right: 0;
//           bottom: 0;
//           padding: 25px 10px 11px;
//           color: white;
//           background: linear-gradient(transparent, rgba(8,27,39,.85));
//         }

//         .corridor-caption h4 {
//           margin: 0 0 4px;
//           font-size: 12px;
//         }

//         .corridor-caption span {
//           font-size: 10px;
//           color: #dcebed;
//         }

//         .corridor-workflow {
//           background: #f3f8fd;
//           padding: 75px 0;
//         }

//         .corridor-steps {
//           display: grid;
//           grid-template-columns: repeat(4,1fr);
//           gap: 15px;
//         }

//         .corridor-step {
//           padding: 25px 20px;
//           background: white;
//           border: 1px solid #e1eaf3;
//           border-radius: 11px;
//         }

//         .corridor-step b {
//           color: #1677d2;
//           font-size: 25px;
//         }

//         .corridor-step h3 {
//           font-size: 16px;
//           margin: 14px 0 8px;
//         }

//         .corridor-step p {
//           font-size: 12px;
//           line-height: 1.7;
//           color: #71838d;
//         }

//         .corridor-outputs {
//           display: grid;
//           grid-template-columns: repeat(3,1fr);
//           gap: 12px;
//         }

//         .corridor-output {
//           padding: 18px;
//           border: 1px solid #e1eaf3;
//           background: #f5f9fe;
//           border-radius: 8px;
//           font-size: 13px;
//           font-weight: 700;
//         }

//         .corridor-output span {
//           color: #1677d2;
//           margin-right: 9px;
//         }

//         @media(max-width:850px) {
//           .corridor-grid {
//             grid-template-columns: repeat(2,1fr);
//           }

//           .corridor-steps {
//             grid-template-columns: repeat(2,1fr);
//           }

//           .corridor-feature {
//             grid-template-columns: 1fr;
//             gap: 25px;
//           }
//         }

//         @media(max-width:600px) {
//           .corridor-hero {
//             min-height: 540px;
//           }

//           .corridor-grid,
//           .corridor-feature,
//           .corridor-outputs {
//             grid-template-columns: 1fr;
//           }

//           .corridor-steps {
//             grid-template-columns: 1fr;
//           }

//           .corridor-section {
//             padding: 60px 0;
//           }

//           .corridor-feature h2 {
//             font-size: 30px;
//           }

//           .corridor-gallery {
//             height: 330px;
//             gap: 6px;
//           }

//           .corridor-caption {
//             padding: 20px 6px 7px;
//           }

//           .corridor-caption h4 {
//             font-size: 10px;
//           }

//           .corridor-caption span {
//             font-size: 8px;
//           }
//         }
//       `}</style>

//       {/* HERO */}
//       <section className="corridor-hero">
//         <div className="corridor-container">
//           <div className="corridor-hero-content">
//             <div className="corridor-tag">OQLO · CORRIDOR MAPPING</div>

//             <h1>
//               Mapping Routes.
//               <span> Connecting Tomorrow.</span>
//             </h1>

//             <p>
//               Capture and visualize roads, railways, pipelines and utility
//               corridors through drone surveys and advanced geospatial mapping.
//             </p>

//             <a className="corridor-btn" href="https://www.oqlo.ai/contact">
//               Explore OQLO Solutions →
//             </a>
//           </div>
//         </div>
//       </section>

//       {/* APPLICATIONS */}
//       <section className="corridor-section">
//         <div className="corridor-container">
//           <div className="corridor-heading">
//             <small>CORRIDOR MAPPING APPLICATIONS</small>
//             <h2>Visualize Every Route in Detail</h2>
//             <p>
//               Turn linear infrastructure survey information into detailed
//               spatial data for mapping, planning and project documentation.
//             </p>
//           </div>

//           <div className="corridor-grid">
//             {applications.map((item) => (
//               <article className="corridor-card" key={item.title}>
//                 <div className="corridor-icon">{item.icon}</div>
//                 <h3>{item.title}</h3>
//                 <p>{item.desc}</p>
//               </article>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* FEATURE + GALLERY */}
//       <section className="corridor-container corridor-feature">
//         <div>
//           <div className="corridor-tag">GEOSPATIAL CORRIDOR VISUALIZATION</div>

//           <h2>Transform Linear Infrastructure into Digital Data</h2>

//           <p>
//             Drone surveys provide aerial imagery and spatial information along
//             roads, railways, pipelines and utility routes.
//           </p>

//           <p>
//             Processed outputs such as orthomosaics, point clouds, elevation
//             models and 3D visualizations help teams understand corridor
//             environments and document existing conditions.
//           </p>

//           <a className="corridor-btn" href="https://www.oqlo.ai">
//             Discover OQLO →
//           </a>
//         </div>

//         <div className="corridor-gallery">
//           {projectImages.map((image) => (
//             <div className="corridor-gallery-item" key={image.title}>
//               <img src={image.src} alt={image.title} loading="lazy" />
//               <div className="corridor-caption">
//                 <h4>{image.title}</h4>
//                 <span>{image.desc}</span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* WORKFLOW */}
//       <section className="corridor-workflow">
//         <div className="corridor-container">
//           <div className="corridor-heading">
//             <small>OQLO WORKFLOW</small>
//             <h2>From Route Survey to Geospatial Outputs</h2>
//             <p>
//               A systematic process for capturing, processing and analyzing
//               linear infrastructure data.
//             </p>
//           </div>

//           <div className="corridor-steps">
//             {workflow.map(([number, title, desc]) => (
//               <div className="corridor-step" key={number}>
//                 <b>{number}</b>
//                 <h3>{title}</h3>
//                 <p>{desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* OUTPUTS */}
//       <section className="corridor-section">
//         <div className="corridor-container">
//           <div className="corridor-heading">
//             <small>PROJECT DELIVERABLES</small>
//             <h2>Corridor Mapping Outputs</h2>
//             <p>
//               Geospatial deliverables for linear infrastructure visualization,
//               analysis and documentation.
//             </p>
//           </div>

//           <div className="corridor-outputs">
//             {outputs.map((item) => (
//               <div className="corridor-output" key={item}>
//                 <span>✓</span>
//                 {item}
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }

// import React from "react";

// import railwayImage from "../../assets/images/railway.png";
// import roadImage from "../../assets/images/road.png";
// import ecologicalCorridorImage from "../../assets/images/Ecological  connectivity corridor.png";
// import powerlineImage from "../../assets/images/powerpline.png";

// export default function CorridorMapping() {
//   const applications = [
//     {
//       icon: "🛣️",
//       title: "Road Corridor Mapping",
//       desc: "Capture road alignments, surrounding terrain and roadside features using drone-based aerial surveys.",
//     },
//     {
//       icon: "🚆",
//       title: "Railway Corridor Mapping",
//       desc: "Visualize railway routes, adjacent land and infrastructure assets through geospatial survey data.",
//     },
//     {
//       icon: "🛢️",
//       title: "Pipeline Corridor Surveys",
//       desc: "Map pipeline routes and surrounding terrain to support route documentation and spatial visualization.",
//     },
//     {
//       icon: "⚡",
//       title: "Powerline Corridor Mapping",
//       desc: "Document electricity transmission corridors, utility routes and surrounding environments.",
//     },
//     {
//       icon: "🌊",
//       title: "Canal & Utility Mapping",
//       desc: "Generate aerial mapping outputs for canals, drainage systems and utility infrastructure.",
//     },
//     {
//       icon: "📐",
//       title: "Terrain & Elevation Analysis",
//       desc: "Use elevation models and contour information to understand terrain along linear infrastructure routes.",
//     },
//   ];

//   const outputs = [
//     "Corridor Orthomosaic Maps",
//     "Linear Infrastructure Maps",
//     "3D Point Cloud Data",
//     "Digital Surface Models",
//     "Digital Terrain Models",
//     "Contour Maps",
//     "Elevation Profiles",
//     "Cross-section Information",
//     "CAD-ready Survey Outputs",
//   ];

//   const workflow = [
//     [
//       "01",
//       "Route Planning",
//       "Define the survey corridor, route boundaries and required data coverage.",
//     ],
//     [
//       "02",
//       "Aerial Data Capture",
//       "Collect overlapping drone images and spatial information along the corridor.",
//     ],
//     [
//       "03",
//       "Processing & Mapping",
//       "Generate orthomosaics, point clouds, elevation models and 3D outputs.",
//     ],
//     [
//       "04",
//       "Analysis & Delivery",
//       "Review corridor information and prepare maps, profiles and project deliverables.",
//     ],
//   ];

//   // Exactly four local project images
//   const projectImages = [
//     {
//       src: railwayImage,
//       title: "Railway Corridor Mapping",
//       desc: "Railway infrastructure and route visualization",
//       number: "01",
//     },
//     {
//       src: roadImage,
//       title: "Road Corridor Mapping",
//       desc: "Transportation networks and road infrastructure",
//       number: "02",
//     },
//     {
//       src: ecologicalCorridorImage,
//       title: "Ecological Connectivity",
//       desc: "Landscape and ecological corridor visualization",
//       number: "03",
//     },
//     {
//       src: powerlineImage,
//       title: "Powerline Mapping",
//       desc: "Electrical utility network documentation",
//       number: "04",
//     },
//   ];

//   return (
//     <main className="corridor-page">
//       <style>{`
//         .corridor-page {
//           font-family: Inter, Arial, sans-serif;
//           color: #183a50;
//           background: #ffffff;
//           overflow: hidden;
//           --corridor-blue: #1677d2;
//           --corridor-dark-blue: #0b3158;
//           --corridor-light-blue: #eaf4ff;
//           --corridor-text: #183a50;
//           --corridor-muted: #71838d;
//         }

//         .corridor-page * {
//           box-sizing: border-box;
//         }

//         .corridor-container {
//           width: min(1180px, 91%);
//           margin: auto;
//         }

//         /* HERO */

//         .corridor-hero {
//           min-height: 630px;
//           display: flex;
//           align-items: center;
//           position: relative;
//           isolation: isolate;
//           overflow: hidden;
//           color: #ffffff;
//           background: #0b3158;
//         }

//         .corridor-hero::before {
//           content: "";
//           position: absolute;
//           inset: 0;
//           z-index: -1;
//           background:
//             linear-gradient(
//               90deg,
//               rgba(5, 30, 57, .94) 0%,
//               rgba(5, 40, 76, .78) 48%,
//               rgba(5, 40, 76, .32) 100%
//             );
//         }

//         .corridor-hero-bg {
//           position: absolute;
//           inset: 0;
//           z-index: -2;
//           overflow: hidden;
//         }

//         .corridor-hero-bg img {
//           width: 100%;
//           height: 100%;
//           object-fit: cover;
//           object-position: center;
//           animation: corridorHeroZoom 18s ease-in-out infinite alternate;
//         }

//         @keyframes corridorHeroZoom {
//           from {
//             transform: scale(1);
//           }
//           to {
//             transform: scale(1.09);
//           }
//         }

//         .corridor-hero-content {
//           max-width: 720px;
//           padding: 100px 0;
//           position: relative;
//           z-index: 1;
//           animation: corridorFadeUp .9s ease both;
//         }

//         @keyframes corridorFadeUp {
//           from {
//             opacity: 0;
//             transform: translateY(25px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         .corridor-tag {
//           color: var(--corridor-blue);
//           font-size: 12px;
//           font-weight: 800;
//           letter-spacing: 2px;
//         }

//         .corridor-hero .corridor-tag {
//           color: #9bd2ff;
//         }

//         .corridor-hero h1 {
//           font-size: clamp(42px, 6vw, 72px);
//           line-height: 1.08;
//           letter-spacing: -2px;
//           margin: 22px 0;
//         }

//         .corridor-hero h1 span {
//           color: #8bcaff;
//           display: block;
//         }

//         .corridor-hero p {
//           color: #e1edf7;
//           font-size: 17px;
//           line-height: 1.8;
//           max-width: 620px;
//         }

//         .corridor-btn {
//           display: inline-flex;
//           align-items: center;
//           gap: 12px;
//           background: var(--corridor-blue);
//           color: #ffffff;
//           text-decoration: none;
//           padding: 14px 24px;
//           border-radius: 7px;
//           margin-top: 22px;
//           font-size: 13px;
//           font-weight: 800;
//           transition: .3s ease;
//           box-shadow: 0 8px 22px rgba(22, 119, 210, .2);
//         }

//         .corridor-btn:hover {
//           background: #0c5eae;
//           transform: translateY(-4px);
//           box-shadow: 0 12px 28px rgba(22, 119, 210, .35);
//         }

//         .corridor-btn span {
//           transition: transform .3s ease;
//         }

//         .corridor-btn:hover span {
//           transform: translateX(5px);
//         }

//         /* COMMON SECTIONS */

//         .corridor-section {
//           padding: 85px 0;
//         }

//         .corridor-heading {
//           text-align: center;
//           max-width: 720px;
//           margin: 0 auto 45px;
//         }

//         .corridor-heading small {
//           color: var(--corridor-blue);
//           font-weight: 800;
//           letter-spacing: 2px;
//         }

//         .corridor-heading h2 {
//           font-size: clamp(30px, 4vw, 43px);
//           margin: 14px 0;
//           color: var(--corridor-text);
//           letter-spacing: -1px;
//         }

//         .corridor-heading p {
//           font-size: 15px;
//           color: var(--corridor-muted);
//           line-height: 1.8;
//         }

//         /* APPLICATION CARDS */

//         .corridor-grid {
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//           gap: 20px;
//         }

//         .corridor-card {
//           padding: 27px;
//           border: 1px solid #e1eaf3;
//           background: linear-gradient(145deg, #ffffff, #f5f9fe);
//           border-radius: 13px;
//           transition: .35s ease;
//           position: relative;
//           overflow: hidden;
//         }

//         .corridor-card::before {
//           content: "";
//           position: absolute;
//           width: 4px;
//           height: 0;
//           left: 0;
//           top: 0;
//           background: var(--corridor-blue);
//           transition: height .35s ease;
//         }

//         .corridor-card:hover::before {
//           height: 100%;
//         }

//         .corridor-card:hover {
//           transform: translateY(-7px);
//           box-shadow: 0 16px 35px rgba(24, 58, 80, .10);
//           border-color: #a9d3f5;
//           background: #ffffff;
//         }

//         .corridor-icon {
//           width: 55px;
//           height: 55px;
//           display: grid;
//           place-items: center;
//           font-size: 28px;
//           border-radius: 12px;
//           background: var(--corridor-light-blue);
//           transition: .35s ease;
//         }

//         .corridor-card:hover .corridor-icon {
//           transform: rotate(-7deg) scale(1.08);
//           background: #d8ebff;
//         }

//         .corridor-card h3 {
//           font-size: 18px;
//           margin: 18px 0 10px;
//           color: var(--corridor-text);
//         }

//         .corridor-card p {
//           color: var(--corridor-muted);
//           font-size: 13px;
//           line-height: 1.8;
//           margin: 0;
//         }

//         /* FEATURE SECTION */

//         .corridor-feature {
//           display: grid;
//           grid-template-columns: .9fr 1.1fr;
//           gap: 45px;
//           align-items: center;
//           padding: 75px 0;
//         }

//         .corridor-feature h2 {
//           font-size: 38px;
//           line-height: 1.2;
//           margin: 14px 0;
//           color: var(--corridor-text);
//           letter-spacing: -1px;
//         }

//         .corridor-feature p {
//           color: var(--corridor-muted);
//           font-size: 14px;
//           line-height: 1.9;
//         }

//         /* FOUR IMAGE GALLERY */

//         .corridor-gallery {
//           min-height: 410px;
//           display: grid;
//           grid-template-columns: 1.15fr 1fr;
//           grid-template-rows: 1fr 1fr;
//           gap: 13px;
//           overflow: hidden;
//           border-radius: 16px;
//         }

//         .corridor-gallery-item {
//           position: relative;
//           overflow: hidden;
//           border-radius: 12px;
//           background: #eaf0f5;
//           isolation: isolate;
//           cursor: pointer;
//           box-shadow: 0 5px 18px rgba(15, 49, 80, .08);
//         }

//         .corridor-gallery-item:first-child {
//           grid-row: span 2;
//         }

//         .corridor-gallery-item::after {
//           content: "";
//           position: absolute;
//           inset: 0;
//           z-index: 1;
//           background: linear-gradient(
//             180deg,
//             transparent 35%,
//             rgba(5, 25, 45, .15) 55%,
//             rgba(5, 25, 45, .88) 100%
//           );
//           transition: .35s ease;
//         }

//         .corridor-gallery-item img {
//           width: 100%;
//           height: 100%;
//           min-height: 190px;
//           display: block;
//           object-fit: cover;
//           transition: transform .65s cubic-bezier(.2, .7, .2, 1);
//         }

//         .corridor-gallery-item:hover img {
//           transform: scale(1.1);
//         }

//         .corridor-gallery-item:hover::after {
//           background: linear-gradient(
//             180deg,
//             rgba(10, 80, 140, .05) 20%,
//             rgba(5, 25, 45, .9) 100%
//           );
//         }

//         .corridor-caption {
//           position: absolute;
//           left: 0;
//           right: 0;
//           bottom: 0;
//           z-index: 2;
//           padding: 25px 16px 15px;
//           color: #ffffff;
//           transform: translateY(5px);
//           transition: .35s ease;
//         }

//         .corridor-gallery-item:hover .corridor-caption {
//           transform: translateY(0);
//         }

//         .corridor-caption h4 {
//           margin: 0 0 5px;
//           font-size: 14px;
//           font-weight: 800;
//         }

//         .corridor-caption span {
//           font-size: 11px;
//           color: #dcebed;
//           line-height: 1.5;
//         }

//         .corridor-image-number {
//           position: absolute;
//           top: 13px;
//           left: 13px;
//           z-index: 2;
//           color: #ffffff;
//           background: rgba(8, 43, 76, .55);
//           border: 1px solid rgba(255, 255, 255, .35);
//           backdrop-filter: blur(8px);
//           padding: 7px 11px;
//           border-radius: 6px;
//           font-size: 10px;
//           font-weight: 800;
//           letter-spacing: 1px;
//         }

//         /* WORKFLOW */

//         .corridor-workflow {
//           background: linear-gradient(135deg, #f3f8fd, #eaf4ff);
//           padding: 75px 0;
//         }

//         .corridor-steps {
//           display: grid;
//           grid-template-columns: repeat(4, 1fr);
//           gap: 15px;
//         }

//         .corridor-step {
//           padding: 25px 20px;
//           background: rgba(255, 255, 255, .9);
//           border: 1px solid #e1eaf3;
//           border-radius: 11px;
//           transition: .3s ease;
//           position: relative;
//           overflow: hidden;
//         }

//         .corridor-step::after {
//           content: "";
//           position: absolute;
//           bottom: 0;
//           left: 0;
//           width: 0;
//           height: 3px;
//           background: var(--corridor-blue);
//           transition: width .4s ease;
//         }

//         .corridor-step:hover::after {
//           width: 100%;
//         }

//         .corridor-step:hover {
//           transform: translateY(-6px);
//           box-shadow: 0 13px 28px rgba(24, 58, 80, .09);
//         }

//         .corridor-step b {
//           color: var(--corridor-blue);
//           font-size: 25px;
//         }

//         .corridor-step h3 {
//           font-size: 16px;
//           margin: 14px 0 8px;
//           color: var(--corridor-text);
//         }

//         .corridor-step p {
//           font-size: 12px;
//           line-height: 1.7;
//           color: var(--corridor-muted);
//         }

//         /* OUTPUTS */

//         .corridor-outputs {
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//           gap: 12px;
//         }

//         .corridor-output {
//           padding: 18px;
//           border: 1px solid #e1eaf3;
//           background: #f5f9fe;
//           border-radius: 8px;
//           font-size: 13px;
//           font-weight: 700;
//           transition: .3s ease;
//         }

//         .corridor-output:hover {
//           background: #eaf4ff;
//           border-color: #9bcdf5;
//           transform: translateX(5px);
//         }

//         .corridor-output span {
//           color: var(--corridor-blue);
//           margin-right: 9px;
//           font-weight: 900;
//         }

//         /* RESPONSIVE */

//         @media(max-width: 850px) {
//           .corridor-grid {
//             grid-template-columns: repeat(2, 1fr);
//           }

//           .corridor-steps {
//             grid-template-columns: repeat(2, 1fr);
//           }

//           .corridor-feature {
//             grid-template-columns: 1fr;
//             gap: 30px;
//           }
//         }

//         @media(max-width: 600px) {
//           .corridor-hero {
//             min-height: 540px;
//           }

//           .corridor-hero-content {
//             padding: 75px 0;
//           }

//           .corridor-hero h1 {
//             letter-spacing: -1px;
//           }

//           .corridor-grid,
//           .corridor-feature,
//           .corridor-outputs {
//             grid-template-columns: 1fr;
//           }

//           .corridor-steps {
//             grid-template-columns: 1fr;
//           }

//           .corridor-section {
//             padding: 60px 0;
//           }

//           .corridor-feature h2 {
//             font-size: 30px;
//           }

//           .corridor-gallery {
//             min-height: 350px;
//             gap: 7px;
//           }

//           .corridor-gallery-item img {
//             min-height: 165px;
//           }

//           .corridor-caption {
//             padding: 20px 8px 9px;
//           }

//           .corridor-caption h4 {
//             font-size: 10px;
//           }

//           .corridor-caption span {
//             font-size: 8px;
//           }

//           .corridor-image-number {
//             top: 7px;
//             left: 7px;
//             padding: 5px 7px;
//             font-size: 8px;
//           }
//         }

//         @media(prefers-reduced-motion: reduce) {
//           .corridor-page *,
//           .corridor-page *::before,
//           .corridor-page *::after {
//             animation-duration: .01ms !important;
//             transition-duration: .01ms !important;
//           }
//         }
//       `}</style>

//       {/* HERO */}
//       <section className="corridor-hero">
//         <div className="corridor-hero-bg">
//           <img src={roadImage} alt="Road corridor aerial survey" />
//         </div>

//         <div className="corridor-container">
//           <div className="corridor-hero-content">
//             <div className="corridor-tag">
//               OQLO · CORRIDOR MAPPING
//             </div>

//             <h1>
//               Mapping Routes.
//               <span>Connecting Tomorrow.</span>
//             </h1>

//             <p>
//               Capture and visualize roads, railways, pipelines and utility
//               corridors through drone surveys and advanced geospatial mapping.
//             </p>

//             <a className="corridor-btn" href="#applications">
//               Explore Applications <span>→</span>
//             </a>
//           </div>
//         </div>
//       </section>

//       {/* APPLICATIONS */}
//       <section className="corridor-section" id="applications">
//         <div className="corridor-container">
//           <div className="corridor-heading">
//             <small>CORRIDOR MAPPING APPLICATIONS</small>
//             <h2>Visualize Every Route in Detail</h2>
//             <p>
//               Turn linear infrastructure survey information into detailed
//               spatial data for mapping, planning and project documentation.
//             </p>
//           </div>

//           <div className="corridor-grid">
//             {applications.map((item) => (
//               <article className="corridor-card" key={item.title}>
//                 <div className="corridor-icon">{item.icon}</div>
//                 <h3>{item.title}</h3>
//                 <p>{item.desc}</p>
//               </article>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* FEATURE + FOUR IMAGE GALLERY */}
//       <section className="corridor-container corridor-feature">
//         <div>
//           <div className="corridor-tag">
//             GEOSPATIAL CORRIDOR VISUALIZATION
//           </div>

//           <h2>
//             Transform Linear Infrastructure into Digital Data
//           </h2>

//           <p>
//             Drone surveys provide aerial imagery and spatial information along
//             roads, railways, pipelines and utility routes.
//           </p>

//           <p>
//             Processed outputs such as orthomosaics, point clouds, elevation
//             models and 3D visualizations help teams understand corridor
//             environments and document existing conditions.
//           </p>

//           <a className="corridor-btn" href="#outputs">
//             Explore Mapping Outputs <span>→</span>
//           </a>
//         </div>

//         <div className="corridor-gallery">
//           {projectImages.map((image) => (
//             <div className="corridor-gallery-item" key={image.number}>
//               <img
//                 src={image.src}
//                 alt={image.title}
//                 loading="lazy"
//               />

//               <div className="corridor-image-number">
//                 {image.number}
//               </div>

//               <div className="corridor-caption">
//                 <h4>{image.title}</h4>
//                 <span>{image.desc}</span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* WORKFLOW */}
//       <section className="corridor-workflow">
//         <div className="corridor-container">
//           <div className="corridor-heading">
//             <small>OQLO WORKFLOW</small>
//             <h2>From Route Survey to Geospatial Outputs</h2>
//             <p>
//               A systematic process for capturing, processing and analyzing
//               linear infrastructure data.
//             </p>
//           </div>

//           <div className="corridor-steps">
//             {workflow.map(([number, title, desc]) => (
//               <div className="corridor-step" key={number}>
//                 <b>{number}</b>
//                 <h3>{title}</h3>
//                 <p>{desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* OUTPUTS */}
//       <section className="corridor-section" id="outputs">
//         <div className="corridor-container">
//           <div className="corridor-heading">
//             <small>PROJECT DELIVERABLES</small>
//             <h2>Corridor Mapping Outputs</h2>
//             <p>
//               Geospatial deliverables for linear infrastructure visualization,
//               analysis and documentation.
//             </p>
//           </div>

//           <div className="corridor-outputs">
//             {outputs.map((item) => (
//               <div className="corridor-output" key={item}>
//                 <span>✓</span>
//                 {item}
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }







import React from "react";

// import railwayImage from "../../assets/images/railway.png";
// import roadImage from "../../assets/images/road.png";
import railwayImage from "../../assets/images/railway.svg";
import roadImage from "../../assets/images/road.svg";

export default function CorridorMapping() {
  const applications = [
    {
      icon: "🛣️",
      title: "Road Corridor Mapping",
      desc: "Capture road alignments, surrounding terrain and roadside features using drone-based aerial surveys.",
    },
    {
      icon: "🚆",
      title: "Railway Corridor Mapping",
      desc: "Visualize railway routes, adjacent land and infrastructure assets through geospatial survey data.",
    },
    {
      icon: "🛢️",
      title: "Pipeline Corridor Surveys",
      desc: "Map pipeline routes and surrounding terrain to support route documentation and spatial visualization.",
    },
    {
      icon: "⚡",
      title: "Powerline Corridor Mapping",
      desc: "Document electricity transmission corridors, utility routes and surrounding environments.",
    },
    {
      icon: "🌊",
      title: "Canal & Utility Mapping",
      desc: "Generate aerial mapping outputs for canals, drainage systems and utility infrastructure.",
    },
    {
      icon: "📐",
      title: "Terrain & Elevation Analysis",
      desc: "Use elevation models and contour information to understand terrain along linear infrastructure routes.",
    },
  ];

  const outputs = [
    "Corridor Orthomosaic Maps",
    "Linear Infrastructure Maps",
    "3D Point Cloud Data",
    "Digital Surface Models",
    "Digital Terrain Models",
    "Contour Maps",
    "Elevation Profiles",
    "Cross-section Information",
    "CAD-ready Survey Outputs",
  ];

  const workflow = [
    [
      "01",
      "Route Planning",
      "Define the survey corridor, route boundaries and required data coverage.",
    ],
    [
      "02",
      "Aerial Data Capture",
      "Collect overlapping drone images and spatial information along the corridor.",
    ],
    [
      "03",
      "Processing & Mapping",
      "Generate orthomosaics, point clouds, elevation models and 3D outputs.",
    ],
    [
      "04",
      "Analysis & Delivery",
      "Review corridor information and prepare maps, profiles and project deliverables.",
    ],
  ];

  // Only two local project images
  const projectImages = [
    {
      src: railwayImage,
      title: "Railway Corridor Mapping",
      desc: "Railway infrastructure and route visualization",
      number: "01",
    },
  ];

  return (
    <main className="corridor-page">
      <style>{`
        .corridor-page {
          font-family: Inter, Arial, sans-serif;
          color: #183a50;
          background: #ffffff;
          overflow: hidden;
          --corridor-blue: #1677d2;
          --corridor-dark-blue: #0b3158;
          --corridor-light-blue: #eaf4ff;
          --corridor-text: #183a50;
          --corridor-muted: #71838d;
        }

        .corridor-page * {
          box-sizing: border-box;
        }

        .corridor-container {
          width: min(1180px, 91%);
          margin: auto;
        }

        /* HERO */

        .corridor-hero {
          min-height: 630px;
          display: flex;
          align-items: center;
          position: relative;
          isolation: isolate;
          overflow: hidden;
          color: #ffffff;
          background: #0b3158;
        }

        .corridor-hero::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          background:
            linear-gradient(
              90deg,
              rgba(5, 30, 57, .94) 0%,
              rgba(5, 40, 76, .78) 48%,
              rgba(5, 40, 76, .32) 100%
            );
        }

        .corridor-hero-bg {
          position: absolute;
          inset: 0;
          z-index: -2;
          overflow: hidden;
        }

        .corridor-hero-bg img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          animation: corridorHeroZoom 18s ease-in-out infinite alternate;
        }

        @keyframes corridorHeroZoom {
          from {
            transform: scale(1);
          }
          to {
            transform: scale(1.09);
          }
        }

        .corridor-hero-content {
          max-width: 720px;
          padding: 100px 0;
          position: relative;
          z-index: 1;
          animation: corridorFadeUp .9s ease both;
        }

        @keyframes corridorFadeUp {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .corridor-tag {
          color: var(--corridor-blue);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .corridor-hero .corridor-tag {
          color: #9bd2ff;
        }

        .corridor-hero h1 {
          font-size: clamp(42px, 6vw, 72px);
          line-height: 1.08;
          letter-spacing: -2px;
          margin: 22px 0;
        }

        .corridor-hero h1 span {
          color: #8bcaff;
          display: block;
        }

        .corridor-hero p {
          color: #e1edf7;
          font-size: 17px;
          line-height: 1.8;
          max-width: 620px;
        }

        .corridor-btn {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          background: var(--corridor-blue);
          color: #ffffff;
          text-decoration: none;
          padding: 14px 24px;
          border-radius: 7px;
          margin-top: 22px;
          font-size: 13px;
          font-weight: 800;
          transition: .3s ease;
          box-shadow: 0 8px 22px rgba(22, 119, 210, .2);
        }

        .corridor-btn:hover {
          background: #0c5eae;
          transform: translateY(-4px);
          box-shadow: 0 12px 28px rgba(22, 119, 210, .35);
        }

        .corridor-btn span {
          transition: transform .3s ease;
        }

        .corridor-btn:hover span {
          transform: translateX(5px);
        }

        /* COMMON SECTIONS */

        .corridor-section {
          padding: 85px 0;
        }

        .corridor-heading {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 45px;
        }

        .corridor-heading small {
          color: var(--corridor-blue);
          font-weight: 800;
          letter-spacing: 2px;
        }

        .corridor-heading h2 {
          font-size: clamp(30px, 4vw, 43px);
          margin: 14px 0;
          color: var(--corridor-text);
          letter-spacing: -1px;
        }

        .corridor-heading p {
          font-size: 15px;
          color: var(--corridor-muted);
          line-height: 1.8;
        }

        /* APPLICATION CARDS */

        .corridor-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .corridor-card {
          padding: 27px;
          border: 1px solid #e1eaf3;
          background: linear-gradient(145deg, #ffffff, #f5f9fe);
          border-radius: 13px;
          transition: .35s ease;
          position: relative;
          overflow: hidden;
        }

        .corridor-card::before {
          content: "";
          position: absolute;
          width: 4px;
          height: 0;
          left: 0;
          top: 0;
          background: var(--corridor-blue);
          transition: height .35s ease;
        }

        .corridor-card:hover::before {
          height: 100%;
        }

        .corridor-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 16px 35px rgba(24, 58, 80, .10);
          border-color: #a9d3f5;
          background: #ffffff;
        }

        .corridor-icon {
          width: 55px;
          height: 55px;
          display: grid;
          place-items: center;
          font-size: 28px;
          border-radius: 12px;
          background: var(--corridor-light-blue);
          transition: .35s ease;
        }

        .corridor-card:hover .corridor-icon {
          transform: rotate(-7deg) scale(1.08);
          background: #d8ebff;
        }

        .corridor-card h3 {
          font-size: 18px;
          margin: 18px 0 10px;
          color: var(--corridor-text);
        }

        .corridor-card p {
          color: var(--corridor-muted);
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        /* FEATURE SECTION */

        .corridor-feature {
          display: grid;
          grid-template-columns: .9fr 1.1fr;
          gap: 45px;
          align-items: center;
          padding: 75px 0;
        }

        .corridor-feature h2 {
          font-size: 38px;
          line-height: 1.2;
          margin: 14px 0;
          color: var(--corridor-text);
          letter-spacing: -1px;
        }

        .corridor-feature p {
          color: var(--corridor-muted);
          font-size: 14px;
          line-height: 1.9;
        }

        /* SINGLE IMAGE GALLERY */

        .corridor-gallery {
          min-height: 410px;
          display: grid;
          grid-template-columns: 1fr;
          grid-template-rows: 1fr;
          gap: 13px;
          overflow: hidden;
          border-radius: 16px;
        }

        .corridor-gallery-item {
          position: relative;
          overflow: hidden;
          border-radius: 12px;
          background: #eaf0f5;
          isolation: isolate;
          cursor: pointer;
          box-shadow: 0 5px 18px rgba(15, 49, 80, .08);
        }

        .corridor-gallery-item::after {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(
            180deg,
            transparent 35%,
            rgba(5, 25, 45, .15) 55%,
            rgba(5, 25, 45, .88) 100%
          );
          transition: .35s ease;
        }

        .corridor-gallery-item img {
          width: 100%;
          height: 100%;
          min-height: 410px;
          display: block;
          object-fit: cover;
          transition: transform .65s cubic-bezier(.2, .7, .2, 1);
        }

        .corridor-gallery-item:hover img {
          transform: scale(1.1);
        }

        .corridor-gallery-item:hover::after {
          background: linear-gradient(
            180deg,
            rgba(10, 80, 140, .05) 20%,
            rgba(5, 25, 45, .9) 100%
          );
        }

        .corridor-caption {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 2;
          padding: 25px 16px 15px;
          color: #ffffff;
          transform: translateY(5px);
          transition: .35s ease;
        }

        .corridor-gallery-item:hover .corridor-caption {
          transform: translateY(0);
        }

        .corridor-caption h4 {
          margin: 0 0 5px;
          font-size: 14px;
          font-weight: 800;
        }

        .corridor-caption span {
          font-size: 11px;
          color: #dcebed;
          line-height: 1.5;
        }

        .corridor-image-number {
          position: absolute;
          top: 13px;
          left: 13px;
          z-index: 2;
          color: #ffffff;
          background: rgba(8, 43, 76, .55);
          border: 1px solid rgba(255, 255, 255, .35);
          backdrop-filter: blur(8px);
          padding: 7px 11px;
          border-radius: 6px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        /* WORKFLOW */

        .corridor-workflow {
          background: linear-gradient(135deg, #f3f8fd, #eaf4ff);
          padding: 75px 0;
        }

        .corridor-steps {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 15px;
        }

        .corridor-step {
          padding: 25px 20px;
          background: rgba(255, 255, 255, .9);
          border: 1px solid #e1eaf3;
          border-radius: 11px;
          transition: .3s ease;
          position: relative;
          overflow: hidden;
        }

        .corridor-step::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 3px;
          background: var(--corridor-blue);
          transition: width .4s ease;
        }

        .corridor-step:hover::after {
          width: 100%;
        }

        .corridor-step:hover {
          transform: translateY(-6px);
          box-shadow: 0 13px 28px rgba(24, 58, 80, .09);
        }

        .corridor-step b {
          color: var(--corridor-blue);
          font-size: 25px;
        }

        .corridor-step h3 {
          font-size: 16px;
          margin: 14px 0 8px;
          color: var(--corridor-text);
        }

        .corridor-step p {
          font-size: 12px;
          line-height: 1.7;
          color: var(--corridor-muted);
        }

        /* OUTPUTS */

        .corridor-outputs {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
        }

        .corridor-output {
          padding: 18px;
          border: 1px solid #e1eaf3;
          background: #f5f9fe;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 700;
          transition: .3s ease;
        }

        .corridor-output:hover {
          background: #eaf4ff;
          border-color: #9bcdf5;
          transform: translateX(5px);
        }

        .corridor-output span {
          color: var(--corridor-blue);
          margin-right: 9px;
          font-weight: 900;
        }

        /* RESPONSIVE */

        @media(max-width: 850px) {
          .corridor-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .corridor-steps {
            grid-template-columns: repeat(2, 1fr);
          }

          .corridor-feature {
            grid-template-columns: 1fr;
            gap: 30px;
          }
        }

        @media(max-width: 600px) {
          .corridor-hero {
            min-height: 540px;
          }

          .corridor-hero-content {
            padding: 75px 0;
          }

          .corridor-hero h1 {
            letter-spacing: -1px;
          }

          .corridor-grid,
          .corridor-feature,
          .corridor-outputs {
            grid-template-columns: 1fr;
          }

          .corridor-steps {
            grid-template-columns: 1fr;
          }

          .corridor-section {
            padding: 60px 0;
          }

          .corridor-feature h2 {
            font-size: 30px;
          }

          .corridor-gallery {
            min-height: 350px;
            gap: 7px;
          }

          .corridor-gallery-item img {
            min-height: 350px;
          }

          .corridor-caption {
            padding: 20px 8px 9px;
          }

          .corridor-caption h4 {
            font-size: 10px;
          }

          .corridor-caption span {
            font-size: 8px;
          }

          .corridor-image-number {
            top: 7px;
            left: 7px;
            padding: 5px 7px;
            font-size: 8px;
          }
        }

        @media(prefers-reduced-motion: reduce) {
          .corridor-page *,
          .corridor-page *::before,
          .corridor-page *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      {/* HERO - FIRST IMAGE: ROAD */}
      <section className="corridor-hero">
        <div className="corridor-hero-bg">
          <img src={roadImage} alt="Road corridor aerial survey" />
        </div>

        <div className="corridor-container">
          <div className="corridor-hero-content">
            <div className="corridor-tag">
              OQLO · CORRIDOR MAPPING
            </div>

            <h1>
              Mapping Routes.
              <span>Connecting Tomorrow.</span>
            </h1>

            <p>
              Capture and visualize roads, railways, pipelines and utility
              corridors through drone surveys and advanced geospatial mapping.
            </p>

            <a className="corridor-btn" href="#applications">
              Explore Applications <span>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* APPLICATIONS */}
      <section className="corridor-section" id="applications">
        <div className="corridor-container">
          <div className="corridor-heading">
            <small>CORRIDOR MAPPING APPLICATIONS</small>
            <h2>Visualize Every Route in Detail</h2>
            <p>
              Turn linear infrastructure survey information into detailed
              spatial data for mapping, planning and project documentation.
            </p>
          </div>

          <div className="corridor-grid">
            {applications.map((item) => (
              <article className="corridor-card" key={item.title}>
                <div className="corridor-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURE + SECOND IMAGE: RAILWAY */}
      <section className="corridor-container corridor-feature">
        <div>
          <div className="corridor-tag">
            GEOSPATIAL CORRIDOR VISUALIZATION
          </div>

          <h2>
            Transform Linear Infrastructure into Digital Data
          </h2>

          <p>
            Drone surveys provide aerial imagery and spatial information along
            roads, railways, pipelines and utility routes.
          </p>

          <p>
            Processed outputs such as orthomosaics, point clouds, elevation
            models and 3D visualizations help teams understand corridor
            environments and document existing conditions.
          </p>

          <a className="corridor-btn" href="#outputs">
            Explore Mapping Outputs <span>→</span>
          </a>
        </div>

        <div className="corridor-gallery">
          {projectImages.map((image) => (
            <div className="corridor-gallery-item" key={image.number}>
              <img
                src={image.src}
                alt={image.title}
                loading="lazy"
              />

              <div className="corridor-image-number">
                {image.number}
              </div>

              <div className="corridor-caption">
                <h4>{image.title}</h4>
                <span>{image.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="corridor-workflow">
        <div className="corridor-container">
          <div className="corridor-heading">
            <small>OQLO WORKFLOW</small>
            <h2>From Route Survey to Geospatial Outputs</h2>
            <p>
              A systematic process for capturing, processing and analyzing
              linear infrastructure data.
            </p>
          </div>

          <div className="corridor-steps">
            {workflow.map(([number, title, desc]) => (
              <div className="corridor-step" key={number}>
                <b>{number}</b>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUTPUTS */}
      <section className="corridor-section" id="outputs">
        <div className="corridor-container">
          <div className="corridor-heading">
            <small>PROJECT DELIVERABLES</small>
            <h2>Corridor Mapping Outputs</h2>
            <p>
              Geospatial deliverables for linear infrastructure visualization,
              analysis and documentation.
            </p>
          </div>

          <div className="corridor-outputs">
            {outputs.map((item) => (
              <div className="corridor-output" key={item}>
                <span>✓</span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

