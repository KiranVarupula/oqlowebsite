
// function Basic() {
//   return (
//     <div>
//       <h1>Welcome to Basic Services Page</h1>
//     </div>
//   );
// }

// export default Basic;


import React from "react";
// import basic from "../../assets/images/basic.png";
import basic from "../../assets/images/basic.svg";

function Basic() {
  const features = [
    {
      number: "01",
      icon: "🌍",
      title: "Essential Geospatial Tools for Basic Needs",
      description:
        "Designed for users that need essential geospatial visualization tools without complexity. Gain access to digital twin technology with fundamental tools for measurement and sharing, ensuring a simple yet effective experience."
    },
    {
      number: "02",
      icon: "🧊",
      title: "3D Digital Twin Visualization",
      description:
        "View point clouds and orthomosaics with ease, allowing you to analyze boundaries, layouts, and spatial data for better understanding and planning."
    },
    {
      number: "03",
      icon: "📐",
      title: "Core Measurement Tools",
      description:
        "Perform essential measurements such as area calculations, point, circle, height and line distance measurements, and add relevant annotations."
    },
    {
      number: "04",
      icon: "🤝",
      title: "Easy Data Sharing & Collaboration",
      description:
        "Share digital twin visualizations and collaborate seamlessly with basic annotation and markup tools."
    },
    {
      number: "05",
      icon: "☁️",
      title: "Reliable Data Storage & Access",
      description:
        "Store and access your raw images and geospatial data with up to 10GB of secure storage, ensuring your key insights are always available when needed."
    },
    {
      number: "06",
      icon: "✉️",
      title: "Standard Support for Smooth Operations",
      description:
        "Receive email-based support to assist with any queries or troubleshooting, ensuring a hassle-free user experience."
    }
  ];

  return (
    <main className="oqlo-basic-page">
      <style>{`
        .oqlo-basic-page {
          --basic-blue: #1769aa;
          // --basic-dark: #12385c;
          --basic-dark: #ffffff;
          --basic-light-blue: #eaf4fc;
          --basic-text: #263b50;
          --basic-muted: #718096;
          --basic-line: #e5edf5;

          font-family: Inter, Arial, sans-serif;
          color: var(--basic-text);
          background: #ffffff;
          overflow: hidden;
        }

        .oqlo-basic-page * {
          box-sizing: border-box;
        }

        .basic-container {
          width: min(1180px, 90%);
          margin: 0 auto;
        }

        /* HERO SECTION */

        .basic-hero {
          position: relative;
          padding: 95px 0 80px;
          // background:
          //   radial-gradient(
          //     circle at 80% 25%,
          //     rgba(64,145,218,.14),
          //     transparent 30%
          //   ),
          //   linear-gradient(120deg, #f1f7fd, #ffffff 70%);
          background:
            radial-gradient(circle at 80% 25%, rgba(61,155,233,.25), transparent 30%),
            linear-gradient(125deg, #081a2d, #102e4d 70%, #143d61);
          color: white;
        }

        .basic-hero-grid {
          display: grid;
          grid-template-columns: 1.05fr .95fr;
          align-items: center;
          gap: 55px;
        }

        .basic-label {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 9px 15px;
          border-radius: 30px;
          background: #e4f1fc;
          color: var(--basic-blue);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          margin-bottom: 24px;
        }

        .basic-label:before {
          content: "";
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--basic-blue);
        }

        .basic-hero h1 {
          max-width: 650px;
          margin: 0 0 22px;
          color: var(--basic-dark);
          font-size: clamp(39px, 5vw, 65px);
          line-height: 1.08;
          letter-spacing: -2.5px;
          font-weight: 800;
        }

        .basic-hero h1 span {
          color: var(--basic-blue);
        }

        .basic-hero-copy {
          max-width: 570px;
          color: var(--basic-muted);
          font-size: 16px;
          line-height: 1.9;
          margin: 0 0 30px;
        }

        /* BUTTON */

        .basic-primary-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 15px 23px;
          border-radius: 7px;
          background: var(--basic-blue);
          color: #ffffff;
          text-decoration: none;
          font-size: 13px;
          font-weight: 800;
          box-shadow: 0 9px 22px rgba(23,105,170,.18);
          transition: .25s ease;
        }

        .basic-primary-btn:hover {
          background: var(--basic-dark);
          transform: translateY(-3px);
        }

        .basic-primary-btn span {
          font-size: 18px;
        }

        /* IMAGE PREVIEW */

        .basic-preview-wrap {
          position: relative;
          padding: 18px;
          border: 1px solid #e3edf6;
          border-radius: 11px;
          // background: rgba(255,255,255,.8);
          background: #173d5d;
          box-shadow: 0 25px 70px rgba(35,83,125,.12);
        }

        .basic-preview-wrap:before {
          content: "";
          position: absolute;
          width: 100px;
          height: 100px;
          right: -25px;
          top: -25px;
          // border-radius: 22px;
          border-radius: 11px;
          background: #ffffff;
          opacity: 0.42;
          z-index: 0;
        }

        .basic-preview-image {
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

        .basic-preview-caption {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          padding: 17px 5px 2px;
          color: var(--basic-dark);
          font-size: 13px;
          font-weight: 800;
        }

        .basic-preview-caption span:last-child {
          color: var(--basic-muted);
          font-size: 11px;
          font-weight: 600;
        }

        /* INTRO SECTION */

        .basic-intro {
          padding: 80px 0 30px;
          text-align: center;
        }

        .basic-section-kicker {
          color: var(--basic-blue);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 13px;
        }

        .basic-intro h2,
        .basic-features-heading h2 {
          color: var(--basic-dark);
          font-size: clamp(29px, 4vw, 43px);
          line-height: 1.2;
          letter-spacing: -1.2px;
          margin: 0 0 16px;
        }

        .basic-intro p {
          max-width: 700px;
          margin: 0 auto;
          color: var(--basic-muted);
          font-size: 15px;
          line-height: 1.8;
        }

        /* FEATURES SECTION */

        .basic-features {
          padding: 55px 0 95px;
        }

        .basic-features-heading {
          max-width: 720px;
          margin: 0 auto 42px;
          text-align: center;
        }

        .basic-features-heading p {
          color: var(--basic-muted);
          font-size: 14px;
          line-height: 1.8;
          margin: 0;
        }

        .basic-feature-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .basic-feature-card {
          position: relative;
          min-height: 260px;
          padding: 28px 25px;
          border: 1px solid var(--basic-line);
          border-radius: 14px;
          background: #ffffff;
          transition: .3s ease;
          overflow: hidden;
        }

        /* BLUE LINE - HOVER ONLY */

        .basic-feature-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 0;
          height: 3px;
          background: var(--basic-blue);
          border-radius: 14px 14px 0 0;
          transition: width .4s ease;
          z-index: 2;
        }

        .basic-feature-card:hover::before {
          width: 100%;
        }

        .basic-feature-card:after {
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

        .basic-feature-card:hover {
          transform: translateY(-7px);
          border-color: #b9d7ef;
          box-shadow: 0 18px 40px rgba(26,85,135,.09);
        }

        .basic-feature-card:hover:after {
          background: #dceefa;
          transform: scale(1.4);
        }

        .basic-feature-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 23px;
        }

        .basic-feature-icon {
          display: grid;
          place-items: center;
          width: 49px;
          height: 49px;
          border-radius: 12px;
          background: #eaf4fc;
          font-size: 23px;
        }

        .basic-feature-number {
          color: #b7c7d6;
          font-size: 13px;
          font-weight: 800;
        }

        .basic-feature-card h3 {
          position: relative;
          z-index: 1;
          color: var(--basic-dark);
          font-size: 17px;
          line-height: 1.45;
          margin: 0 0 12px;
        }

        .basic-feature-card p {
          position: relative;
          z-index: 1;
          color: var(--basic-muted);
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        /* RESPONSIVE DESIGN */

        @media (max-width: 900px) {
          .basic-hero-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .basic-preview-wrap {
            max-width: 650px;
          }

          .basic-feature-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 600px) {
          .basic-hero {
            padding: 65px 0;
          }

          .basic-hero h1 {
            letter-spacing: -1.5px;
          }

          .basic-hero-copy {
            font-size: 14px;
          }

          .basic-feature-grid {
            grid-template-columns: 1fr;
          }

          .basic-feature-card {
            min-height: auto;
          }
        }
      `}</style>

      <section className="basic-hero">
        <div className="basic-container basic-hero-grid">
          <div>
            <div className="basic-label">
              OQLO BASIC PLAN
            </div>

            <h1>
              Basic Plan:
              <br />
              <span>Essential Tools,</span>
              <br />
              Simple & Affordable.
            </h1>

            <p className="basic-hero-copy">
              Get all the essential tools you need at an affordable
              price. Perfect for individuals and small teams looking
              for a simple, hassle-free experience.
            </p>

            <a
              className="basic-primary-btn"
              href="/contact"
            >
              Get Free Demo <span>→</span>
            </a>
          </div>

          <div className="basic-preview-wrap">
            <img
              className="basic-preview-image"
              src={basic}
              alt="OQLO Basic Plan Preview"
            />

            <div className="basic-preview-caption">
              <span>Basic Plan Preview</span>
              <span>OQLO Geospatial Platform</span>
            </div>
          </div>
        </div>
      </section>

      <section className="basic-intro basic-container">
        <div className="basic-section-kicker">
          Simple. Essential. Effective.
        </div>

        <h2>
          Advanced Solutions for Maximum Impact
        </h2>

        <p>
          Essential geospatial visualization, digital twin access,
          measurement and collaboration tools — designed for a
          straightforward experience.
        </p>
      </section>

      <section className="basic-features">
        <div className="basic-container">
          <div className="basic-feature-grid">
            {features.map((feature) => (
              <article
                className="basic-feature-card"
                key={feature.number}
              >
                <div className="basic-feature-top">
                  <div className="basic-feature-icon">
                    {feature.icon}
                  </div>

                  <span className="basic-feature-number">
                    {feature.number}
                  </span>
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Basic;






// import React from "react";
// import basic from "../../assets/images/basic.png";

// function Basic() {
//   const features = [
//     {
//       number: "01",
//       icon: "🌍",
//       title: "Essential Geospatial Tools for Basic Needs",
//       description:
//         "Designed for users that need essential geospatial visualization tools without complexity. Gain access to digital twin technology with fundamental tools for measurement and sharing, ensuring a simple yet effective experience."
//     },
//     {
//       number: "02",
//       icon: "🧊",
//       title: "3D Digital Twin Visualization",
//       description:
//         "View point clouds and orthomosaics with ease, allowing you to analyze boundaries, layouts, and spatial data for better understanding and planning."
//     },
//     {
//       number: "03",
//       icon: "📐",
//       title: "Core Measurement Tools",
//       description:
//         "Perform essential measurements such as area calculations, point, circle, height and line distance measurements, and add relevant annotations."
//     },
//     {
//       number: "04",
//       icon: "🤝",
//       title: "Easy Data Sharing & Collaboration",
//       description:
//         "Share digital twin visualizations and collaborate seamlessly with basic annotation and markup tools."
//     },
//     {
//       number: "05",
//       icon: "☁️",
//       title: "Reliable Data Storage & Access",
//       description:
//         "Store and access your raw images and geospatial data with up to 10GB of secure storage, ensuring your key insights are always available when needed."
//     },
//     {
//       number: "06",
//       icon: "✉️",
//       title: "Standard Support for Smooth Operations",
//       description:
//         "Receive email-based support to assist with any queries or troubleshooting, ensuring a hassle-free user experience."
//     }
//   ];

//   return (
//     <main className="oqlo-basic-page">
//       <style>{`
//         .oqlo-basic-page {
//           --basic-blue: #1769aa;
//           --basic-dark: #12385c;
//           --basic-light-blue: #eaf4fc;
//           --basic-text: #263b50;
//           --basic-muted: #718096;
//           --basic-line: #e5edf5;

//           font-family: Inter, Arial, sans-serif;
//           color: var(--basic-text);
//           background: #ffffff;
//           overflow: hidden;
//         }

//         .oqlo-basic-page * {
//           box-sizing: border-box;
//         }

//         .basic-container {
//           width: min(1180px, 90%);
//           margin: 0 auto;
//         }

//         /* HERO SECTION */

//         .basic-hero {
//           position: relative;
//           padding: 90px 0 80px;
//           background:
//             radial-gradient(
//               circle at 80% 25%,
//               rgba(64,145,218,.14),
//               transparent 30%
//             ),
//             linear-gradient(120deg, #f1f7fd, #ffffff 70%);
//         }

//         .basic-hero-grid {
//           display: grid;
//           grid-template-columns: 1.05fr .95fr;
//           align-items: center;
//           gap: 55px;
//         }

//         .basic-label {
//           display: inline-flex;
//           align-items: center;
//           gap: 9px;
//           padding: 9px 15px;
//           border-radius: 30px;
//           background: #e4f1fc;
//           color: var(--basic-blue);
//           font-size: 11px;
//           font-weight: 800;
//           letter-spacing: 1.5px;
//           text-transform: uppercase;
//           margin-bottom: 24px;
//         }

//         .basic-label:before {
//           content: "";
//           width: 7px;
//           height: 7px;
//           border-radius: 50%;
//           background: var(--basic-blue);
//         }

//         .basic-hero h1 {
//           max-width: 650px;
//           margin: 0 0 22px;
//           color: var(--basic-dark);
//           font-size: clamp(39px, 5vw, 65px);
//           line-height: 1.08;
//           letter-spacing: -2.5px;
//           font-weight: 800;
//         }

//         .basic-hero h1 span {
//           color: var(--basic-blue);
//         }

//         .basic-hero-copy {
//           max-width: 570px;
//           color: var(--basic-muted);
//           font-size: 16px;
//           line-height: 1.9;
//           margin: 0 0 30px;
//         }

//         /* BUTTON */

//         .basic-primary-btn {
//           display: inline-flex;
//           align-items: center;
//           justify-content: center;
//           gap: 12px;
//           padding: 15px 23px;
//           border-radius: 7px;
//           background: var(--basic-blue);
//           color: #ffffff;
//           text-decoration: none;
//           font-size: 13px;
//           font-weight: 800;
//           box-shadow: 0 9px 22px rgba(23,105,170,.18);
//           transition: .25s ease;
//         }

//         .basic-primary-btn:hover {
//           background: var(--basic-dark);
//           transform: translateY(-3px);
//         }

//         .basic-primary-btn span {
//           font-size: 18px;
//         }

//         /* IMAGE PREVIEW */

//         .basic-preview-wrap {
//           position: relative;
//           padding: 18px;
//           border: 1px solid #e3edf6;
//           border-radius: 22px;
//           background: rgba(255,255,255,.8);
//           box-shadow: 0 25px 70px rgba(35,83,125,.12);
//         }

//         .basic-preview-wrap:before {
//           content: "";
//           position: absolute;
//           width: 100px;
//           height: 100px;
//           right: -25px;
//           top: -25px;
//           border-radius: 22px;
//           background: #1769aa;
//           opacity: .12;
//           z-index: 0;
//         }

//         .basic-preview-image {
//           position: relative;
//           z-index: 1;
//           display: block;
//           width: 100%;
//           height: auto;
//           min-height: 260px;
//           object-fit: cover;
//           border-radius: 13px;
//           background: #e8f0f7;
//         }

//         .basic-preview-caption {
//           position: relative;
//           z-index: 1;
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 15px;
//           padding: 17px 5px 2px;
//           color: var(--basic-dark);
//           font-size: 13px;
//           font-weight: 800;
//         }

//         .basic-preview-caption span:last-child {
//           color: var(--basic-muted);
//           font-size: 11px;
//           font-weight: 600;
//         }

//         /* INTRO SECTION */

//         .basic-intro {
//           padding: 80px 0 30px;
//           text-align: center;
//         }

//         .basic-section-kicker {
//           color: var(--basic-blue);
//           font-size: 11px;
//           font-weight: 800;
//           letter-spacing: 2px;
//           text-transform: uppercase;
//           margin-bottom: 13px;
//         }

//         .basic-intro h2,
//         .basic-features-heading h2 {
//           color: var(--basic-dark);
//           font-size: clamp(29px, 4vw, 43px);
//           line-height: 1.2;
//           letter-spacing: -1.2px;
//           margin: 0 0 16px;
//         }

//         .basic-intro p {
//           max-width: 700px;
//           margin: 0 auto;
//           color: var(--basic-muted);
//           font-size: 15px;
//           line-height: 1.8;
//         }

//         /* FEATURES SECTION */

//         .basic-features {
//           padding: 55px 0 95px;
//         }

//         .basic-features-heading {
//           max-width: 720px;
//           margin: 0 auto 42px;
//           text-align: center;
//         }

//         .basic-features-heading p {
//           color: var(--basic-muted);
//           font-size: 14px;
//           line-height: 1.8;
//           margin: 0;
//         }

//         .basic-feature-grid {
//           display: grid;
//           grid-template-columns: repeat(3, minmax(0, 1fr));
//           gap: 20px;
//         }

//         .basic-feature-card {
//           position: relative;
//           min-height: 260px;
//           padding: 28px 25px;
//           border: 1px solid var(--basic-line);
//           border-radius: 14px;
//           background: #ffffff;
//           transition: .3s ease;
//           overflow: hidden;
//         }

//         .basic-feature-card:after {
//           content: "";
//           position: absolute;
//           width: 100px;
//           height: 100px;
//           right: -45px;
//           bottom: -50px;
//           border-radius: 50%;
//           background: #edf6fd;
//           transition: .3s ease;
//         }

//         .basic-feature-card:hover {
//           transform: translateY(-7px);
//           border-color: #b9d7ef;
//           box-shadow: 0 18px 40px rgba(26,85,135,.09);
//         }

//         .basic-feature-card:hover:after {
//           background: #dceefa;
//           transform: scale(1.4);
//         }

//         .basic-feature-top {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           margin-bottom: 23px;
//         }

//         .basic-feature-icon {
//           display: grid;
//           place-items: center;
//           width: 49px;
//           height: 49px;
//           border-radius: 12px;
//           background: #eaf4fc;
//           font-size: 23px;
//         }

//         .basic-feature-number {
//           color: #b7c7d6;
//           font-size: 13px;
//           font-weight: 800;
//         }

//         .basic-feature-card h3 {
//           position: relative;
//           z-index: 1;
//           color: var(--basic-dark);
//           font-size: 17px;
//           line-height: 1.45;
//           margin: 0 0 12px;
//         }

//         .basic-feature-card p {
//           position: relative;
//           z-index: 1;
//           color: var(--basic-muted);
//           font-size: 13px;
//           line-height: 1.8;
//           margin: 0;
//         }

//         /* RESPONSIVE DESIGN */

//         @media (max-width: 900px) {
//           .basic-hero-grid {
//             grid-template-columns: 1fr;
//             gap: 40px;
//           }

//           .basic-preview-wrap {
//             max-width: 650px;
//           }

//           .basic-feature-grid {
//             grid-template-columns: repeat(2, minmax(0, 1fr));
//           }
//         }

//         @media (max-width: 600px) {
//           .basic-hero {
//             padding: 65px 0;
//           }

//           .basic-hero h1 {
//             letter-spacing: -1.5px;
//           }

//           .basic-hero-copy {
//             font-size: 14px;
//           }

//           .basic-feature-grid {
//             grid-template-columns: 1fr;
//           }

//           .basic-feature-card {
//             min-height: auto;
//           }
//         }
//       `}</style>

//       {/* HERO SECTION */}

//       <section className="basic-hero">
//         <div className="basic-container basic-hero-grid">
//           <div>
//             <div className="basic-label">
//               OQLO BASIC PLAN
//             </div>

//             <h1>
//               Basic Plan:
//               <br />
//               <span>Essential Tools,</span>
//               <br />
//               Simple & Affordable.
//             </h1>

//             <p className="basic-hero-copy">
//               Get all the essential tools you need at an affordable
//               price. Perfect for individuals and small teams looking
//               for a simple, hassle-free experience.
//             </p>

//             <a
//               className="basic-primary-btn"
//               href="/contact"
//             >
//               Get Free Demo <span>→</span>
//             </a>
//           </div>

//           <div className="basic-preview-wrap">
//             <img
//               className="basic-preview-image"
//               src={basic}
//               alt="OQLO Basic Plan Preview"
//             />

//             <div className="basic-preview-caption">
//               <span>Basic Plan Preview</span>
//               <span>OQLO Geospatial Platform</span>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* INTRO SECTION */}

//       <section className="basic-intro basic-container">
//         <div className="basic-section-kicker">
//           Simple. Essential. Effective.
//         </div>

//         <h2>
//           Advanced Solutions for Maximum Impact
//         </h2>

//         <p>
//           Essential geospatial visualization, digital twin access,
//           measurement and collaboration tools — designed for a
//           straightforward experience.
//         </p>
//       </section>

//       {/* FEATURES SECTION */}

//       <section className="basic-features">
//         <div className="basic-container">
//           <div className="basic-feature-grid">
//             {features.map((feature) => (
//               <article
//                 className="basic-feature-card"
//                 key={feature.number}
//               >
//                 <div className="basic-feature-top">
//                   <div className="basic-feature-icon">
//                     {feature.icon}
//                   </div>

//                   <span className="basic-feature-number">
//                     {feature.number}
//                   </span>
//                 </div>

//                 <h3>{feature.title}</h3>

//                 <p>{feature.description}</p>
//               </article>
//             ))}
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }

// export default Basic;







// import React from "react";
// import basic from "../../assets/images/basic.png";
// function Basic() {
//   const features = [
//     {
//       number: "01",
//       icon: "🌍",
//       title: "Essential Geospatial Tools for Basic Needs",
//       description:
//         "Designed for users that need essential geospatial visualization tools without complexity. Gain access to digital twin technology with fundamental tools for measurement and sharing, ensuring a simple yet effective experience."
//     },
//     {
//       number: "02",
//       icon: "🧊",
//       title: "3D Digital Twin Visualization",
//       description:
//         "View point clouds and orthomosaics with ease, allowing you to analyze boundaries, layouts, and spatial data for better understanding and planning."
//     },
//     {
//       number: "03",
//       icon: "📐",
//       title: "Core Measurement Tools",
//       description:
//         "Perform essential measurements such as area calculations, point, circle, height and line distance measurements, and add relevant annotations."
//     },
//     {
//       number: "04",
//       icon: "🤝",
//       title: "Easy Data Sharing & Collaboration",
//       description:
//         "Share digital twin visualizations and collaborate seamlessly with basic annotation and markup tools."
//     },
//     {
//       number: "05",
//       icon: "☁️",
//       title: "Reliable Data Storage & Access",
//       description:
//         "Store and access your raw images and geospatial data with up to 10GB of secure storage, ensuring your key insights are always available when needed."
//     },
//     {
//       number: "06",
//       icon: "✉️",
//       title: "Standard Support for Smooth Operations",
//       description:
//         "Receive email-based support to assist with any queries or troubleshooting, ensuring a hassle-free user experience."
//     }
//   ];

//   return (
//     <main className="oqlo-basic-page">
//       <style>{`
//         .oqlo-basic-page {
//           --basic-blue: #1769aa;
//           --basic-dark: #12385c;
//           --basic-orange: #f39a50;
//           --basic-text: #263b50;
//           --basic-muted: #718096;
//           --basic-line: #e5edf5;
//           font-family: Inter, Arial, sans-serif;
//           color: var(--basic-text);
//           background: #fff;
//           overflow: hidden;
//         }

//         .oqlo-basic-page * {
//           box-sizing: border-box;
//         }

//         .basic-container {
//           width: min(1180px, 90%);
//           margin: 0 auto;
//         }

//         .basic-hero {
//           position: relative;
//           padding: 90px 0 80px;
//           background:
//             radial-gradient(circle at 80% 25%, rgba(64,145,218,.14), transparent 30%),
//             linear-gradient(120deg, #f1f7fd, #fff 70%);
//         }

//         .basic-hero-grid {
//           display: grid;
//           grid-template-columns: 1.05fr .95fr;
//           align-items: center;
//           gap: 55px;
//         }

//         .basic-label {
//           display: inline-flex;
//           align-items: center;
//           gap: 9px;
//           padding: 9px 15px;
//           border-radius: 30px;
//           background: #e4f1fc;
//           color: var(--basic-blue);
//           font-size: 11px;
//           font-weight: 800;
//           letter-spacing: 1.5px;
//           text-transform: uppercase;
//           margin-bottom: 24px;
//         }

//         .basic-label:before {
//           content: "";
//           width: 7px;
//           height: 7px;
//           border-radius: 50%;
//           background: var(--basic-orange);
//         }

//         .basic-hero h1 {
//           max-width: 650px;
//           margin: 0 0 22px;
//           color: var(--basic-dark);
//           font-size: clamp(39px, 5vw, 65px);
//           line-height: 1.08;
//           letter-spacing: -2.5px;
//           font-weight: 800;
//         }

//         .basic-hero h1 span {
//           color: var(--basic-blue);
//         }

//         .basic-hero-copy {
//           max-width: 570px;
//           color: var(--basic-muted);
//           font-size: 16px;
//           line-height: 1.9;
//           margin: 0 0 30px;
//         }

//         .basic-primary-btn {
//           display: inline-flex;
//           align-items: center;
//           justify-content: center;
//           gap: 12px;
//           padding: 15px 23px;
//           border-radius: 7px;
//           background: var(--basic-blue);
//           color: #fff;
//           text-decoration: none;
//           font-size: 13px;
//           font-weight: 800;
//           box-shadow: 0 9px 22px rgba(23,105,170,.18);
//           transition: .25s ease;
//         }

//         .basic-primary-btn:hover {
//           background: var(--basic-dark);
//           transform: translateY(-3px);
//         }

//         .basic-primary-btn span {
//           font-size: 18px;
//         }

//         .basic-preview-wrap {
//           position: relative;
//           padding: 18px;
//           border: 1px solid #e3edf6;
//           border-radius: 22px;
//           background: rgba(255,255,255,.8);
//           box-shadow: 0 25px 70px rgba(35,83,125,.12);
//         }

//         .basic-preview-wrap:before {
//           content: "";
//           position: absolute;
//           width: 100px;
//           height: 100px;
//           right: -25px;
//           top: -25px;
//           border-radius: 22px;
//           background: #f9b477;
//           opacity: .35;
//           z-index: 0;
//         }

//         .basic-preview-image {
//           position: relative;
//           z-index: 1;
//           display: block;
//           width: 100%;
//           height: auto;
//           min-height: 260px;
//           object-fit: cover;
//           border-radius: 13px;
//           background: #e8f0f7;
//         }

//         .basic-preview-caption {
//           position: relative;
//           z-index: 1;
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 15px;
//           padding: 17px 5px 2px;
//           color: var(--basic-dark);
//           font-size: 13px;
//           font-weight: 800;
//         }

//         .basic-preview-caption span:last-child {
//           color: var(--basic-muted);
//           font-size: 11px;
//           font-weight: 600;
//         }

//         .basic-intro {
//           padding: 80px 0 30px;
//           text-align: center;
//         }

//         .basic-section-kicker {
//           color: var(--basic-orange);
//           font-size: 11px;
//           font-weight: 800;
//           letter-spacing: 2px;
//           text-transform: uppercase;
//           margin-bottom: 13px;
//         }

//         .basic-intro h2,
//         .basic-features-heading h2 {
//           color: var(--basic-dark);
//           font-size: clamp(29px, 4vw, 43px);
//           line-height: 1.2;
//           letter-spacing: -1.2px;
//           margin: 0 0 16px;
//         }

//         .basic-intro p {
//           max-width: 700px;
//           margin: 0 auto;
//           color: var(--basic-muted);
//           font-size: 15px;
//           line-height: 1.8;
//         }

//         .basic-features {
//           padding: 55px 0 95px;
//         }

//         .basic-features-heading {
//           max-width: 720px;
//           margin: 0 auto 42px;
//           text-align: center;
//         }

//         .basic-features-heading p {
//           color: var(--basic-muted);
//           font-size: 14px;
//           line-height: 1.8;
//           margin: 0;
//         }

//         .basic-feature-grid {
//           display: grid;
//           grid-template-columns: repeat(3, minmax(0, 1fr));
//           gap: 20px;
//         }

//         .basic-feature-card {
//           position: relative;
//           min-height: 260px;
//           padding: 28px 25px;
//           border: 1px solid var(--basic-line);
//           border-radius: 14px;
//           background: #fff;
//           transition: .3s ease;
//           overflow: hidden;
//         }

//         .basic-feature-card:after {
//           content: "";
//           position: absolute;
//           width: 100px;
//           height: 100px;
//           right: -45px;
//           bottom: -50px;
//           border-radius: 50%;
//           background: #edf6fd;
//           transition: .3s ease;
//         }

//         .basic-feature-card:hover {
//           transform: translateY(-7px);
//           border-color: #b9d7ef;
//           box-shadow: 0 18px 40px rgba(26,85,135,.09);
//         }

//         .basic-feature-card:hover:after {
//           background: #dceefa;
//           transform: scale(1.4);
//         }

//         .basic-feature-top {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           margin-bottom: 23px;
//         }

//         .basic-feature-icon {
//           display: grid;
//           place-items: center;
//           width: 49px;
//           height: 49px;
//           border-radius: 12px;
//           background: #eaf4fc;
//           font-size: 23px;
//         }

//         .basic-feature-number {
//           color: #b7c7d6;
//           font-size: 13px;
//           font-weight: 800;
//         }

//         .basic-feature-card h3 {
//           position: relative;
//           z-index: 1;
//           color: var(--basic-dark);
//           font-size: 17px;
//           line-height: 1.45;
//           margin: 0 0 12px;
//         }

//         .basic-feature-card p {
//           position: relative;
//           z-index: 1;
//           color: var(--basic-muted);
//           font-size: 13px;
//           line-height: 1.8;
//           margin: 0;
//         }

//         .basic-storage-strip {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 25px;
//           padding: 28px 32px;
//           border-radius: 15px;
//           background: linear-gradient(110deg, #12385c, #1769aa);
//           color: #fff;
//           margin-top: 40px;
//         }

//         .basic-storage-strip h3 {
//           margin: 0 0 7px;
//           font-size: 20px;
//         }

//         .basic-storage-strip p {
//           margin: 0;
//           color: #d7e8f6;
//           font-size: 13px;
//           line-height: 1.7;
//         }

//         .basic-storage-value {
//           flex-shrink: 0;
//           padding: 13px 20px;
//           border: 1px solid rgba(255,255,255,.3);
//           border-radius: 10px;
//           font-size: 27px;
//           font-weight: 800;
//         }

//         .basic-bottom-cta {
//           padding: 0 0 90px;
//         }

//         .basic-cta-inner {
//           padding: 55px 25px;
//           text-align: center;
//           border: 1px solid #e2edf6;
//           border-radius: 18px;
//           background: linear-gradient(120deg, #f1f7fd, #fff9f3);
//         }

//         .basic-cta-inner h2 {
//           color: var(--basic-dark);
//           font-size: clamp(25px, 3vw, 35px);
//           margin: 0 0 12px;
//         }

//         .basic-cta-inner p {
//           color: var(--basic-muted);
//           font-size: 14px;
//           line-height: 1.8;
//           margin: 0 auto 23px;
//         }

//         @media (max-width: 900px) {
//           .basic-hero-grid {
//             grid-template-columns: 1fr;
//             gap: 40px;
//           }

//           .basic-preview-wrap {
//             max-width: 650px;
//           }

//           .basic-feature-grid {
//             grid-template-columns: repeat(2, minmax(0, 1fr));
//           }
//         }

//         @media (max-width: 600px) {
//           .basic-hero {
//             padding: 65px 0;
//           }

//           .basic-hero h1 {
//             letter-spacing: -1.5px;
//           }

//           .basic-hero-copy {
//             font-size: 14px;
//           }

//           .basic-feature-grid {
//             grid-template-columns: 1fr;
//           }

//           .basic-feature-card {
//             min-height: auto;
//           }

//           .basic-storage-strip {
//             align-items: flex-start;
//             flex-direction: column;
//             padding: 24px;
//           }

//           .basic-storage-value {
//             font-size: 23px;
//           }
//         }
//       `}</style>

//       <section className="basic-hero">
//         <div className="basic-container basic-hero-grid">
//           <div>
//             <div className="basic-label">OQLO BASIC PLAN</div>

//             <h1>
//               Basic Plan:
//               <br />
//               <span>Essential Tools,</span>
//               <br />
//               Simple & Affordable.
//             </h1>

//             <p className="basic-hero-copy">
//               Get all the essential tools you need at an affordable
//               price. Perfect for individuals and small teams looking
//               for a simple, hassle-free experience.
//             </p>

//             <a
//               className="basic-primary-btn"
//               href="/contact"
//             >
//               Get Free Demo <span>→</span>
//             </a>
//           </div>

//           <div className="basic-preview-wrap">
//             <img
//               className="basic-preview-image"
//               // src="https://www.oqlo.ai/assets/Basic_img-B9nm_KCT.png"
//               src="basic"
//               alt="OQLO Basic Plan Preview"
//             />

//             <div className="basic-preview-caption">
//               <span>Basic Plan Preview</span>
//               <span>OQLO Geospatial Platform</span>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="basic-intro basic-container">
//         <div className="basic-section-kicker">Simple. Essential. Effective.</div>
//         <h2>Advanced Solutions for Maximum Impact</h2>
//         <p>
//           Essential geospatial visualization, digital twin access,
//           measurement and collaboration tools — designed for a
//           straightforward experience.
//         </p>
//       </section>

//       <section className="basic-features">
//         <div className="basic-container">
//           {/* <div className="basic-features-heading">
//             <div className="basic-section-kicker">What’s Included</div>
//             <h2>Everything You Need to Get Started</h2>
//             <p>
//               Access the essential tools for viewing, measuring,
//               sharing and managing your geospatial data.
//             </p>
//           </div> */}

//           <div className="basic-feature-grid">
//             {features.map((feature) => (
//               <article className="basic-feature-card" key={feature.number}>
//                 <div className="basic-feature-top">
//                   <div className="basic-feature-icon">{feature.icon}</div>
//                   <span className="basic-feature-number">{feature.number}</span>
//                 </div>

//                 <h3>{feature.title}</h3>
//                 <p>{feature.description}</p>
//               </article>
//             ))}
//           </div>

//           {/* <div className="basic-storage-strip">
//             <div>
//               <h3>Reliable Data Storage & Access</h3>
//               <p>
//                 Store and access your raw images and geospatial data
//                 with secure storage.
//               </p>
//             </div>
//             <div className="basic-storage-value">10GB</div>
//           </div> */}
//         </div>
//       </section>

//       {/* <section className="basic-bottom-cta">
//         <div className="basic-container">
//           <div className="basic-cta-inner">
//             <div className="basic-section-kicker">Start with OQLO</div>
//             <h2>Explore the Basic Plan</h2>
//             <p>
//               Get a closer look at the essential geospatial tools
//               available with OQLO Basic.
//             </p>
//             <a className="basic-primary-btn" href="https://www.oqlo.ai/contact">
//               Get Free Demo <span>→</span>
//             </a>
//           </div>
//         </div>
//       </section> */}
//     </main>
//   );
// }

// export default Basic;
