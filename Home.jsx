
import React from "react";
import "@google/model-viewer";
import {
  faBolt,
  faCoins,
  faBullseye,
  faCube,
  faLayerGroup,
  faChartLine,
  faCheck,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Home() {
  const [modelError, setModelError] = React.useState(false);

  const workflow = [
    {
      number: "01 · CAPTURE",
      title: "Data Acquisition",
      description:
        "Capture aerial images and spatial information using drone platforms and survey equipment.",
      image:
        "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=1000&q=85",
      alt: "Drone data acquisition",
    },
    {
      number: "02 · PROCESS",
      title: "Data Processing & Analysis",
      description:
        "Process captured information into orthomosaics, point clouds, 3D meshes and digital representations.",
      image:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=85",
      alt: "Digital data processing",
    },
    {
      number: "03 · DELIVER",
      title: "Reporting & Delivery",
      description:
        "Deliver useful survey outputs, measurements, visual reports and project information.",
      image:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=85",
      alt: "Project reports and analysis",
    },
  ];

  const strengths = [
    {
      icon: faBolt,
      title: "Efficient Workflows",
      description:
        "Structured survey workflows designed to support efficient project execution.",
    },
    {
      icon: faCoins,
      title: "Cost Efficiency",
      description:
        "Drone technology can reduce field effort and support cost-effective surveying.",
    },
    {
      icon: faBullseye,
      title: "Precision Mapping",
      description:
        "Capture detailed spatial information for mapping and project analysis.",
    },
    {
      icon: faCube,
      title: "3D Model Creation",
      description:
        "Convert real-world survey data into interactive 3D models and digital twins.",
    },
    {
      icon: faLayerGroup,
      title: "Spatial Data Integration",
      description:
        "Work with compatible spatial data formats and project workflows.",
    },
    {
      icon: faChartLine,
      title: "Measurement & Analysis",
      description:
        "Use survey outputs to support measurements, visualization and reporting.",
    },
  ];

  return (
    <>
      <style>{`
        .oqlo-home {
          --blue:#1976d3;
          --blue-dark:#125bb0;
          --orange:#ff963d;
          --green:#36b98a;
          --ink:#17243b;
          --muted:#687991;
          --light-blue:#f0f6ff;
          --border:#e8eef6;
          font-family:"DM Sans",sans-serif;
          color:var(--ink);
          background:#fff;
          overflow:hidden;
        }
        .oqlo-home * {box-sizing:border-box;}
        .oqlo-home a {color:inherit;text-decoration:none;}
        .oqlo-home img {display:block;max-width:100%;}
        .oqlo-home .hero-model {
          width:100%;height:calc(100svh - 76px);
          min-height:620px;position:relative;overflow:hidden;
          background:#eaf3ff;isolation:isolate;
        }
        .oqlo-home model-viewer {
          position:absolute;inset:0;width:100%;height:100%;
          display:block;background:transparent;
          --poster-color:transparent;
          --progress-bar-color:var(--blue);
          --progress-mask:transparent;
        }
        .oqlo-home .hero-overlay {
          position:absolute;z-index:2;top:0;left:0;width:100%;
          padding:55px 7% 35px;pointer-events:none;
          background:linear-gradient(180deg,rgba(255,255,255,.97) 0%,
          rgba(255,255,255,.90) 65%,rgba(255,255,255,0) 100%);
        }
        .oqlo-home .hero-content {
          max-width:1050px;margin:auto;text-align:center;
          pointer-events:auto;
        }
        .oqlo-home .eyebrow {
          display:inline-flex;align-items:center;gap:9px;
          padding:9px 17px;margin-bottom:20px;
          border:1px solid #dce9fb;border-radius:30px;
          background:white;color:var(--blue);
          font-size:11px;font-weight:800;letter-spacing:1.5px;
        }
        .oqlo-home .eyebrow-dot {
          width:8px;height:8px;border-radius:50%;
          background:var(--green);
        }
        .oqlo-home .hero-content h1 {
          max-width:950px;margin:0 auto 17px;
          font-family:"Manrope",sans-serif;
          font-size:clamp(35px,5vw,65px);
          font-weight:800;line-height:1.12;
          letter-spacing:-2px;color:var(--ink);
        }
        .oqlo-home .gradient-text {
          background:linear-gradient(95deg,#1976d3,#ff963d);
          -webkit-background-clip:text;background-clip:text;
          color:transparent;
        }
        .oqlo-home .hero-description {
          max-width:850px;margin:auto;color:#52627a;
          font-size:15px;line-height:1.8;
        }
        .oqlo-home .hero-actions {
          display:flex;justify-content:center;align-items:center;
          gap:15px;flex-wrap:wrap;margin-top:23px;
        }
        .oqlo-home .hero-primary {
          display:inline-flex;align-items:center;justify-content:center;
          padding:14px 24px;border-radius:30px;color:white;
          background:linear-gradient(110deg,var(--blue),#568ee8);
          font-size:13px;font-weight:800;
          box-shadow:0 8px 22px rgba(25,118,211,.2);
          transition:.25s ease;
        }
        .oqlo-home .hero-primary:hover {
          transform:translateY(-3px);
          background:linear-gradient(110deg,var(--blue-dark),var(--blue));
        }
        .oqlo-home .hero-secondary {
          display:inline-flex;align-items:center;justify-content:center;
          padding:13px 24px;border:1px solid #d8e3f1;
          border-radius:30px;color:#42536e;background:white;
          font-size:13px;font-weight:800;transition:.25s;
        }
        .oqlo-home .hero-secondary:hover {
          border-color:var(--blue);color:var(--blue);
          transform:translateY(-3px);
        }
          
        .oqlo-home .model-controls-hint {
          position:absolute;z-index:3;bottom:22px;left:50%;
          transform:translateX(-50%);padding:11px 20px;
          border:1px solid #e3eaf4;border-radius:30px;
          background:rgba(255,255,255,.92);color:#586b84;
          font-size:11px;font-weight:700;white-space:nowrap;
          box-shadow:0 5px 20px rgba(30,60,100,.07);
          pointer-events:none;
        }
        .oqlo-home .model-error {
          position:absolute;z-index:4;bottom:65px;left:50%;
          transform:translateX(-50%);padding:12px 18px;
          border-radius:10px;background:white;color:#b42318;
          font-size:12px;text-align:center;max-width:90%;
        }
        .oqlo-home .trusted {
          padding:30px 7%;border-top:1px solid var(--border);
          border-bottom:1px solid var(--border);background:white;
        }
        .oqlo-home .trusted-inner {
          max-width:1250px;margin:auto;display:flex;
          justify-content:space-between;align-items:center;
          gap:25px;flex-wrap:wrap;
        }
        .oqlo-home .trusted-label {
          color:#9aa6b7;font-size:10px;font-weight:800;
          letter-spacing:1.5px;
        }
        .oqlo-home .trusted-items {
          display:flex;justify-content:space-around;
          align-items:center;flex:1;flex-wrap:wrap;gap:25px;
        }
        .oqlo-home .trusted-items span {
          color:#718098;font-family:"Manrope",sans-serif;
          font-size:14px;font-weight:800;
        }
        .oqlo-home .section {padding:90px 7%;}
        .oqlo-home .section-inner {max-width:1250px;margin:auto;}
        .oqlo-home .section-heading {
          max-width:750px;margin:0 auto 48px;text-align:center;
        }
        .oqlo-home .section-tag {
          color:var(--blue);font-size:11px;font-weight:800;
          letter-spacing:1.7px;margin-bottom:13px;
        }
        .oqlo-home .section-heading h2 {
          font-family:"Manrope",sans-serif;
          font-size:clamp(29px,4vw,45px);
          line-height:1.2;letter-spacing:-1.5px;margin-bottom:15px;
        }
        .oqlo-home .section-heading p {
          color:var(--muted);font-size:14px;line-height:1.8;
        }
        .oqlo-home .survey-grid {
          display:grid;grid-template-columns:1fr 1fr;
          gap:65px;align-items:center;
        }
        .oqlo-home .survey-image {
          height:430px;overflow:hidden;border-radius:22px;
          background:var(--light-blue);
        }
        .oqlo-home .survey-image img {
          width:100%;height:100%;object-fit:cover;
        }
        .oqlo-home .survey-copy h2 {
          font-family:"Manrope",sans-serif;
          font-size:clamp(30px,3.5vw,43px);
          line-height:1.2;margin-bottom:20px;
        }
        .oqlo-home .survey-copy p {
          color:var(--muted);font-size:14px;
          line-height:1.9;margin-bottom:16px;
        }
        .oqlo-home .survey-points {
          display:grid;grid-template-columns:1fr 1fr;
          gap:15px;margin-top:25px;
        }
        .oqlo-home .survey-point {
          display:flex;align-items:center;gap:9px;
          color:#52627a;font-size:12px;font-weight:700;
        }
        .oqlo-home .check-icon {
          width:23px;height:23px;display:grid;place-items:center;
          border-radius:50%;color:var(--green);background:#eaf9f2;
          flex-shrink:0;
        }
        .oqlo-home .workflow-section {background:#f6f9ff;}
        .oqlo-home .workflow-grid {
          display:grid;grid-template-columns:repeat(3,1fr);gap:23px;
        }
        .oqlo-home .workflow-card {
          padding:17px;border:1px solid var(--border);
          border-radius:19px;background:white;transition:.25s;
        }
        .oqlo-home .workflow-card:hover {
          transform:translateY(-6px);
          box-shadow:0 15px 35px rgba(40,80,140,.09);
        }
        .oqlo-home .workflow-image {
          height:220px;overflow:hidden;border-radius:13px;
          margin-bottom:20px;background:var(--light-blue);
        }
        .oqlo-home .workflow-image img {
          width:100%;height:100%;object-fit:cover;
          transition:transform .4s;
        }
        .oqlo-home .workflow-card:hover .workflow-image img {
          transform:scale(1.05);
        }
        .oqlo-home .workflow-number {
          color:var(--blue);font-size:10px;font-weight:800;
          letter-spacing:1.4px;margin-bottom:9px;
        }
        .oqlo-home .workflow-card h3 {
          font-family:"Manrope",sans-serif;font-size:18px;
          margin-bottom:10px;
        }
        .oqlo-home .workflow-card p {
          color:var(--muted);font-size:12px;line-height:1.8;
        }
        .oqlo-home .strengths-grid {
          display:grid;grid-template-columns:repeat(3,1fr);gap:18px;
        }
        .oqlo-home .strength-card {
          padding:25px;border:1px solid var(--border);
          border-radius:17px;background:white;transition:.25s;
        }
        .oqlo-home .strength-card:hover {
          transform:translateY(-5px);
          box-shadow:0 12px 30px rgba(40,80,140,.08);
        }
        .oqlo-home .strength-icon {
          width:44px;height:44px;display:grid;place-items:center;
          border-radius:13px;color:var(--blue);
          background:var(--light-blue);font-size:20px;margin-bottom:17px;
        }
        .oqlo-home .strength-card h3 {
          font-family:"Manrope",sans-serif;font-size:16px;
          margin-bottom:10px;
        }
        .oqlo-home .strength-card p {
          color:var(--muted);font-size:12px;line-height:1.8;
        }
        .oqlo-home .contact-button {margin-top:23px;}
        @media(max-width:900px) {
          .oqlo-home .survey-grid {gap:35px;}
        }
        @media(max-width:760px) {
          .oqlo-home .hero-model {
            height:calc(100svh - 68px);min-height:650px;
          }
          .oqlo-home .hero-overlay {padding:42px 5% 25px;}
          .oqlo-home .hero-content h1 {letter-spacing:-1.5px;}
          .oqlo-home .hero-description {font-size:13px;}
          .oqlo-home .trusted-inner {
            flex-direction:column;text-align:center;
          }
          .oqlo-home .survey-grid {grid-template-columns:1fr;}
          .oqlo-home .survey-image {height:310px;}
          .oqlo-home .workflow-grid {grid-template-columns:1fr;}
          .oqlo-home .workflow-image {height:240px;}
          .oqlo-home .strengths-grid {grid-template-columns:1fr 1fr;}
        }
        @media(max-width:480px) {
          .oqlo-home .hero-model {min-height:700px;}
          .oqlo-home .hero-content h1 {font-size:36px;}
          .oqlo-home .hero-description {font-size:12px;}
          .oqlo-home .hero-actions {flex-direction:column;}
          .oqlo-home .hero-primary,
          .oqlo-home .hero-secondary {
            width:100%;max-width:280px;
          }
          .oqlo-home .model-controls-hint {
            font-size:9px;bottom:13px;
          }
          .oqlo-home .survey-points {grid-template-columns:1fr;}
          .oqlo-home .strengths-grid {grid-template-columns:1fr;}
        }
      `}</style>

      <div className="oqlo-home">

        {/* FULL-SCREEN 3D HERO */}
        <section className="hero-model" id="home">

          <model-viewer
            id="heroModel"
            src="https://raw.githubusercontent.com/studio-public-demos/bim-cloud-pipeline-showcase/main/assets/outputs/sample-model.glb"
            alt="Interactive architectural building digital twin model"
            camera-controls
            touch-action="pan-y"
            interaction-prompt="auto"
            auto-rotate
            auto-rotate-delay="2000"
            rotation-per-second="10deg"
            shadow-intensity="1"
            exposure="1.15"
            environment-image="neutral"
            camera-orbit="35deg 70deg auto"
            min-camera-orbit="auto 10deg auto"
            max-camera-orbit="auto 170deg auto"
            loading="eager"
            reveal="auto"
            ar
            ar-modes="webxr scene-viewer quick-look"
            onLoad={() => {
              console.log("OQLO.AI 3D model loaded successfully.");
              setModelError(false);
            }}
            onError={() => {
              console.error("3D model failed to load. Check the GLB URL.");
              setModelError(true);
            }}
          />

          <div className="hero-overlay">
            <div className="hero-content">

              <div className="eyebrow">
                <span className="eyebrow-dot"></span>
                3D · GIS · DIGITAL TWINS
              </div>

              <h1>
                The Next Generation<br />
                <span className="gradient-text">Digital-Twin</span> Platform
              </h1>

              <p className="hero-description">
                Transform your project data into accurate digital representations.
                We combine drone surveying, photogrammetry, LiDAR and advanced
                3D mapping to create detailed digital twins for smarter
                visualization, measurement and analysis.
              </p>

              <div className="hero-actions">
                <a href="#contact" className="hero-primary">
                  Get Free Demo →
                </a>
                <a href="#workflow" className="hero-secondary">
                  Explore Our Workflow
                </a>
              </div>

            </div>
          </div>

          <div className="model-controls-hint">
            DRAG TO ROTATE · SCROLL TO ZOOM · EXPLORE IN 3D
          </div>

          {modelError && (
            <div className="model-error">
              The 3D model could not be loaded. Please check your internet
              connection or model URL.
            </div>
          )}

        </section>

        {/* TECHNOLOGIES */}
        <section className="trusted">
          <div className="trusted-inner">
            <div className="trusted-label">OUR TECHNOLOGIES</div>

            <div className="trusted-items">
              <span>Drone Survey</span>
              <span>GIS Mapping</span>
              <span>LiDAR</span>
              <span>Photogrammetry</span>
              <span>Digital Twin</span>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="section" id="services">
          <div className="section-inner survey-grid">

            <div className="survey-image">
              <img
                src="https://images.unsplash.com/photo-1506947411487-a56738267384?auto=format&fit=crop&w=1200&q=85"
                alt="Drone flying for aerial surveying"
                loading="lazy"
              />
            </div>

            <div className="survey-copy">
              <div className="section-tag">OUR SERVICES</div>

              <h2>Drone Survey & 3D Mapping</h2>

              <p>
                OQLO.AI provides drone survey and mapping solutions to
                capture detailed aerial imagery and spatial information.
                Our workflows support project visualization, inspection
                and digital twin development.
              </p>

              <p>
                We combine drone-based data capture, photogrammetry and
                LiDAR technologies to help transform real-world locations
                into useful digital representations.
              </p>

              <div className="survey-points">
                {[
                  "RGB Drone Survey",
                  "LiDAR Data Capture",
                  "3D Model Creation",
                  "Spatial Data Analysis",
                ].map((item) => (
                  <div className="survey-point" key={item}>
                    <span className="check-icon">
                      <FontAwesomeIcon icon={faCheck} />
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* WORKFLOW */}
        <section className="section workflow-section" id="workflow">
          <div className="section-inner">

            <div className="section-heading">
              <div className="section-tag">HOW WE WORK</div>
              <h2>Our Workflow</h2>
              <p>
                From data acquisition to processing and final delivery,
                we transform survey information into meaningful digital outputs.
              </p>
            </div>

            <div className="workflow-grid">
              {workflow.map((item) => (
                <article className="workflow-card" key={item.number}>
                  <div className="workflow-image">
                    <img src={item.image} alt={item.alt} loading="lazy" />
                  </div>
                  <div className="workflow-number">{item.number}</div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>

          </div>
        </section>

        {/* CORE STRENGTHS */}
        <section className="section" id="strengths">
          <div className="section-inner">

            <div className="section-heading">
              <div className="section-tag">WHY CHOOSE US</div>
              <h2>Our Core Capabilities</h2>
              <p>
                Advanced geospatial technologies and digital workflows
                for better project visualization and analysis.
              </p>
            </div>

            <div className="strengths-grid">
              {strengths.map((item) => (
                <article className="strength-card" key={item.title}>
                  <div className="strength-icon">
                    <FontAwesomeIcon icon={item.icon} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>

          </div>
        </section>

        {/* ABOUT */}
        <section className="section workflow-section" id="about">
          <div className="section-inner section-heading">
            <div className="section-tag">ABOUT OQLO.AI</div>
            <h2>Turning Real-World Data into Digital Intelligence</h2>
            <p>
              OQLO.AI focuses on drone surveying, geospatial data,
              3D mapping and digital twin solutions. By combining
              advanced data capture and processing workflows, we help
              make complex project information easier to visualize
              and understand.
            </p>
          </div>
        </section>

        {/* CONTACT */}
        <section className="section" id="contact">
          <div className="section-inner">
            <div className="section-heading">
              <div className="section-tag">GET IN TOUCH</div>
              <h2>Let's Build Your Digital Twin</h2>
              <p>
                Have a drone survey, 3D mapping or digital twin project?
                Contact our team to discuss your requirements.
              </p>

              <div className="hero-actions contact-button">
                <a href="mailto:info@oqlo.ai" className="hero-primary">
                  Contact Us →
                </a>
              </div>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}













// function Home() {
//   return (
//     <>
//       {/* HERO SECTION */}

//       <section className="hero" id="home">
//         <div className="hero-content">

//           <span className="tag">
//             3D · GIS · DIGITAL TWINS
//           </span>

//           <h1>
//             The Next Generation
//             <br />
//             <span>Digital-Twin Platform</span>
//           </h1>

//           <p>
//             Transform your project data into accurate digital
//             representations. We combine drone surveying,
//             photogrammetry, LiDAR and advanced 3D mapping
//             to create detailed digital twins.
//           </p>

//           <div className="hero-buttons">
//             <a href="/contact" className="primary-button">
//               Get Free Demo →
//             </a>

//             <a href="/Procedure" className="secondary-button">
//               Explore Our Process
//             </a>
//           </div>

//         </div>

//         <div className="hero-model">
//           <model-viewer
//             src="https://raw.githubusercontent.com/studio-public-demos/bim-cloud-pipeline-showcase/main/assets/outputs/sample-model.glb"
//             alt="3D Building Digital Twin"
//             camera-controls
//             auto-rotate
//             shadow-intensity="1"
//             exposure="1.15"
//           />
//         </div>
//       </section>

//       {/* TECHNOLOGIES */}

//       <section className="technologies">
//         <h3>OUR TECHNOLOGIES</h3>

//         <div className="technology-list">
//           <span>Drone Survey</span>
//           <span>GIS Mapping</span>
//           <span>LiDAR</span>
//           <span>Photogrammetry</span>
//           <span>Digital Twin</span>
//         </div>
//       </section>

//       {/* SERVICES PREVIEW */}

//       <section className="content-section">
//         <div className="section-heading">
//           <span>OUR SERVICES</span>
//           <h2>Drone Survey & 3D Mapping</h2>
//           <p>
//             Capture high-resolution aerial imagery and
//             precise spatial information using advanced
//             drone and LiDAR technologies.
//           </p>
//           <a href="/services" className="text-link">
//             Explore Services →
//           </a>
//         </div>
//       </section>

//       {/* WORKFLOW PREVIEW */}

//       <section className="content-section light-section">
//         <div className="section-heading">
//           <span>HOW WE WORK</span>
//           <h2>Our Workflow</h2>
//         </div>

//         <div className="card-grid">
//           <article className="info-card">
//             <h3>01. Data Capture</h3>
//             <p>
//               Capture aerial images and spatial data
//               using drone platforms.
//             </p>
//           </article>

//           <article className="info-card">
//             <h3>02. Process & Analyze</h3>
//             <p>
//               Generate orthomosaics, point clouds
//               and detailed 3D models.
//             </p>
//           </article>

//           <article className="info-card">
//             <h3>03. Report Generation</h3>
//             <p>
//               Deliver measurements, reports
//               and digital twin outputs.
//             </p>
//           </article>
//         </div>
//       </section>

//       {/* CORE STRENGTHS PREVIEW */}

//       <section className="content-section">
//         <div className="section-heading">
//           <span>WHY CHOOSE US</span>
//           <h2>Our Core Strengths</h2>
//         </div>

//         <div className="card-grid">
//           {[
//             "Swift Turnaround",
//             "Cost Efficiency",
//             "Precision Engineering",
//             "Seamless Integration",
//             "AI-Driven Efficiency",
//             "Multi-Format Reporting"
//           ].map((item) => (
//             <article className="info-card" key={item}>
//               <h3>{item}</h3>
//               <p>
//                 Advanced geospatial technologies
//                 for smarter project execution.
//               </p>
//             </article>
//           ))}
//         </div>

//         <div className="center-button">
//           <a href="/about" className="primary-button">
//             Discover OQLO.AI →
//           </a>
//         </div>
//       </section>
//     </>
//   );
// }

// export default Home;
