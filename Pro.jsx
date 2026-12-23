
// function Pro() {
//   return (
//     <div>
//       <h1>Welcome to Pro Services Page</h1>
//     </div>
//   );
// }

// export default Pro;



import React from "react";
// import proImage from "../../assets/images/pro.png";
import proImage from "../../assets/images/pro.svg";
function Pro() {
  const features = [
    {
      number: "01",
      icon: "🛰️",
      title: "Enhanced Digital Twin Access",
      description:
        "Gain access to detailed orthomosaics, point clouds, and boundary visualizations, plus additional layers like DSM (Digital Surface Model), DTM (Digital Terrain Model), Mesh and Contour Mapping."
    },
    {
      number: "02",
      icon: "📊",
      title: "Advanced Measurement & Analysis Tools",
      description:
        "Move beyond basic measurements with elevation profile analysis, importing, saving and loading measurements and enhanced annotation tools for better insights."
    },
    {
      number: "03",
      icon: "📦",
      title: "Volumetric Analysis for Smarter Decisions",
      description:
        "The Pro Plan includes 4 volumetric analyses executed by the OQLO team, helping businesses accurately assess stockpile volumes, excavation needs, and land changes."
    },
    {
      number: "04",
      icon: "☁️",
      title: "Expanded Data Storage & Accessibility",
      description:
        "With 30GB of secure storage, users can store more raw images, processed visualizations, and reports for easy access and retrieval."
    },
    {
      number: "05",
      icon: "👥",
      title: "Increased Collaboration for Teams",
      description:
        "Add up to 4 additional users for seamless teamwork by sharing reports, annotations, and geospatial insights effortlessly."
    },
    {
      number: "06",
      icon: "🎧",
      title: "Dedicated Business Hours Support",
      description:
        "Get access to priority support via email and calls during business hours, ensuring a smoother workflow and quick issue resolution."
    }
  ];

  return (
    <main className="oqlo-pro-page">
      <style>{`
        .oqlo-pro-page {
          --pro-navy: #091c32;
          --pro-navy2: #102d4c;
          --pro-blue: #2476C8;
          --pro-orange: #2476C8;
          --pro-text: #20364d;
          --pro-muted: #708197;
          font-family: Inter, Arial, sans-serif;
          color: var(--pro-text);
          background: #fff;
          overflow: hidden;
        }

        .oqlo-pro-page * {
          box-sizing: border-box;
        }

        .pro-container {
          width: min(1180px, 90%);
          margin: 0 auto;
        }

        .pro-hero {
          position: relative;
          isolation: isolate;
          padding: 95px 0 90px;
          background:
            radial-gradient(circle at 80% 25%, rgba(61,155,233,.25), transparent 30%),
            linear-gradient(125deg, #081a2d, #102e4d 70%, #143d61);
          color: white;
        }

        .pro-hero:before {
          content: "";
          position: absolute;
          z-index: -1;
          inset: 0;
          opacity: .15;
          background-image:
            linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px);
          background-size: 42px 42px;
          mask-image: linear-gradient(90deg, transparent, black);
        }

        .pro-hero-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 55px;
        }

        .pro-label {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 9px 15px;
          border: 1px solid rgba(91,175,241,.35);
          border-radius: 30px;
          color: #8fcaff;
          background: rgba(61,155,233,.1);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.6px;
          text-transform: uppercase;
          margin-bottom: 24px;
        }

        .pro-label:before {
          content: "";
          width: 7px;
          height: 7px;
          background: var(--pro-blue);
          border-radius: 50%;
        }

        .pro-hero h1 {
          max-width: 650px;
          margin: 0 0 22px;
          color: #fff;
          font-size: clamp(39px, 5vw, 64px);
          line-height: 1.08;
          letter-spacing: -2.5px;
          font-weight: 800;
        }

        .pro-hero h1 span {
          color: #64b6fa;
        }

        .pro-hero-copy {
          max-width: 570px;
          color: #c0d1e1;
          font-size: 16px;
          line-height: 1.9;
          margin: 0 0 30px;
        }

        .pro-primary-btn {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 15px 23px;
          border-radius: 7px;
          background: var(--pro-blue);
          color: #fff;
          text-decoration: none;
          font-size: 13px;
          font-weight: 900;
          transition: .25s ease;
        }

        .pro-primary-btn:hover {
          background: #64b6fa;
          color: #102d4c;
          transform: translateY(-3px);
        }

        .pro-primary-btn span {
          font-size: 18px;
        }

        .pro-preview-frame {
          position: relative;
          padding: 13px;
          border: 1px solid rgba(255,255,255,.18);
          border-radius: 19px;
          background: rgba(255,255,255,.08);
          box-shadow: 0 30px 80px rgba(0,0,0,.25);
        }

        .pro-preview-frame:before {
          content: "OQLO PRO";
          position: absolute;
          top: -15px;
          right: 22px;
          z-index: 2;
          padding: 8px 13px;
          border-radius: 5px;
          background: var(--pro-blue);
          color: #fff;
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 1.4px;
        }

        .pro-preview-image {
          display: block;
          width: 100%;
          height: auto;
          min-height: 260px;
          object-fit: cover;
          border-radius: 11px;
          background: #173d5d;
        }

        .pro-preview-caption {
          display: flex;
          justify-content: space-between;
          gap: 15px;
          padding: 16px 5px 3px;
          color: #fff;
          font-size: 12px;
          font-weight: 800;
        }

        .pro-preview-caption span:last-child {
          color: #9fb6cb;
          font-size: 11px;
          font-weight: 600;
        }

        .pro-highlights {
          padding: 28px 0;
          background: #f3f7fb;
          border-bottom: 1px solid #e7edf4;
        }

        .pro-highlights-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 15px;
        }

        .pro-highlight {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 17px 20px;
          border: 1px solid #e4ebf2;
          border-radius: 11px;
          background: #fff;
        }

        .pro-highlight-icon {
          display: grid;
          place-items: center;
          flex-shrink: 0;
          width: 43px;
          height: 43px;
          border-radius: 10px;
          background: #eaf4fd;
          font-size: 20px;
        }

        .pro-highlight strong {
          display: block;
          color: var(--pro-navy2);
          font-size: 19px;
          margin-bottom: 3px;
        }

        .pro-highlight span {
          color: var(--pro-muted);
          font-size: 11px;
        }

        .pro-intro {
          padding: 85px 0 40px;
          text-align: center;
        }

        .pro-kicker {
          color: #2476C8;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 14px;
        }

        .pro-intro h2,
        .pro-features-heading h2 {
          color: var(--pro-navy2);
          font-size: clamp(30px, 4vw, 44px);
          line-height: 1.2;
          letter-spacing: -1.3px;
          margin: 0 0 16px;
        }

        .pro-intro p {
          max-width: 720px;
          margin: 0 auto;
          color: var(--pro-muted);
          font-size: 15px;
          line-height: 1.8;
        }

        .pro-features {
          padding: 40px 0 95px;
        }

        .pro-features-heading {
          max-width: 700px;
          margin: 0 auto 42px;
          text-align: center;
        }

        .pro-features-heading p {
          color: var(--pro-muted);
          font-size: 14px;
          line-height: 1.8;
          margin: 0;
        }

        .pro-feature-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 19px;
        }

        .pro-feature-card {
          position: relative;
          min-height: 275px;
          padding: 27px 25px;
          border: 1px solid #e4eaf1;
          border-radius: 13px;
          background: #fff;
          transition: .3s ease;
          overflow: hidden;
        }

        .pro-feature-card:before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 3px;
          background: linear-gradient(90deg, #2476C8, #7bc4ff);
          transform: scaleX(0);
          transform-origin: left;
          transition: .3s ease;
        }

        .pro-feature-card:hover {
          transform: translateY(-7px);
          border-color: #c9dff1;
          box-shadow: 0 18px 42px rgba(12,49,83,.1);
        }

        .pro-feature-card:hover:before {
          transform: scaleX(1);
        }

        .pro-feature-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 23px;
        }

        .pro-feature-icon {
          display: grid;
          place-items: center;
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: #eaf4fd;
          font-size: 22px;
        }

        .pro-feature-number {
          color: #b8c7d6;
          font-size: 13px;
          font-weight: 900;
        }

        .pro-feature-card h3 {
          color: var(--pro-navy2);
          font-size: 17px;
          line-height: 1.45;
          margin: 0 0 12px;
        }

        .pro-feature-card p {
          color: var(--pro-muted);
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        .pro-volume-banner {
          display: grid;
          grid-template-columns: 1fr auto;
          align-items: center;
          gap: 25px;
          padding: 32px;
          margin-top: 35px;
          border-radius: 15px;
          background: linear-gradient(110deg, #0b2139, #164d79);
          color: #fff;
        }

        .pro-volume-banner small {
          display: block;
          color: #8fcaff;
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 1.7px;
          text-transform: uppercase;
          margin-bottom: 10px;
        }

        .pro-volume-banner h3 {
          margin: 0 0 8px;
          font-size: 22px;
        }

        .pro-volume-banner p {
          margin: 0;
          max-width: 650px;
          color: #c3d6e8;
          font-size: 13px;
          line-height: 1.8;
        }

        .pro-volume-number {
          display: grid;
          place-items: center;
          width: 110px;
          height: 110px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,.35);
          color: #fff;
          font-size: 37px;
          font-weight: 900;
          box-shadow: 0 0 0 10px rgba(255,255,255,.05);
        }

        .pro-volume-number span {
          display: block;
          margin-top: -23px;
          font-size: 10px;
          font-weight: 700;
          color: #b7d6ef;
        }

        .pro-bottom-cta {
          padding: 0 0 90px;
        }

        .pro-cta-inner {
          padding: 55px 25px;
          text-align: center;
          border-radius: 17px;
          background: #eef5fb;
          border: 1px solid #e0eaf3;
        }

        .pro-cta-inner h2 {
          color: var(--pro-navy2);
          font-size: clamp(25px, 3vw, 36px);
          margin: 0 0 12px;
        }

        .pro-cta-inner p {
          color: var(--pro-muted);
          font-size: 14px;
          line-height: 1.8;
          margin: 0 auto 23px;
        }

        @media (max-width: 900px) {
          .pro-hero-grid {
            grid-template-columns: 1fr;
            gap: 42px;
          }

          .pro-preview-frame {
            max-width: 650px;
          }

          .pro-feature-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 650px) {
          .pro-hero {
            padding: 65px 0;
          }

          .pro-hero h1 {
            letter-spacing: -1.5px;
          }

          .pro-hero-copy {
            font-size: 14px;
          }

          .pro-highlights-grid {
            grid-template-columns: 1fr;
          }

          .pro-feature-grid {
            grid-template-columns: 1fr;
          }

          .pro-feature-card {
            min-height: auto;
          }

          .pro-volume-banner {
            grid-template-columns: 1fr;
            padding: 25px;
          }

          .pro-volume-number {
            width: 90px;
            height: 90px;
            font-size: 31px;
          }
        }
      `}</style>

      <section className="pro-hero">
        <div className="pro-container pro-hero-grid">
          <div>
            <div className="pro-label">OQLO PROFESSIONAL PLAN</div>

            <h1>
              Pro Plan:
              <br />
              <span>Advanced Features</span>
              <br />
              for Power Users.
            </h1>

            <p className="pro-hero-copy">
              Unlock advanced features designed for professionals
              who need more power, flexibility, and efficiency.
              Take your projects to the next level with premium
              tools and capabilities.
            </p>

            <a
              className="pro-primary-btn"
              href="/contact"
            >
              Get Free Demo <span>→</span>
            </a>
          </div>

          <div className="pro-preview-frame">
            {/* <img
              className="pro-preview-image"
              // src="https://www.oqlo.ai/assets/pro-BmSYy49N.png"
               src="../../assets/images/pro.png"
              alt="OQLO Pro Plan Preview"
            /> */}
<img
  className="pro-preview-image"
  src={proImage}
  alt="OQLO Pro Plan Preview"
/>
            <div className="pro-preview-caption">
              <span>Pro Plan Preview</span>
              <span>Advanced Geospatial Tools</span>
            </div>
          </div>
        </div>
      </section>

      <section className="pro-highlights">
        <div className="pro-container pro-highlights-grid">
          <div className="pro-highlight">
            <div className="pro-highlight-icon">☁️</div>
            <div>
              <strong>30GB</strong>
              <span>Secure Data Storage</span>
            </div>
          </div>

          <div className="pro-highlight">
            <div className="pro-highlight-icon">📦</div>
            <div>
              <strong>4</strong>
              <span>Volumetric Analyses</span>
            </div>
          </div>

          <div className="pro-highlight">
            <div className="pro-highlight-icon">👥</div>
            <div>
              <strong>+4 Users</strong>
              <span>Additional Team Members</span>
            </div>
          </div>
        </div>
      </section>

      <section className="pro-features">
        <div className="pro-container">
          <div className="pro-features-heading">
            <div className="pro-kicker">Pro Plan Capabilities</div>
            <h2>Advanced Tools. Greater Possibilities.</h2>
            <p>
              Explore the advanced capabilities included in the
              OQLO Pro Plan.
            </p>
          </div>

          <div className="pro-feature-grid">
            {features.map((feature) => (
              <article className="pro-feature-card" key={feature.number}>
                <div className="pro-feature-top">
                  <div className="pro-feature-icon">{feature.icon}</div>
                  <span className="pro-feature-number">{feature.number}</span>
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

export default Pro;
