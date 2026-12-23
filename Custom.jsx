
// function Custom() {
//   return (
//     <div>
//       <h1>Welcome to Custom Services Page</h1>
//     </div>
//   );
// }
// export default Custom;

 



import React from "react";
// import custom from "../../assets/images/custom1.png";
// import custom from "../../assets/images/custom.png";
import custom from "../../assets/images/custom.svg";

function Custom() {
  const features = [
    {
      number: "01",
      icon: "🌐",
      title: "Tailored Geospatial Solutions",
      description:
        "OQLO delivers tailored spatial data solutions, from 2D mapping to AI-powered analytics, for businesses and governments. Our precision-driven approach enhances efficiency, decision-making, and project execution."
    },
    {
      number: "02",
      icon: "🧭",
      title: "Consultation & Requirement Analysis",
      description:
        "We start with a detailed consultation to define scope, data needs (2D, 3D), and goals. By aligning technology with client workflows, we ensure seamless geospatial integration and optimized productivity."
    },
    {
      number: "03",
      icon: "⚙️",
      title: "Custom Platform Development",
      description:
        "OQLO develops custom geospatial platforms using drone surveys, LiDAR, and AI analytics. We offer cloud hosting for scalability, on-premise for security, and hybrid solutions for flexibility."
    },
    {
      number: "04",
      icon: "📍",
      title: "Interactive Survey Markers & Data Access",
      description:
        "OQLO enables interactive 3D point cloud visualization, letting users click on survey markers to view owner details, square footage, and total area. This ensures quick access to accurate survey data for better efficiency and decision-making."
    },
    {
      number: "05",
      icon: "🔗",
      title: "Seamless Data Integration",
      description:
        "OQLO simplifies spatial data integration, enabling real-time access to land survey details, geospatial insights, and seamless collaboration. Our platform ensures accuracy, efficiency, and easy data management across industries."
    },
    {
      number: "06",
      icon: "🏗️",
      title: "Industry-Specific Applications",
      description:
        "OQLO delivers geospatial solutions for construction, mining, agriculture, and urban planning, enabling precise land assessment and resource mapping. Our advanced mapping technology enhances efficiency with data-driven insights."
    }
  ];

  const industries = [
    { icon: "🏗️", name: "Construction" },
    { icon: "⛏️", name: "Mining" },
    { icon: "🌱", name: "Agriculture" },
    { icon: "🏙️", name: "Urban Planning" }
  ];

  return (
    <main className="oqlo-custom-page">
      <style>{`
        .oqlo-custom-page {
          --custom-blue: #1769aa;
          --custom-dark: #ffffff;
          --custom-light-blue: #eaf4fc;
          --custom-text: #263b50;
          --custom-muted: #718096;
          --custom-line: #e5edf5;

          font-family: Inter, Arial, sans-serif;
          color: var(--custom-text);
          background: #ffffff;
          overflow: hidden;
        }

        .oqlo-custom-page * {
          box-sizing: border-box;
        }

        .custom-container {
          width: min(1180px, 90%);
          margin: 0 auto;
        }

        /* HERO SECTION */

        .custom-hero {
          position: relative;
          padding: 95px 0 80px;
          background:
            radial-gradient(
              circle at 80% 25%,
              rgba(61,155,233,.25),
              transparent 30%
            ),
            linear-gradient(
              125deg,
              #081a2d,
              #102e4d 70%,
              #143d61
            );
          color: white;
        }

        .custom-hero-grid {
          display: grid;
          grid-template-columns: 1.05fr .95fr;
          align-items: center;
          gap: 55px;
        }

        .custom-label {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 9px 15px;
          border-radius: 30px;
          background: #e4f1fc;
          color: var(--custom-blue);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          margin-bottom: 24px;
        }

        .custom-label:before {
          content: "";
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--custom-blue);
        }

        .custom-hero h1 {
          max-width: 650px;
          margin: 0 0 22px;
          color: var(--custom-dark);
          font-size: clamp(39px, 5vw, 65px);
          line-height: 1.08;
          letter-spacing: -2.5px;
          font-weight: 800;
        }

        .custom-hero h1 span {
          color: var(--custom-blue);
        }

        .custom-hero-copy {
          max-width: 570px;
          color: var(--custom-muted);
          font-size: 16px;
          line-height: 1.9;
          margin: 0 0 30px;
        }

        /* BUTTON */

        .custom-primary-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 15px 23px;
          border-radius: 7px;
          background: var(--custom-blue);
          color: #ffffff;
          text-decoration: none;
          font-size: 13px;
          font-weight: 800;
          box-shadow: 0 9px 22px rgba(23,105,170,.18);
          transition: .25s ease;
        }

        .custom-primary-btn:hover {
          background: var(--custom-dark);
          color: var(--custom-blue);
          transform: translateY(-3px);
        }

        .custom-primary-btn span {
          font-size: 18px;
        }

        /* IMAGE PREVIEW */

        .custom-preview-wrap {
          position: relative;
          padding: 18px;
          border: 1px solid #e3edf6;
          border-radius: 11px;
          background: #173d5d;
          box-shadow: 0 25px 70px rgba(35,83,125,.12);
        }

        .custom-preview-wrap:before {
          content: "";
          position: absolute;
          width: 100px;
          height: 100px;
          right: -25px;
          top: -25px;
          border-radius: 11px;
          background: #ffffff;
          opacity: 0.42;
          z-index: 0;
        }

        .custom-preview-image {
          position: relative;
          z-index: 1;
          display: block;
          width: 100%;
          height: auto;
          min-height: 260px;
          object-fit: cover;
          border-radius: 13px;
          background: #e8f0f7;
        }

        .custom-preview-caption {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          padding: 17px 5px 2px;
          color: var(--custom-dark);
          font-size: 13px;
          font-weight: 800;
        }

        .custom-preview-caption span:last-child {
          color: var(--custom-muted);
          font-size: 11px;
          font-weight: 600;
        }

        /* INTRO SECTION */

        .custom-intro {
          padding: 80px 0 30px;
          text-align: center;
        }

        .custom-kicker {
          color: var(--custom-blue);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 13px;
        }

        .custom-intro h2,
        .custom-features-heading h2 {
          color: var(--custom-text);
          font-size: clamp(29px, 4vw, 43px);
          line-height: 1.2;
          letter-spacing: -1.2px;
          margin: 0 0 16px;
        }

        .custom-intro p {
          max-width: 700px;
          margin: 0 auto;
          color: var(--custom-muted);
          font-size: 15px;
          line-height: 1.8;
        }

        /* APPROACH SECTION */

        .custom-approach {
          padding: 15px 0 55px;
        }

        .custom-approach-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .custom-approach-item {
          position: relative;
          padding: 28px 25px;
          border: 1px solid var(--custom-line);
          border-radius: 14px;
          background: #ffffff;
          text-align: center;
          transition: .3s ease;
          overflow: hidden;
        }

        .custom-approach-item::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 0;
          height: 3px;
          background: var(--custom-blue);
          border-radius: 14px 14px 0 0;
          transition: width .4s ease;
          z-index: 2;
        }

        .custom-approach-item:hover::before {
          width: 100%;
        }

        .custom-approach-item:after {
          content: "";
          position: absolute;
          width: 100px;
          height: 100px;
          right: -45px;
          bottom: -50px;
          border-radius: 50%;
          background: #edf6fd;
          transition: .3s ease;
        }

        .custom-approach-item:hover {
          transform: translateY(-7px);
          border-color: #b9d7ef;
          box-shadow: 0 18px 40px rgba(26,85,135,.09);
        }

        .custom-approach-item:hover:after {
          background: #dceefa;
          transform: scale(1.4);
        }

        .custom-approach-icon {
          position: relative;
          z-index: 1;
          display: grid;
          place-items: center;
          width: 49px;
          height: 49px;
          margin: 0 auto 16px;
          border-radius: 12px;
          background: #eaf4fc;
          font-size: 23px;
        }

        .custom-approach-item h3 {
          position: relative;
          z-index: 1;
          color: var(--custom-text);
          font-size: 17px;
          margin: 0 0 12px;
        }

        .custom-approach-item p {
          position: relative;
          z-index: 1;
          color: var(--custom-muted);
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        /* FEATURES SECTION */

        .custom-features {
          padding: 55px 0 95px;
          background: #f8fbfe;
        }

        .custom-features-heading {
          max-width: 720px;
          margin: 0 auto 42px;
          text-align: center;
        }

        .custom-features-heading p {
          color: var(--custom-muted);
          font-size: 14px;
          line-height: 1.8;
          margin: 0;
        }

        .custom-feature-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .custom-feature-card {
          position: relative;
          min-height: 260px;
          padding: 28px 25px;
          border: 1px solid var(--custom-line);
          border-radius: 14px;
          background: #ffffff;
          transition: .3s ease;
          overflow: hidden;
        }

        .custom-feature-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 0;
          height: 3px;
          background: var(--custom-blue);
          border-radius: 14px 14px 0 0;
          transition: width .4s ease;
          z-index: 2;
        }

        .custom-feature-card:hover::before {
          width: 100%;
        }

        .custom-feature-card:after {
          content: "";
          position: absolute;
          width: 100px;
          height: 100px;
          right: -45px;
          bottom: -50px;
          border-radius: 50%;
          background: #edf6fd;
          transition: .3s ease;
        }

        .custom-feature-card:hover {
          transform: translateY(-7px);
          border-color: #b9d7ef;
          box-shadow: 0 18px 40px rgba(26,85,135,.09);
        }

        .custom-feature-card:hover:after {
          background: #dceefa;
          transform: scale(1.4);
        }

        .custom-feature-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 23px;
        }

        .custom-feature-icon {
          display: grid;
          place-items: center;
          width: 49px;
          height: 49px;
          border-radius: 12px;
          background: #eaf4fc;
          font-size: 23px;
        }

        .custom-feature-number {
          color: #b7c7d6;
          font-size: 13px;
          font-weight: 800;
        }

        .custom-feature-content {
          position: relative;
          z-index: 1;
        }

        .custom-feature-card h3 {
          position: relative;
          z-index: 1;
          color: var(--custom-text);
          font-size: 17px;
          line-height: 1.45;
          margin: 0 0 12px;
        }

        .custom-feature-card p {
          position: relative;
          z-index: 1;
          color: var(--custom-muted);
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        /* INDUSTRIES SECTION */

        .custom-industries {
          padding: 80px 0;
        }

        .custom-industries-heading {
          text-align: center;
          margin-bottom: 35px;
        }

        .custom-industries-heading h2 {
          color: var(--custom-text);
          font-size: clamp(27px, 3.5vw, 39px);
          margin: 0 0 12px;
        }

        .custom-industries-heading p {
          color: var(--custom-muted);
          font-size: 14px;
          line-height: 1.8;
          margin: 0;
        }

        .custom-industry-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }

        .custom-industry-card {
          position: relative;
          padding: 28px 15px;
          border: 1px solid var(--custom-line);
          border-radius: 14px;
          text-align: center;
          background: #ffffff;
          transition: .3s ease;
          overflow: hidden;
        }

        .custom-industry-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 0;
          height: 3px;
          background: var(--custom-blue);
          transition: width .4s ease;
        }

        .custom-industry-card:hover::before {
          width: 100%;
        }

        .custom-industry-card:hover {
          transform: translateY(-7px);
          border-color: #b9d7ef;
          background: #ffffff;
          box-shadow: 0 18px 40px rgba(26,85,135,.09);
        }

        .custom-industry-card span {
          display: block;
          font-size: 30px;
          margin-bottom: 13px;
        }

        .custom-industry-card strong {
          color: var(--custom-text);
          font-size: 13px;
        }

        /* RESPONSIVE DESIGN */

        @media (max-width: 900px) {
          .custom-hero-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .custom-preview-wrap {
            max-width: 650px;
          }

          .custom-approach-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .custom-feature-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .custom-industry-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .custom-hero {
            padding: 65px 0;
          }

          .custom-hero h1 {
            letter-spacing: -1.5px;
          }

          .custom-hero-copy {
            font-size: 14px;
          }

          .custom-approach-grid,
          .custom-feature-grid {
            grid-template-columns: 1fr;
          }

          .custom-feature-card {
            min-height: auto;
          }

          .custom-industry-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>

      {/* HERO SECTION */}

      <section className="custom-hero">
        <div className="custom-container custom-hero-grid">
          <div>
            <div className="custom-label">
              OQLO CUSTOM SOLUTIONS
            </div>

            <h1>
              Custom Plan:
              <br />
              <span>Tailored Solutions</span>
              <br />
              for Your Needs.
            </h1>

            <p className="custom-hero-copy">
              Get a subscription tailored to your specific needs
              with customized features and support. Ideal for
              businesses and enterprises looking for a scalable
              and personalized solution.
            </p>

            <a
              className="custom-primary-btn"
              href="/contact"
            >
              Get Free Demo <span>→</span>
            </a>
          </div>

          <div className="custom-preview-wrap">
            <img
              className="custom-preview-image"
              src={custom}
              alt="OQLO Custom Plan Preview"
            />

            <div className="custom-preview-caption">
              <span>Custom Plan Preview</span>
              <span>Tailored Geospatial Solutions</span>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO SECTION */}

      <section className="custom-intro custom-container">
        <div className="custom-kicker">
          Built Around Your Requirements
        </div>

        <h2>
          Tailored Strategies for Unique Needs
        </h2>

        <p>
          From 2D mapping to AI-powered analytics, OQLO develops
          geospatial solutions around business requirements,
          workflows and project goals.
        </p>
      </section>

      {/* APPROACH SECTION */}

      <section className="custom-approach">
        <div className="custom-container custom-approach-grid">

          <article className="custom-approach-item">
            <div className="custom-approach-icon">🎯</div>
            <h3>Understand</h3>
            <p>
              Define project scope, data needs and goals.
            </p>
          </article>

          <article className="custom-approach-item">
            <div className="custom-approach-icon">🛠️</div>
            <h3>Develop</h3>
            <p>
              Build solutions around your workflows and requirements.
            </p>
          </article>

          <article className="custom-approach-item">
            <div className="custom-approach-icon">🔗</div>
            <h3>Integrate</h3>
            <p>
              Connect geospatial data, platforms and applications.
            </p>
          </article>

        </div>
      </section>

      {/* FEATURES SECTION */}

      <section className="custom-features">
        <div className="custom-container">

          <div className="custom-features-heading">
            <div className="custom-kicker">
              Custom Plan Capabilities
            </div>

            <h2>
              Solutions Designed Around Your Business
            </h2>

            <p>
              Explore the tailored geospatial services and platform
              capabilities offered by OQLO.
            </p>
          </div>

          <div className="custom-feature-grid">
            {features.map((feature) => (
              <article
                className="custom-feature-card"
                key={feature.number}
              >
                <div className="custom-feature-top">
                  <div className="custom-feature-icon">
                    {feature.icon}
                  </div>

                  <span className="custom-feature-number">
                    {feature.number}
                  </span>
                </div>

                <div className="custom-feature-content">
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* INDUSTRIES SECTION */}

      <section className="custom-industries">
        <div className="custom-container">

          <div className="custom-industries-heading">
            <div className="custom-kicker">
              Industry Applications
            </div>

            <h2>
              Geospatial Solutions Across Industries
            </h2>

            <p>
              OQLO's industry-specific applications cover the
              following areas.
            </p>
          </div>

          <div className="custom-industry-grid">
            {industries.map((industry) => (
              <div
                className="custom-industry-card"
                key={industry.name}
              >
                <span>{industry.icon}</span>
                <strong>{industry.name}</strong>
              </div>
            ))}
          </div>

        </div>
      </section>
    </main>
  );
}

export default Custom;


// import React from "react";

// function Custom() {
//   const features = [
//     {
//       number: "01",
//       icon: "🌐",
//       title: "Tailored Geospatial Solutions",
//       description:
//         "OQLO delivers tailored spatial data solutions, from 2D mapping to AI-powered analytics, for businesses and governments. Our precision-driven approach enhances efficiency, decision-making, and project execution."
//     },
//     {
//       number: "02",
//       icon: "🧭",
//       title: "Consultation & Requirement Analysis",
//       description:
//         "We start with a detailed consultation to define scope, data needs (2D, 3D), and goals. By aligning technology with client workflows, we ensure seamless geospatial integration and optimized productivity."
//     },
//     {
//       number: "03",
//       icon: "⚙️",
//       title: "Custom Platform Development",
//       description:
//         "OQLO develops custom geospatial platforms using drone surveys, LiDAR, and AI analytics. We offer cloud hosting for scalability, on-premise for security, and hybrid solutions for flexibility."
//     },
//     {
//       number: "04",
//       icon: "📍",
//       title: "Interactive Survey Markers & Data Access",
//       description:
//         "OQLO enables interactive 3D point cloud visualization, letting users click on survey markers to view owner details, square footage, and total area. This ensures quick access to accurate survey data for better efficiency and decision-making."
//     },
//     {
//       number: "05",
//       icon: "🔗",
//       title: "Seamless Data Integration",
//       description:
//         "OQLO simplifies spatial data integration, enabling real-time access to land survey details, geospatial insights, and seamless collaboration. Our platform ensures accuracy, efficiency, and easy data management across industries."
//     },
//     {
//       number: "06",
//       icon: "🏗️",
//       title: "Industry-Specific Applications",
//       description:
//         "OQLO delivers geospatial solutions for construction, mining, agriculture, and urban planning, enabling precise land assessment and resource mapping. Our advanced mapping technology enhances efficiency with data-driven insights."
//     }
//   ];

//   const industries = [
//     { icon: "🏗️", name: "Construction" },
//     { icon: "⛏️", name: "Mining" },
//     { icon: "🌱", name: "Agriculture" },
//     { icon: "🏙️", name: "Urban Planning" }
//   ];

//   return (
//     <main className="oqlo-custom-page">
//       <style>{`
//         .oqlo-custom-page {
//           --custom-navy: #123f70;
//           --custom-blue: #2476c8;
//           --custom-blue-light: #eaf4ff;
//           --custom-text: #263b50;
//           --custom-muted: #718096;
//           --custom-line: #e3ebf3;

//           font-family: Inter, Arial, sans-serif;
//           color: var(--custom-text);
//           background: #ffffff;
//           overflow: hidden;
//         }

//         .oqlo-custom-page * {
//           box-sizing: border-box;
//         }

//         .custom-container {
//           width: min(1180px, 90%);
//           margin: 0 auto;
//         }

//         /* HERO SECTION */

//         .custom-hero {
//           position: relative;
//           padding: 95px 0 90px;
//           background:
//             radial-gradient(
//               circle at 82% 18%,
//               rgba(36, 118, 200, .13),
//               transparent 28%
//             ),
//             radial-gradient(
//               circle at 15% 90%,
//               rgba(36, 118, 200, .08),
//               transparent 30%
//             ),
//             linear-gradient(125deg, #f2f7fc, #ffffff 65%);
//         }

//         .custom-hero-grid {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           align-items: center;
//           gap: 55px;
//         }

//         .custom-label {
//           display: inline-flex;
//           align-items: center;
//           gap: 9px;
//           padding: 9px 15px;
//           border-radius: 30px;
//           color: var(--custom-blue);
//           background: #eaf4ff;
//           font-size: 11px;
//           font-weight: 900;
//           letter-spacing: 1.5px;
//           text-transform: uppercase;
//           margin-bottom: 24px;
//         }

//         .custom-label:before {
//           content: "";
//           width: 7px;
//           height: 7px;
//           border-radius: 50%;
//           background: var(--custom-blue);
//         }

//         .custom-hero h1 {
//           max-width: 660px;
//           margin: 0 0 22px;
//           color: var(--custom-navy);
//           font-size: clamp(39px, 5vw, 64px);
//           line-height: 1.08;
//           letter-spacing: -2.5px;
//           font-weight: 800;
//         }

//         .custom-hero h1 span {
//           color: var(--custom-blue);
//         }

//         .custom-hero-copy {
//           max-width: 570px;
//           color: var(--custom-muted);
//           font-size: 16px;
//           line-height: 1.9;
//           margin: 0 0 30px;
//         }

//         .custom-primary-btn {
//           display: inline-flex;
//           align-items: center;
//           justify-content: center;
//           gap: 12px;
//           padding: 15px 23px;
//           border-radius: 7px;
//           background: var(--custom-blue);
//           color: white;
//           text-decoration: none;
//           font-size: 13px;
//           font-weight: 800;
//           box-shadow: 0 9px 22px rgba(36, 118, 200, .18);
//           transition: .25s ease;
//         }

//         .custom-primary-btn:hover {
//           background: var(--custom-navy);
//           transform: translateY(-3px);
//         }

//         .custom-primary-btn span {
//           font-size: 18px;
//         }

//         /* PREVIEW IMAGE */

//         .custom-preview-wrap {
//           position: relative;
//           padding: 17px;
//           border: 1px solid #e4ebf3;
//           border-radius: 20px;
//           background: rgba(255,255,255,.95);
//           box-shadow: 0 25px 65px rgba(37,68,95,.12);
//         }

//         .custom-preview-wrap:before {
//           content: "";
//           position: absolute;
//           left: -18px;
//           bottom: -18px;
//           width: 100px;
//           height: 100px;
//           border-radius: 17px;
//           background: #b9d8f5;
//           opacity: .55;
//           z-index: 0;
//         }

//         .custom-preview-image {
//           position: relative;
//           z-index: 1;
//           display: block;
//           width: 100%;
//           height: auto;
//           min-height: 260px;
//           object-fit: cover;
//           border-radius: 12px;
//           background: #edf4fb;
//         }

//         .custom-preview-caption {
//           position: relative;
//           z-index: 1;
//           display: flex;
//           justify-content: space-between;
//           gap: 15px;
//           padding: 17px 5px 2px;
//           color: var(--custom-navy);
//           font-size: 13px;
//           font-weight: 800;
//         }

//         .custom-preview-caption span:last-child {
//           color: var(--custom-muted);
//           font-size: 11px;
//           font-weight: 600;
//         }

//         /* INTRO SECTION */

//         .custom-intro {
//           padding: 85px 0 45px;
//           text-align: center;
//         }

//         .custom-kicker {
//           color: var(--custom-blue);
//           font-size: 11px;
//           font-weight: 900;
//           letter-spacing: 2px;
//           text-transform: uppercase;
//           margin-bottom: 14px;
//         }

//         .custom-intro h2,
//         .custom-features-heading h2 {
//           color: var(--custom-navy);
//           font-size: clamp(30px, 4vw, 44px);
//           line-height: 1.2;
//           letter-spacing: -1.3px;
//           margin: 0 0 16px;
//         }

//         .custom-intro p {
//           max-width: 740px;
//           margin: 0 auto;
//           color: var(--custom-muted);
//           font-size: 15px;
//           line-height: 1.8;
//         }

//         /* APPROACH SECTION */

//         .custom-approach {
//           padding: 15px 0 75px;
//         }

//         .custom-approach-grid {
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//           gap: 15px;
//         }

//         .custom-approach-item {
//           padding: 23px 20px;
//           border: 1px solid var(--custom-line);
//           border-radius: 12px;
//           background: #fff;
//           text-align: center;
//           transition: .25s ease;
//         }

//         .custom-approach-item:hover {
//           border-color: #9bc8f0;
//           transform: translateY(-4px);
//           box-shadow: 0 12px 30px rgba(31,69,105,.07);
//         }

//         .custom-approach-icon {
//           display: grid;
//           place-items: center;
//           width: 47px;
//           height: 47px;
//           margin: 0 auto 13px;
//           border-radius: 12px;
//           background: var(--custom-blue-light);
//           font-size: 22px;
//         }

//         .custom-approach-item h3 {
//           color: var(--custom-navy);
//           font-size: 15px;
//           margin: 0 0 7px;
//         }

//         .custom-approach-item p {
//           color: var(--custom-muted);
//           font-size: 12px;
//           line-height: 1.7;
//           margin: 0;
//         }

//         /* FEATURES SECTION */

//         .custom-features {
//           padding: 30px 0 90px;
//           background: #f5f9fd;
//         }

//         .custom-features-heading {
//           max-width: 740px;
//           margin: 0 auto 42px;
//           text-align: center;
//         }

//         .custom-features-heading p {
//           color: var(--custom-muted);
//           font-size: 14px;
//           line-height: 1.8;
//           margin: 0;
//         }

//         .custom-feature-grid {
//           display: grid;
//           grid-template-columns: repeat(2, minmax(0, 1fr));
//           gap: 20px;
//         }

//         .custom-feature-card {
//           display: flex;
//           gap: 19px;
//           min-height: 225px;
//           padding: 28px;
//           border: 1px solid #e3ebf3;
//           border-radius: 14px;
//           background: #fff;
//           transition: .3s ease;
//         }

//         .custom-feature-card:hover {
//           transform: translateY(-5px);
//           border-color: #9bc8f0;
//           box-shadow: 0 17px 40px rgba(25,59,95,.08);
//         }

//         .custom-feature-icon {
//           display: grid;
//           place-items: center;
//           flex-shrink: 0;
//           width: 49px;
//           height: 49px;
//           border-radius: 12px;
//           background: var(--custom-blue-light);
//           font-size: 22px;
//         }

//         .custom-feature-content {
//           flex: 1;
//           min-width: 0;
//         }

//         .custom-feature-number {
//           display: block;
//           color: var(--custom-blue);
//           font-size: 11px;
//           font-weight: 900;
//           letter-spacing: 1px;
//           margin-bottom: 9px;
//         }

//         .custom-feature-card h3 {
//           color: var(--custom-navy);
//           font-size: 17px;
//           line-height: 1.45;
//           margin: 0 0 11px;
//         }

//         .custom-feature-card p {
//           color: var(--custom-muted);
//           font-size: 13px;
//           line-height: 1.8;
//           margin: 0;
//         }

//         /* INDUSTRIES SECTION */

//         .custom-industries {
//           padding: 85px 0;
//         }

//         .custom-industries-heading {
//           text-align: center;
//           margin-bottom: 35px;
//         }

//         .custom-industries-heading h2 {
//           color: var(--custom-navy);
//           font-size: clamp(27px, 3.5vw, 39px);
//           margin: 0 0 12px;
//         }

//         .custom-industries-heading p {
//           color: var(--custom-muted);
//           font-size: 14px;
//           line-height: 1.8;
//           margin: 0;
//         }

//         .custom-industry-grid {
//           display: grid;
//           grid-template-columns: repeat(4, 1fr);
//           gap: 16px;
//         }

//         .custom-industry-card {
//           padding: 25px 15px;
//           border: 1px solid var(--custom-line);
//           border-radius: 12px;
//           text-align: center;
//           background: #fff;
//           transition: .25s ease;
//         }

//         .custom-industry-card:hover {
//           transform: translateY(-5px);
//           border-color: #9bc8f0;
//           background: #f5faff;
//         }

//         .custom-industry-card span {
//           display: block;
//           font-size: 30px;
//           margin-bottom: 13px;
//         }

//         .custom-industry-card strong {
//           color: var(--custom-navy);
//           font-size: 13px;
//         }

//         /* CTA SECTION */

//         .custom-cta {
//           padding: 0 0 90px;
//         }

//         .custom-cta-inner {
//           position: relative;
//           overflow: hidden;
//           padding: 65px 25px;
//           border-radius: 18px;
//           text-align: center;
//           color: white;
//           background: linear-gradient(115deg, #123f70, #2476c8);
//         }

//         .custom-cta-inner:before,
//         .custom-cta-inner:after {
//           content: "";
//           position: absolute;
//           border: 1px solid rgba(255,255,255,.16);
//           border-radius: 50%;
//           pointer-events: none;
//         }

//         .custom-cta-inner:before {
//           width: 260px;
//           height: 260px;
//           top: -150px;
//           right: -50px;
//         }

//         .custom-cta-inner:after {
//           width: 190px;
//           height: 190px;
//           bottom: -130px;
//           left: -30px;
//         }

//         .custom-cta-inner h2 {
//           position: relative;
//           z-index: 1;
//           font-size: clamp(27px, 4vw, 40px);
//           margin: 0 0 13px;
//         }

//         .custom-cta-inner p {
//           position: relative;
//           z-index: 1;
//           max-width: 650px;
//           margin: 0 auto 25px;
//           color: #dceaf6;
//           font-size: 14px;
//           line-height: 1.8;
//         }

//         .custom-cta-inner .custom-primary-btn {
//           position: relative;
//           z-index: 1;
//           background: #ffffff;
//           color: var(--custom-navy);
//           box-shadow: none;
//         }

//         .custom-cta-inner .custom-primary-btn:hover {
//           background: #eaf4ff;
//         }

//         /* RESPONSIVE DESIGN */

//         @media (max-width: 900px) {
//           .custom-hero-grid {
//             grid-template-columns: 1fr;
//             gap: 42px;
//           }

//           .custom-preview-wrap {
//             max-width: 650px;
//           }

//           .custom-approach-grid {
//             grid-template-columns: repeat(2, 1fr);
//           }

//           .custom-industry-grid {
//             grid-template-columns: repeat(2, 1fr);
//           }
//         }

//         @media (max-width: 650px) {
//           .custom-hero {
//             padding: 65px 0;
//           }

//           .custom-hero h1 {
//             letter-spacing: -1.5px;
//           }

//           .custom-hero-copy {
//             font-size: 14px;
//           }

//           .custom-approach-grid,
//           .custom-feature-grid {
//             grid-template-columns: 1fr;
//           }

//           .custom-feature-card {
//             min-height: auto;
//             padding: 22px;
//           }

//           .custom-feature-icon {
//             width: 43px;
//             height: 43px;
//           }

//           .custom-industry-grid {
//             grid-template-columns: repeat(2, 1fr);
//           }
//         }
//       `}</style>

//       {/* HERO SECTION */}
//       <section className="custom-hero">
//         <div className="custom-container custom-hero-grid">
//           <div>
//             <div className="custom-label">
//               OQLO CUSTOM SOLUTIONS
//             </div>

//             <h1>
//               Custom Plan:
//               <br />
//               <span>Tailored Solutions</span>
//               <br />
//               for Your Needs.
//             </h1>

//             <p className="custom-hero-copy">
//               Get a subscription tailored to your specific needs
//               with customized features and support. Ideal for
//               businesses and enterprises looking for a scalable
//               and personalized solution.
//             </p>

//             <a
//               className="custom-primary-btn"
//               href="https://www.oqlo.ai/contact"
//             >
//               Get Free Demo <span>→</span>
//             </a>
//           </div>

//           <div className="custom-preview-wrap">
//             <img
//               className="custom-preview-image"
//               src="https://www.oqlo.ai/assets/custom1-C7XCh7AW.png"
//               alt="OQLO Custom Plan Preview"
//             />

//             <div className="custom-preview-caption">
//               <span>Custom Plan Preview</span>
//               <span>Tailored Geospatial Solutions</span>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* INTRO SECTION */}
//       <section className="custom-intro custom-container">
//         <div className="custom-kicker">
//           Built Around Your Requirements
//         </div>

//         <h2>Tailored Strategies for Unique Needs</h2>

//         <p>
//           From 2D mapping to AI-powered analytics, OQLO develops
//           geospatial solutions around business requirements,
//           workflows and project goals.
//         </p>
//       </section>

//       {/* APPROACH SECTION */}
//       <section className="custom-approach">
//         <div className="custom-container custom-approach-grid">
//           <article className="custom-approach-item">
//             <div className="custom-approach-icon">🎯</div>
//             <h3>Understand</h3>
//             <p>
//               Define project scope, data needs and goals.
//             </p>
//           </article>

//           <article className="custom-approach-item">
//             <div className="custom-approach-icon">🛠️</div>
//             <h3>Develop</h3>
//             <p>
//               Build solutions around your workflows and requirements.
//             </p>
//           </article>

//           <article className="custom-approach-item">
//             <div className="custom-approach-icon">🔗</div>
//             <h3>Integrate</h3>
//             <p>
//               Connect geospatial data, platforms and applications.
//             </p>
//           </article>
//         </div>
//       </section>

//       {/* FEATURES SECTION */}
//       <section className="custom-features">
//         <div className="custom-container">
//           <div className="custom-features-heading">
//             <div className="custom-kicker">
//               Custom Plan Capabilities
//             </div>

//             <h2>Solutions Designed Around Your Business</h2>

//             <p>
//               Explore the tailored geospatial services and platform
//               capabilities offered by OQLO.
//             </p>
//           </div>

//           <div className="custom-feature-grid">
//             {features.map((feature) => (
//               <article
//                 className="custom-feature-card"
//                 key={feature.number}
//               >
//                 <div className="custom-feature-icon">
//                   {feature.icon}
//                 </div>

//                 <div className="custom-feature-content">
//                   <span className="custom-feature-number">
//                     {feature.number}
//                   </span>

//                   <h3>{feature.title}</h3>
//                   <p>{feature.description}</p>
//                 </div>
//               </article>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* INDUSTRIES SECTION */}
//       <section className="custom-industries">
//         <div className="custom-container">
//           <div className="custom-industries-heading">
//             <div className="custom-kicker">
//               Industry Applications
//             </div>

//             <h2>Geospatial Solutions Across Industries</h2>

//             <p>
//               OQLO's industry-specific applications cover the
//               following areas.
//             </p>
//           </div>

//           <div className="custom-industry-grid">
//             {industries.map((industry) => (
//               <div
//                 className="custom-industry-card"
//                 key={industry.name}
//               >
//                 <span>{industry.icon}</span>
//                 <strong>{industry.name}</strong>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA SECTION */}
//       <section className="custom-cta">
//         <div className="custom-container">
//           <div className="custom-cta-inner">
//             <h2>Let's Build Your Custom Geospatial Solution</h2>

//             <p>
//               Have a unique project requirement? Connect with OQLO
//               to explore a customized geospatial platform designed
//               around your business needs.
//             </p>

//             <a
//               className="custom-primary-btn"
//               href="https://www.oqlo.ai/contact"
//             >
//               Get Free Demo <span>→</span>
//             </a>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }

// export default Custom;



//import React from "react";

// function Custom() {
//   const features = [
//     {
//       number: "01",
//       icon: "🌐",
//       title: "Tailored Geospatial Solutions",
//       description:
//         "OQLO delivers tailored spatial data solutions, from 2D mapping to AI-powered analytics, for businesses and governments. Our precision-driven approach enhances efficiency, decision-making, and project execution."
//     },
//     {
//       number: "02",
//       icon: "🧭",
//       title: "Consultation & Requirement Analysis",
//       description:
//         "We start with a detailed consultation to define scope, data needs (2D, 3D), and goals. By aligning technology with client workflows, we ensure seamless geospatial integration and optimized productivity."
//     },
//     {
//       number: "03",
//       icon: "⚙️",
//       title: "Custom Platform Development",
//       description:
//         "OQLO develops custom geospatial platforms using drone surveys, LiDAR, and AI analytics. We offer cloud hosting for scalability, on-premise for security, and hybrid solutions for flexibility."
//     },
//     {
//       number: "04",
//       icon: "📍",
//       title: "Interactive Survey Markers & Data Access",
//       description:
//         "OQLO enables interactive 3D point cloud visualization, letting users click on survey markers to view owner details, square footage, and total area. This ensures quick access to accurate survey data for better efficiency and decision-making."
//     },
//     {
//       number: "05",
//       icon: "🔗",
//       title: "Seamless Data Integration",
//       description:
//         "OQLO simplifies spatial data integration, enabling real-time access to land survey details, geospatial insights, and seamless collaboration. Our platform ensures accuracy, efficiency, and easy data management across industries."
//     },
//     {
//       number: "06",
//       icon: "🏗️",
//       title: "Industry-Specific Applications",
//       description:
//         "OQLO delivers geospatial solutions for construction, mining, agriculture, and urban planning, enabling precise land assessment and resource mapping. Our advanced mapping technology enhances efficiency with data-driven insights."
//     }
//   ];

//   const industries = [
//     { icon: "🏗️", name: "Construction" },
//     { icon: "⛏️", name: "Mining" },
//     { icon: "🌱", name: "Agriculture" },
//     { icon: "🏙️", name: "Urban Planning" }
//   ];

//   return (
//     <main className="oqlo-custom-page">
//       <style>{`
//         .oqlo-custom-page {
//           --custom-navy: #153a61;
//           --custom-blue: #287dc0;
//           --custom-orange: #ed9650;
//           --custom-text: #263b50;
//           --custom-muted: #718096;
//           --custom-line: #e5ebf1;
//           font-family: Inter, Arial, sans-serif;
//           color: var(--custom-text);
//           background: #fff;
//           overflow: hidden;
//         }

//         .oqlo-custom-page * {
//           box-sizing: border-box;
//         }

//         .custom-container {
//           width: min(1180px, 90%);
//           margin: 0 auto;
//         }

//         .custom-hero {
//           position: relative;
//           padding: 95px 0 90px;
//           background:
//             radial-gradient(circle at 82% 18%, rgba(237,150,80,.17), transparent 28%),
//             radial-gradient(circle at 15% 90%, rgba(40,125,192,.10), transparent 30%),
//             linear-gradient(125deg, #f4f8fc, #fff 65%, #fff8f1);
//         }

//         .custom-hero-grid {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           align-items: center;
//           gap: 55px;
//         }

//         .custom-label {
//           display: inline-flex;
//           align-items: center;
//           gap: 9px;
//           padding: 9px 15px;
//           border-radius: 30px;
//           color: #b96b2d;
//           background: #fff0e2;
//           font-size: 11px;
//           font-weight: 900;
//           letter-spacing: 1.5px;
//           text-transform: uppercase;
//           margin-bottom: 24px;
//         }

//         .custom-label:before {
//           content: "";
//           width: 7px;
//           height: 7px;
//           border-radius: 50%;
//           background: var(--custom-blue);
//         }

//         .custom-hero h1 {
//           max-width: 660px;
//           margin: 0 0 22px;
//           color: var(--custom-navy);
//           font-size: clamp(39px, 5vw, 64px);
//           line-height: 1.08;
//           letter-spacing: -2.5px;
//           font-weight: 800;
//         }

//         .custom-hero h1 span {
//           color: var(--custom-orange);
//         }

//         .custom-hero-copy {
//           max-width: 570px;
//           color: var(--custom-muted);
//           font-size: 16px;
//           line-height: 1.9;
//           margin: 0 0 30px;
//         }

//         .custom-primary-btn {
//           display: inline-flex;
//           align-items: center;
//           justify-content: center;
//           gap: 12px;
//           padding: 15px 23px;
//           border-radius: 7px;
//           background: var(--custom-navy);
//           color: white;
//           text-decoration: none;
//           font-size: 13px;
//           font-weight: 800;
//           box-shadow: 0 9px 22px rgba(21,58,97,.15);
//           transition: .25s ease;
//         }

//         .custom-primary-btn:hover {
//           background: var(--custom-blue);
//           transform: translateY(-3px);
//         }

//         .custom-primary-btn span {
//           font-size: 18px;
//         }

//         .custom-preview-wrap {
//           position: relative;
//           padding: 17px;
//           border: 1px solid #e8e9e9;
//           border-radius: 20px;
//           background: rgba(255,255,255,.9);
//           box-shadow: 0 25px 65px rgba(37,68,95,.12);
//         }

//         .custom-preview-wrap:before {
//           content: "";
//           position: absolute;
//           left: -18px;
//           bottom: -18px;
//           width: 100px;
//           height: 100px;
//           border-radius: 17px;
//           background: #f5b47f;
//           opacity: .45;
//           z-index: 0;
//         }

//         .custom-preview-image {
//           position: relative;
//           z-index: 1;
//           display: block;
//           width: 100%;
//           height: auto;
//           min-height: 260px;
//           object-fit: cover;
//           border-radius: 12px;
//           background: #edf2f7;
//         }

//         .custom-preview-caption {
//           position: relative;
//           z-index: 1;
//           display: flex;
//           justify-content: space-between;
//           gap: 15px;
//           padding: 17px 5px 2px;
//           color: var(--custom-navy);
//           font-size: 13px;
//           font-weight: 800;
//         }

//         .custom-preview-caption span:last-child {
//           color: var(--custom-muted);
//           font-size: 11px;
//           font-weight: 600;
//         }

//         .custom-intro {
//           padding: 85px 0 45px;
//           text-align: center;
//         }

//         .custom-kicker {
//           color: var(--custom-orange);
//           font-size: 11px;
//           font-weight: 900;
//           letter-spacing: 2px;
//           text-transform: uppercase;
//           margin-bottom: 14px;
//         }

//         .custom-intro h2,
//         .custom-features-heading h2 {
//           color: var(--custom-navy);
//           font-size: clamp(30px, 4vw, 44px);
//           line-height: 1.2;
//           letter-spacing: -1.3px;
//           margin: 0 0 16px;
//         }

//         .custom-intro p {
//           max-width: 740px;
//           margin: 0 auto;
//           color: var(--custom-muted);
//           font-size: 15px;
//           line-height: 1.8;
//         }

//         .custom-approach {
//           padding: 15px 0 75px;
//         }

//         .custom-approach-grid {
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//           gap: 15px;
//         }

//         .custom-approach-item {
//           padding: 23px 20px;
//           border: 1px solid var(--custom-line);
//           border-radius: 12px;
//           background: #fff;
//           text-align: center;
//           transition: .25s ease;
//         }

//         .custom-approach-item:hover {
//           border-color: #f0c49f;
//           transform: translateY(-4px);
//           box-shadow: 0 12px 30px rgba(31,69,105,.07);
//         }

//         .custom-approach-icon {
//           display: grid;
//           place-items: center;
//           width: 47px;
//           height: 47px;
//           margin: 0 auto 13px;
//           border-radius: 12px;
//           background: #fff1e5;
//           font-size: 22px;
//         }

//         .custom-approach-item h3 {
//           color: var(--custom-navy);
//           font-size: 15px;
//           margin: 0 0 7px;
//         }

//         .custom-approach-item p {
//           color: var(--custom-muted);
//           font-size: 12px;
//           line-height: 1.7;
//           margin: 0;
//         }

//         .custom-features {
//           padding: 30px 0 90px;
//           background: #f8fafc;
//         }

//         .custom-features-heading {
//           max-width: 740px;
//           margin: 0 auto 42px;
//           text-align: center;
//         }

//         .custom-features-heading p {
//           color: var(--custom-muted);
//           font-size: 14px;
//           line-height: 1.8;
//           margin: 0;
//         }

//         .custom-feature-grid {
//           display: grid;
//           grid-template-columns: repeat(2, minmax(0, 1fr));
//           gap: 20px;
//         }

//         .custom-feature-card {
//           display: flex;
//           gap: 19px;
//           min-height: 225px;
//           padding: 28px;
//           border: 1px solid #e6ebf0;
//           border-radius: 14px;
//           background: #fff;
//           transition: .3s ease;
//         }

//         .custom-feature-card:hover {
//           transform: translateY(-5px);
//           border-color: #efc39f;
//           box-shadow: 0 17px 40px rgba(25,59,95,.08);
//         }

//         .custom-feature-icon {
//           display: grid;
//           place-items: center;
//           flex-shrink: 0;
//           width: 49px;
//           height: 49px;
//           border-radius: 12px;
//           background: #fff1e5;
//           font-size: 22px;
//         }

//         .custom-feature-content {
//           flex: 1;
//           min-width: 0;
//         }

//         .custom-feature-number {
//           display: block;
//           color: #d99b6b;
//           font-size: 11px;
//           font-weight: 900;
//           letter-spacing: 1px;
//           margin-bottom: 9px;
//         }

//         .custom-feature-card h3 {
//           color: var(--custom-navy);
//           font-size: 17px;
//           line-height: 1.45;
//           margin: 0 0 11px;
//         }

//         .custom-feature-card p {
//           color: var(--custom-muted);
//           font-size: 13px;
//           line-height: 1.8;
//           margin: 0;
//         }

//         .custom-industries {
//           padding: 85px 0;
//         }

//         .custom-industries-heading {
//           text-align: center;
//           margin-bottom: 35px;
//         }

//         .custom-industries-heading h2 {
//           color: var(--custom-navy);
//           font-size: clamp(27px, 3.5vw, 39px);
//           margin: 0 0 12px;
//         }

//         .custom-industries-heading p {
//           color: var(--custom-muted);
//           font-size: 14px;
//           line-height: 1.8;
//           margin: 0;
//         }

//         .custom-industry-grid {
//           display: grid;
//           grid-template-columns: repeat(4, 1fr);
//           gap: 16px;
//         }

//         .custom-industry-card {
//           padding: 25px 15px;
//           border: 1px solid var(--custom-line);
//           border-radius: 12px;
//           text-align: center;
//           background: #fff;
//           transition: .25s ease;
//         }

//         .custom-industry-card:hover {
//           transform: translateY(-5px);
//           border-color: #eebc94;
//           background: #fffaf6;
//         }

//         .custom-industry-card span {
//           display: block;
//           font-size: 30px;
//           margin-bottom: 13px;
//         }

//         .custom-industry-card strong {
//           color: var(--custom-navy);
//           font-size: 13px;
//         }

//         .custom-cta {
//           padding: 0 0 90px;
//         }

//         .custom-cta-inner {
//           position: relative;
//           overflow: hidden;
//           padding: 65px 25px;
//           border-radius: 18px;
//           text-align: center;
//           color: white;
//           background: linear-gradient(115deg, #153a61, #287dc0);
//         }

//         .custom-cta-inner:before,
//         .custom-cta-inner:after {
//           content: "";
//           position: absolute;
//           border: 1px solid rgba(255,255,255,.16);
//           border-radius: 50%;
//           pointer-events: none;
//         }

//         .custom-cta-inner:before {
//           width: 260px;
//           height: 260px;
//           top: -150px;
//           right: -50px;
//         }

//         .custom-cta-inner:after {
//           width: 190px;
//           height: 190px;
//           bottom: -130px;
//           left: -30px;
//         }

//         .custom-cta-inner h2 {
//           position: relative;
//           z-index: 1;
//           font-size: clamp(27px, 4vw, 40px);
//           margin: 0 0 13px;
//         }

//         .custom-cta-inner p {
//           position: relative;
//           z-index: 1;
//           max-width: 650px;
//           margin: 0 auto 25px;
//           color: #dceaf6;
//           font-size: 14px;
//           line-height: 1.8;
//         }

//         .custom-cta-inner .custom-primary-btn {
//           position: relative;
//           z-index: 1;
//           background: var(--custom-orange);
//           color: #183b5d;
//           box-shadow: none;
//         }

//         .custom-cta-inner .custom-primary-btn:hover {
//           background: #ffb477;
//         }

//         @media (max-width: 900px) {
//           .custom-hero-grid {
//             grid-template-columns: 1fr;
//             gap: 42px;
//           }

//           .custom-preview-wrap {
//             max-width: 650px;
//           }

//           .custom-approach-grid {
//             grid-template-columns: repeat(2, 1fr);
//           }

//           .custom-industry-grid {
//             grid-template-columns: repeat(2, 1fr);
//           }
//         }

//         @media (max-width: 650px) {
//           .custom-hero {
//             padding: 65px 0;
//           }

//           .custom-hero h1 {
//             letter-spacing: -1.5px;
//           }

//           .custom-hero-copy {
//             font-size: 14px;
//           }

//           .custom-approach-grid,
//           .custom-feature-grid {
//             grid-template-columns: 1fr;
//           }

//           .custom-feature-card {
//             min-height: auto;
//             padding: 22px;
//           }

//           .custom-feature-icon {
//             width: 43px;
//             height: 43px;
//           }

//           .custom-industry-grid {
//             grid-template-columns: repeat(2, 1fr);
//           }
//         }
//       `}</style>

//       <section className="custom-hero">
//         <div className="custom-container custom-hero-grid">
//           <div>
//             <div className="custom-label">OQLO CUSTOM SOLUTIONS</div>

//             <h1>
//               Custom Plan:
//               <br />
//               <span>Tailored Solutions</span>
//               <br />
//               for Your Needs.
//             </h1>

//             <p className="custom-hero-copy">
//               Get a subscription tailored to your specific needs
//               with customized features and support. Ideal for
//               businesses and enterprises looking for a scalable
//               and personalized solution.
//             </p>

//             <a
//               className="custom-primary-btn"
//               href="https://www.oqlo.ai/contact"
//             >
//               Get Free Demo <span>→</span>
//             </a>
//           </div>

//           <div className="custom-preview-wrap">
//             <img
//               className="custom-preview-image"
//               src="https://www.oqlo.ai/assets/custom1-C7XCh7AW.png"
//               alt="OQLO Custom Plan Preview"
//             />

//             <div className="custom-preview-caption">
//               <span>Custom Plan Preview</span>
//               <span>Tailored Geospatial Solutions</span>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="custom-intro custom-container">
//         <div className="custom-kicker">Built Around Your Requirements</div>
//         <h2>Tailored Strategies for Unique Needs</h2>
//         <p>
//           From 2D mapping to AI-powered analytics, OQLO develops
//           geospatial solutions around business requirements,
//           workflows and project goals.
//         </p>
//       </section>

//       <section className="custom-approach">
//         <div className="custom-container custom-approach-grid">
//           <article className="custom-approach-item">
//             <div className="custom-approach-icon">🎯</div>
//             <h3>Understand</h3>
//             <p>Define project scope, data needs and goals.</p>
//           </article>

//           <article className="custom-approach-item">
//             <div className="custom-approach-icon">🛠️</div>
//             <h3>Develop</h3>
//             <p>Build solutions around your workflows and requirements.</p>
//           </article>

//           <article className="custom-approach-item">
//             <div className="custom-approach-icon">🔗</div>
//             <h3>Integrate</h3>
//             <p>Connect geospatial data, platforms and applications.</p>
//           </article>
//         </div>
//       </section>

//       <section className="custom-features">
//         <div className="custom-container">
//           <div className="custom-features-heading">
//             <div className="custom-kicker">Custom Plan Capabilities</div>
//             <h2>Solutions Designed Around Your Business</h2>
//             <p>
//               Explore the tailored geospatial services and platform
//               capabilities offered by OQLO.
//             </p>
//           </div>

//           <div className="custom-feature-grid">
//             {features.map((feature) => (
//               <article className="custom-feature-card" key={feature.number}>
//                 <div className="custom-feature-icon">{feature.icon}</div>

//                 <div className="custom-feature-content">
//                   <span className="custom-feature-number">
//                     {feature.number}
//                   </span>

//                   <h3>{feature.title}</h3>
//                   <p>{feature.description}</p>
//                 </div>
//               </article>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section className="custom-industries">
//         <div className="custom-container">
//           <div className="custom-industries-heading">
//             <div className="custom-kicker">Industry Applications</div>
//             <h2>Geospatial Solutions Across Industries</h2>
//             <p>
//               OQLO's industry-specific applications cover the
//               following areas.
//             </p>
//           </div>

//           <div className="custom-industry-grid">
//             {industries.map((industry) => (
//               <div className="custom-industry-card" key={industry.name}>
//                 <span>{industry.icon}</span>
//                 <strong>{industry.name}</strong>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* <section className="custom-cta">
//         <div className="custom-container">
//           <div className="custom-cta-inner">
//             <h2>Let's Build a Solution Around Your Needs</h2>
//             <p>
//               Discuss your requirements and explore customized
//               geospatial solutions for your business or enterprise.
//             </p>

//             <a
//               className="custom-primary-btn"
//               href="https://www.oqlo.ai/contact"
//             >
//               Get Free Demo <span>→</span>
//             </a>
//           </div>
//         </div>
//       </section> */}
//     </main>
//   );
// }

// export default Custom;
