
import React from "react";
import { useNavigate } from "react-router-dom";

/* ---------- LOCAL PROJECT IMAGES ---------- */

// import Hampi1 from "../assets/images/Hampi1.jpg";
// import British1 from "../assets/images/british_residency_1.jpg";
// import Buddhavanam1 from "../assets/images/Buddhavanam_image_1.jpg";
// import Zresta1 from "../assets/images/zresta_villa_1.jpg";
import Hampi1 from "../assets/images/Hampi1.svg";
import British1 from "../assets/images/british_residency_1.svg";
import Buddhavanam1 from "../assets/images/Buddhavanam_image_1.svg";
import Zresta1 from "../assets/images/zresta_villa_1.svg";
/* ---------- PROJECT DATA ---------- */

const projects = [
  {
    projectId: "hampi", 
    title: "Hampi",
    category: "Heritage & Documentation",
    description:
      "Drone-based aerial mapping, site documentation and infrastructure monitoring for heritage locations.",
    image: Hampi1,
    alt: "Hampi heritage site drone survey and aerial documentation"
  },
  {
    projectId: "british-residency",
    title: "British Residency",
    category: "Heritage & 3D Mapping",
    description:
      "Building documentation, aerial survey and digital reality capture for architectural heritage.",
    image: British1,
    alt: "British Residency building documentation"
  },
  {
    projectId: "buddhawanam",
    title: "Buddhavanam",
    category: "Infrastructure & Survey",
    description:
      "Aerial inspection, site mapping and visual documentation of the Buddhavanam project.",
    image: Buddhavanam1,
    alt: "Buddhavanam project site documentation"
  },
  {
    projectId: "zresta-gold-fish-villas",
    title: "Zresta Gold Fish Villas",
    category: "Construction & Monitoring",
    description:
      "Drone-based construction site documentation and visual monitoring of residential villa developments.",
    image: Zresta1,
    alt: "Zresta Gold Fish Villas drone survey"
  }
];

/* ---------- FALLBACK IMAGE ---------- */

const fallbackImage =
  "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=1000&q=85";

/* ---------- IMAGE ERROR HANDLER ---------- */

function handleImageError(event) {
  const img = event.currentTarget;

  if (!img.dataset.fallback) {
    img.dataset.fallback = "true";
    img.src = fallbackImage;
  }
}

/* ---------- ONGOING PROJECTS COMPONENT ---------- */

export default function OngoingProjects() {
  const navigate = useNavigate();

  const openProject = (projectId) => {
    navigate(`/blogs?project=${encodeURIComponent(projectId)}`);
  };

  return (
    <section className="op-section">

      <style>{`

        .op-section,
        .op-section * {
          box-sizing: border-box;
        }

        /* ---------- MAIN SECTION ---------- */

        .op-section {
          width: 100%;
          padding: clamp(55px, 7vw, 100px) 0;
          background: #ffffff;
          color: #173b67;
          font-family: Inter, Arial, sans-serif;
          overflow: hidden;
        }

        .op-container {
          width: min(1200px, 90%);
          margin: 0 auto;
        }

        /* ---------- SECTION HEADING ---------- */

        .op-head {
          max-width: 750px;
          margin: 0 auto clamp(30px, 4vw, 55px);
          text-align: center;
        }

        .op-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          margin-bottom: 18px;
          padding: 9px 17px;
          color: #2878c7;
          background: #e9f4ff;
          border-radius: 30px;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: .18em;
          text-transform: uppercase;
        }

        .op-eyebrow::before {
          content: "";
          width: 7px;
          height: 7px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #2878c7;
        }

        .op-head h2 {
          margin: 0;
          color: #173b67;
          font-size: clamp(32px, 5vw, 62px);
          font-weight: 750;
          line-height: 1.1;
          letter-spacing: -.045em;
        }

        .op-head h2 span {
          color: #2878c7;
        }

        .op-head p {
          margin: 19px 0 0;
          color: #718096;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: .16em;
          text-transform: uppercase;
        }

        /* ---------- PROJECT GRID ---------- */

        .op-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 22px;
          width: 100%;
        }

        /* ---------- PROJECT CARD ---------- */

        .op-card {
          display: flex;
          flex-direction: column;
          width: 100%;
          min-width: 0;
          padding: 0;
          overflow: hidden;
          text-align: left;
          color: inherit;
          font: inherit;
          background: #ffffff;
          border: 1px solid #e5edf6;
          border-radius: 16px;
          cursor: pointer;
          box-shadow: 0 5px 22px rgba(23, 59, 103, .045);
          transition:
            transform .3s ease,
            box-shadow .3s ease,
            border-color .3s ease;
          -webkit-tap-highlight-color: transparent;
        }

        .op-card:hover,
        .op-card:focus-visible {
          transform: translateY(-7px);
          border-color: #2878c7;
          box-shadow: 0 18px 38px rgba(23, 59, 103, .12);
          outline: none;
        }

        .op-card:focus-visible {
          outline: 2px solid #2878c7;
          outline-offset: 4px;
        }

        /* ---------- PROJECT IMAGE ---------- */

        .op-image-wrapper {
          position: relative;
          width: 100%;
          aspect-ratio: 1.15 / 1;
          overflow: hidden;
          background: #eaf2fb;
          flex-shrink: 0;
        }

        .op-image-wrapper img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .6s ease;
        }

        .op-card:hover .op-image-wrapper img {
          transform: scale(1.07);
        }

        .op-image-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(15, 44, 76, .35),
            transparent 55%
          );
          pointer-events: none;
        }

        .op-project-number {
          position: absolute;
          top: 12px;
          left: 12px;
          max-width: calc(100% - 24px);
          padding: 7px 10px;
          color: #173b67;
          background: rgba(255,255,255,.93);
          border-radius: 6px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .08em;
        }

        /* ---------- PROJECT CONTENT ---------- */

        .op-info {
          display: flex;
          flex-direction: column;
          flex: 1;
          min-width: 0;
          padding: 21px 18px 22px;
        }

        .op-category {
          display: inline-block;
          align-self: flex-start;
          max-width: 100%;
          margin-bottom: 13px;
          padding: 6px 9px;
          color: #2878c7;
          background: #edf6ff;
          border-radius: 5px;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: .06em;
          line-height: 1.5;
          text-transform: uppercase;
          overflow-wrap: anywhere;
        }

        .op-info h3 {
          margin: 0 0 11px;
          color: #173b67;
          font-size: 18px;
          font-weight: 750;
          line-height: 1.35;
          letter-spacing: -.025em;
          overflow-wrap: anywhere;
        }

        .op-info p {
          flex: 1;
          margin: 0 0 20px;
          color: #718096;
          font-size: 12px;
          line-height: 1.8;
        }

        /* ---------- VIEW PROJECT LINK ---------- */

        .op-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 5px;
          padding-top: 15px;
          border-top: 1px solid #edf1f6;
          color: #2878c7;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: .08em;
          text-transform: uppercase;
        }

        .op-link span {
          flex-shrink: 0;
          font-size: 19px;
          transition: transform .25s ease;
        }

        .op-card:hover .op-link span {
          transform: translateX(5px);
        }

        /* ---------- LARGE TABLETS / SMALL LAPTOPS ---------- */

        @media (max-width: 1100px) {

          .op-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 24px;
          }

          .op-image-wrapper {
            aspect-ratio: 1.45 / 1;
          }

          .op-info {
            padding: 22px;
          }

          .op-info h3 {
            font-size: 20px;
          }

        }

        /* ---------- TABLET PORTRAIT ---------- */

        @media (min-width: 651px) and (max-width: 900px) {

          .op-container {
            width: 92%;
          }

          .op-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 18px;
          }

          .op-image-wrapper {
            aspect-ratio: 1.2 / 1;
          }

          .op-info {
            padding: 18px;
          }

          .op-info h3 {
            font-size: 18px;
          }

          .op-info p {
            font-size: 12px;
          }

        }

        /* ---------- MOBILE DEVICES ---------- */

        @media (max-width: 650px) {

          .op-section {
            padding: 65px 0;
          }

          .op-container {
            width: 92%;
          }

          .op-head {
            margin-bottom: 30px;
          }

          .op-eyebrow {
            margin-bottom: 14px;
            padding: 7px 13px;
            font-size: 9px;
          }

          .op-head h2 {
            font-size: clamp(29px, 7vw, 40px);
          }

          .op-head p {
            margin-top: 13px;
            font-size: 9px;
            letter-spacing: .09em;
          }

          .op-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
          }

          .op-card {
            border-radius: 11px;
          }

          .op-image-wrapper {
            aspect-ratio: 1 / 1;
          }

          .op-project-number {
            top: 8px;
            left: 8px;
            padding: 5px 7px;
            font-size: 8px;
          }

          .op-info {
            padding: 12px 10px 13px;
          }

          .op-category {
            margin-bottom: 9px;
            padding: 5px 6px;
            font-size: 7px;
            letter-spacing: .035em;
          }

          .op-info h3 {
            margin-bottom: 7px;
            font-size: clamp(12px, 3.2vw, 16px);
            line-height: 1.35;
          }

          .op-info p {
            margin-bottom: 12px;
            font-size: 10px;
            line-height: 1.6;
          }

          .op-link {
            padding-top: 10px;
            font-size: 8px;
            letter-spacing: .04em;
          }

          .op-link span {
            font-size: 15px;
          }

        }

        /* ---------- SMALL MOBILE DEVICES ---------- */

        @media (max-width: 380px) {

          .op-container {
            width: 94%;
          }

          .op-grid {
            gap: 9px;
          }

          .op-info {
            padding: 10px 8px 11px;
          }

          .op-category {
            font-size: 6.5px;
            padding: 4px 5px;
          }

          .op-info h3 {
            font-size: 12px;
          }

          .op-info p {
            font-size: 9px;
            line-height: 1.5;
          }

          .op-link {
            font-size: 7px;
          }

        }

        /* ---------- REDUCED MOTION ---------- */

        @media (prefers-reduced-motion: reduce) {

          .op-card,
          .op-image-wrapper img,
          .op-link span {
            transition: none;
          }

          .op-card:hover {
            transform: none;
          }

        }

      `}</style>

      <div className="op-container">

        {/* ---------- HEADER ---------- */}

        <header className="op-head">

          <span className="op-eyebrow">
            Our Work
          </span>

          <h2>
            Ongoing <span>Projects</span>
          </h2>

          <p>
            Geospatial Technology · Digital Reality
          </p>

        </header>

        {/* ---------- PROJECT CARDS ---------- */}

        <div className="op-grid">

          {projects.map((project, index) => (

            <button
              type="button"
              key={project.projectId}
              className="op-card"
              onClick={() => openProject(project.projectId)}
              aria-label={`Open ${project.title} project`}
            >

              <div className="op-image-wrapper">

                <img
                  src={project.image}
                  alt={project.alt}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  onError={handleImageError}
                />

                <div className="op-image-overlay"></div>

                <span className="op-project-number">
                  PROJECT 0{index + 1}
                </span>

              </div>

              <div className="op-info">

                <span className="op-category">
                  {project.category}
                </span>

                <h3>
                  {project.title}
                </h3>

                <p>
                  {project.description}
                </p>

                <div className="op-link">
                  View Project
                  <span>→</span>
                </div>

              </div>

            </button>

          ))}

        </div>

      </div>

    </section>
  );
}

