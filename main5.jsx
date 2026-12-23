import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// import villaOrtho from "../assets/images/Villa_Orthomosaic.png";
// import lidarImage from "../assets/images/lidar1.jpg";
// import meshImage from "../assets/images/meshdataset.png";
// import dsmImage from "../assets/images/agri_dsm.png";
// import contourImage from "../assets/images/nagavi_Contour.png";
// import measurementImage from "../assets/images/Capture1.png";
// import pointCloudImage from "../assets/images/Nagavi_Temple_Area_Pointcloud.png";
import villaOrtho from "../assets/images/Villa_Orthomosaic.svg";    
import lidarImage from "../assets/images/lidar1.svg";
import meshImage from "../assets/images/meshdataset.svg";
import dsmImage from "../assets/images/agri_dsm.svg";
import contourImage from "../assets/images/nagavi_Contour.svg";
import measurementImage from "../assets/images/Capture1.svg";
import pointCloudImage from "../assets/images/Nagavi_Temple_Area_Pointcloud.svg";

const processSteps = [
  {
    number: "01",
    category: "DATA CAPTURE",
    title: "Drone Survey & Data Capture",
    description:
      "Capture real-world environments through high-resolution drone imagery and systematic aerial survey workflows. Collect accurate visual data for mapping, reconstruction and project documentation.",
    details: [
      "High-resolution aerial imagery",
      "Nadir and oblique captures",
      "Site coverage and documentation",
    ],
    image: villaOrtho,
    imageTitle: "Aerial Survey & Orthomosaic",
    imageDescription:
      "Drone survey data captured for mapping and reconstruction.",
  },
  {
    number: "02",
    category: "SPATIAL DATA PROCESSING",
    title: "LiDAR & Point Cloud Processing",
    description:
      "Transform captured laser scan data into detailed spatial point clouds. Understand physical structures, terrain and site conditions through accurate 3D spatial representations.",
    details: [
      "LiDAR data processing",
      "3D point cloud generation",
      "Spatial data representation",
    ],
    image: lidarImage,
    imageTitle: "LiDAR Survey Processing",
    imageDescription:
      "Processed LiDAR data and spatial representations.",
  },
  {
    number: "03",
    category: "3D RECONSTRUCTION",
    title: "3D Mesh Reconstruction",
    description:
      "Convert overlapping drone images into detailed 3D representations. Reconstruct real-world environments through photogrammetry, textured meshes and digital surface geometry.",
    details: [
      "Image-based reconstruction",
      "3D mesh generation",
      "Textured 3D models",
    ],
    image: meshImage,
    imageTitle: "3D Mesh Reconstruction",
    imageDescription:
      "Three-dimensional model generated from survey data.",
  },
  {
    number: "04",
    category: "GEOSPATIAL ANALYSIS",
    title: "Terrain & Geospatial Analysis",
    description:
      "Understand the physical characteristics of surveyed environments using elevation models, terrain information and contour representations for mapping and spatial analysis.",
    details: [
      "Digital Surface Models",
      "Elevation visualization",
      "Terrain contour mapping",
    ],
    image: dsmImage,
    imageTitle: "Digital Surface Model",
    imageDescription:
      "Elevation and surface information from survey processing.",
  },
  {
    number: "05",
    category: "DIGITAL VISUALIZATION",
    title: "Digital Twin & Gaussian Visualization",
    description:
      "Transform processed spatial data into realistic digital environments. Explore captured locations through 3D visualization, Gaussian Splatting and immersive digital representations.",
    details: [
      "Gaussian Splatting",
      "3D scene visualization",
      "Immersive digital environments",
    ],
    image: pointCloudImage,
    imageTitle: "3D Spatial Visualization",
    imageDescription:
      "Detailed spatial representation of a surveyed environment.",
  },
  {
    number: "06",
    category: "MEASUREMENTS & DOCUMENTATION",
    title: "Survey Measurements & 2D Drawings",
    description:
      "Extract useful project information from processed survey outputs. Understand distances, areas, dimensions and site conditions through measurement tools and survey documentation.",
    details: [
      "Distance and area measurements",
      "Cross-section and profile analysis",
      "2D survey drawings",
    ],
    image: measurementImage,
    imageTitle: "Survey Measurement Output",
    imageDescription:
      "Distance and measurement information from survey data.",
  },
  {
    number: "07",
    category: "FINAL PROJECT DELIVERABLES",
    title: "Integrated Geospatial Deliverables",
    description:
      "Bring different survey outputs together into meaningful project deliverables. From orthomosaics and point clouds to DSM, contours and 3D models, provide spatial information ready for project understanding and documentation.",
    details: [
      "Orthomosaic and DSM",
      "Point clouds and contour maps",
      "3D models and spatial datasets",
    ],
    image: contourImage,
    imageTitle: "Final Survey Deliverables",
    imageDescription:
      "Processed terrain and mapping outputs for project documentation.",
  },
];

const Main5 = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = document.getElementById("oqlo-main6");

    if (!section) return;

    const panels = section.querySelectorAll("[data-process-panel]");

    if (!panels.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const activeEntries = entries.filter(
          (entry) => entry.isIntersecting
        );

        if (activeEntries.length === 0) return;

        const currentPanel = activeEntries.reduce((closest, entry) => {
          const currentDistance = Math.abs(
            entry.boundingClientRect.top +
              entry.boundingClientRect.height / 2 -
              window.innerHeight / 2
          );

          const closestDistance = Math.abs(
            closest.boundingClientRect.top +
              closest.boundingClientRect.height / 2 -
              window.innerHeight / 2
          );

          return currentDistance < closestDistance ? entry : closest;
        });

        const index = Number(
          currentPanel.target.getAttribute("data-process-panel")
        );

        setActiveIndex((previousIndex) =>
          previousIndex === index ? previousIndex : index
        );
      },
      {
        root: null,
        rootMargin: "-45% 0px -45% 0px",
        threshold: 0,
      }
    );

    panels.forEach((panel) => observer.observe(panel));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="oqlo-main6" id="oqlo-main6">
      <style>{`
        /* =========================================
           MAIN SECTION
        ========================================= */

        #oqlo-main6 {
          --m6-primary: #1683c7;
          --m6-orange: #f28b35;
          --m6-dark: #17212d;
          --m6-muted: #697581;

          /* Change this value if your navbar has a different height */
          --m6-navbar-height: var(--oqlo-navbar-height, 80px);

          width: 100%;
          position: relative;
          background: #ffffff;
          color: var(--m6-dark);
          padding: clamp(65px, 8vw, 105px) 5%;
          font-family: inherit;
          overflow: clip;
          isolation: isolate;
        }

        #oqlo-main6 *,
        #oqlo-main6 *::before,
        #oqlo-main6 *::after {
          box-sizing: border-box;
        }

        #oqlo-main6 .m6-container {
          max-width: 1380px;
          width: 100%;
          margin: 0 auto;
        }

        /* =========================================
           SECTION HEADER
        ========================================= */

        #oqlo-main6 .m6-header {
          width: 100%;
          max-width: 950px;
          margin: 0 auto clamp(50px, 7vw, 85px);
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        #oqlo-main6 .m6-eyebrow {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          color: #147dc1;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 22px;
        }

        #oqlo-main6 .m6-eyebrow::before,
        #oqlo-main6 .m6-eyebrow::after {
          content: "";
          width: 25px;
          height: 2px;
          background: var(--m6-orange);
        }

        #oqlo-main6 .m6-main-heading {
          width: 100%;
          font-size: clamp(34px, 5vw, 64px);
          line-height: 1.12;
          letter-spacing: clamp(-2px, -0.15vw, -1px);
          font-weight: 600;
          color: var(--m6-dark);
          margin: 0 auto 24px;
          text-align: center;
          overflow-wrap: break-word;
        }

        #oqlo-main6 .m6-main-heading span {
          color: var(--m6-primary);
        }

        #oqlo-main6 .m6-main-description {
          width: 100%;
          max-width: 760px;
          color: #6d7884;
          font-size: clamp(14px, 1.3vw, 17px);
          line-height: 1.85;
          margin: 0 auto;
          text-align: center;
        }

        /* =========================================
           MAIN GRID
        ========================================= */

        #oqlo-main6 .m6-grid {
          display: grid;
          grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
          gap: clamp(35px, 6vw, 85px);
          align-items: start;
          position: relative;
        }

        /* =========================================
           LEFT TEXT COLUMN
        ========================================= */

        #oqlo-main6 .m6-left {
          width: 100%;
          min-width: 0;
          position: relative;
        }

        #oqlo-main6 .m6-panel {
          min-height: 85vh;
          display: flex;
          align-items: center;
          padding: 50px 0;
          position: relative;
        }

        #oqlo-main6 .m6-panel-content {
          max-width: 510px;
          width: 100%;
          opacity: 0.30;
          transform: translateY(25px);
          transition:
            opacity 0.5s ease,
            transform 0.5s ease;
        }

        #oqlo-main6 .m6-panel.is-active .m6-panel-content {
          opacity: 1;
          transform: translateY(0);
        }

        /* =========================================
           STEP NUMBER AND CATEGORY
        ========================================= */

        #oqlo-main6 .m6-step-top {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 15px;
          margin-bottom: 25px;
        }

        #oqlo-main6 .m6-step-number {
          font-size: 14px;
          font-weight: 700;
          color: var(--m6-primary);
          letter-spacing: 1px;
        }

        #oqlo-main6 .m6-step-line {
          width: 35px;
          height: 1px;
          background: #d5dce3;
          flex-shrink: 0;
        }

        #oqlo-main6 .m6-category {
          color: #7c8792;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.7px;
        }

        /* =========================================
           TITLE AND DESCRIPTION
        ========================================= */

        #oqlo-main6 .m6-title {
          font-size: clamp(27px, 3vw, 39px);
          line-height: 1.2;
          letter-spacing: -1.1px;
          font-weight: 600;
          color: var(--m6-dark);
          margin: 0 0 22px;
          overflow-wrap: break-word;
        }

        #oqlo-main6 .m6-description {
          font-size: 15px;
          line-height: 1.9;
          color: var(--m6-muted);
          margin: 0 0 25px;
        }

        /* =========================================
           DETAILS
        ========================================= */

        #oqlo-main6 .m6-details {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 30px;
        }

        #oqlo-main6 .m6-detail {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          color: #465361;
          font-size: 13px;
          font-weight: 500;
          line-height: 1.6;
        }

        #oqlo-main6 .m6-detail-dot {
          width: 7px;
          height: 7px;
          flex-shrink: 0;
          margin-top: 6px;
          border-radius: 50%;
          background: var(--m6-primary);
          box-shadow: 0 0 0 4px #eaf5fc;
        }

        /* =========================================
           LINK
        ========================================= */

        #oqlo-main6 .m6-link {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          color: #147dc1;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          transition: gap 0.3s ease;
        }

        #oqlo-main6 .m6-link:hover {
          gap: 19px;
        }

        #oqlo-main6 .m6-link-arrow {
          font-size: 19px;
        }

        /* =========================================
           RIGHT IMAGE COLUMN
           IMAGE ALWAYS STAYS BELOW NAVBAR
        ========================================= */

        #oqlo-main6 .m6-right {
          width: 100%;
          min-width: 0;

          height: calc(100svh - var(--m6-navbar-height));

          position: sticky;
          top: var(--m6-navbar-height);

          align-self: start;

          display: flex;
          flex-direction: column;
          justify-content: center;

          z-index: 2;
        }

        #oqlo-main6 .m6-image-wrapper {
          width: 100%;

          height: min(
            590px,
            calc(100svh - var(--m6-navbar-height) - 100px)
          );

          min-height: 350px;

          position: relative;
          overflow: hidden;
          border-radius: 15px;
          background: #f0f4f7;
          isolation: isolate;
        }

        #oqlo-main6 .m6-image {
          position: absolute;
          inset: 0;

          display: block;
          width: 100%;
          height: 100%;

          object-fit: cover;
          object-position: center;

          opacity: 0;
          visibility: hidden;

          transform: translateY(20px) scale(0.97);

          transition:
            opacity 0.65s ease,
            transform 0.65s ease,
            visibility 0.65s ease;
        }

        #oqlo-main6 .m6-image.is-active {
          opacity: 1;
          visibility: visible;
          transform: translateY(0) scale(1);
          z-index: 1;
        }

        /* =========================================
           IMAGE OVERLAY
        ========================================= */

        #oqlo-main6 .m6-image-overlay {
          position: absolute;
          bottom: 0;
          left: 0;

          width: 100%;
          padding: 65px 30px 25px;

          background: linear-gradient(
            to top,
            rgba(10, 22, 35, 0.82),
            rgba(10, 22, 35, 0)
          );

          z-index: 3;
          pointer-events: none;
        }

        #oqlo-main6 .m6-image-category {
          display: block;
          color: #b9dff7;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.7px;
          margin-bottom: 9px;
        }

        #oqlo-main6 .m6-image-title {
          font-size: 23px;
          line-height: 1.3;
          font-weight: 600;
          color: #ffffff;
          margin: 0 0 8px;
        }

        #oqlo-main6 .m6-image-description {
          font-size: 12px;
          line-height: 1.6;
          color: #e2e8ef;
          margin: 0;
        }

        /* =========================================
           IMAGE COUNTER
        ========================================= */

        #oqlo-main6 .m6-image-counter {
          position: absolute;
          top: 20px;
          right: 20px;

          z-index: 4;

          display: flex;
          align-items: center;
          gap: 7px;

          padding: 10px 14px;
          border-radius: 30px;

          background: rgba(255, 255, 255, 0.92);
          color: var(--m6-dark);

          font-size: 12px;
          font-weight: 700;
        }

        #oqlo-main6 .m6-counter-current {
          color: var(--m6-primary);
        }

        /* =========================================
           PROGRESS INDICATOR
        ========================================= */

        #oqlo-main6 .m6-progress {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 20px;
        }

        #oqlo-main6 .m6-progress-item {
          height: 3px;
          flex: 1;
          border-radius: 5px;
          background: #e5eaf0;
          transition: background 0.35s ease;
        }

        #oqlo-main6 .m6-progress-item.is-active {
          background: var(--m6-primary);
        }

        /* =========================================
           LARGE TABLETS
        ========================================= */

        @media (min-width: 768px) and (max-width: 1024px) {
          #oqlo-main6 {
            padding: 75px 4%;
          }

          #oqlo-main6 .m6-header {
            max-width: 800px;
            margin-bottom: 60px;
          }

          #oqlo-main6 .m6-grid {
            gap: 30px;
            grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
          }

          #oqlo-main6 .m6-panel {
            min-height: 80vh;
          }

          #oqlo-main6 .m6-title {
            font-size: 30px;
          }

          #oqlo-main6 .m6-description {
            font-size: 14px;
          }

          #oqlo-main6 .m6-right {
            height: calc(100svh - var(--m6-navbar-height));
          }

          #oqlo-main6 .m6-image-wrapper {
            height: min(
              480px,
              calc(100svh - var(--m6-navbar-height) - 100px)
            );
            min-height: 300px;
          }

          #oqlo-main6 .m6-image-overlay {
            padding: 55px 20px 20px;
          }
        }

        /* =========================================
           MOBILE
        ========================================= */

        @media (max-width: 767px) {
          #oqlo-main6 {
            padding: 50px 20px 65px;
            overflow: visible;
          }

          #oqlo-main6 .m6-header {
            max-width: 100%;
            margin-bottom: 30px;
            padding: 0 2px;
          }

          #oqlo-main6 .m6-eyebrow {
            font-size: 10px;
            letter-spacing: 1.7px;
            margin-bottom: 17px;
          }

          #oqlo-main6 .m6-eyebrow::before,
          #oqlo-main6 .m6-eyebrow::after {
            width: 19px;
          }

          #oqlo-main6 .m6-main-heading {
            font-size: clamp(30px, 8vw, 42px);
            line-height: 1.16;
            letter-spacing: -1.3px;
            margin-bottom: 17px;
          }

          #oqlo-main6 .m6-main-description {
            font-size: 14px;
            line-height: 1.75;
            max-width: 520px;
          }

          /* Single-column layout */

          #oqlo-main6 .m6-grid {
            display: flex;
            flex-direction: column;
            gap: 0;
          }

          /* Image appears before text and below navbar */

          #oqlo-main6 .m6-right {
            order: -1;

            width: 100%;
            height: auto;
            min-height: 0;

            position: sticky;
            top: var(--m6-navbar-height);

            z-index: 5;

            display: flex;
            flex-direction: column;
            justify-content: flex-start;

            padding: 8px 0 10px;
            background: #ffffff;
            border-radius: 12px;
          }

          #oqlo-main6 .m6-image-wrapper {
            width: 100%;
            height: clamp(210px, 55vw, 290px);
            min-height: 210px;
            border-radius: 12px;
          }

          #oqlo-main6 .m6-image {
            object-position: center;
          }

          #oqlo-main6 .m6-image-title {
            font-size: 18px;
          }

          #oqlo-main6 .m6-image-description {
            font-size: 11px;
          }

          #oqlo-main6 .m6-image-overlay {
            padding: 45px 18px 17px;
          }

          #oqlo-main6 .m6-image-category {
            font-size: 9px;
          }

          #oqlo-main6 .m6-image-counter {
            top: 12px;
            right: 12px;
            padding: 8px 12px;
            font-size: 11px;
          }

          #oqlo-main6 .m6-progress {
            margin-top: 10px;
            gap: 5px;
          }

          #oqlo-main6 .m6-progress-item {
            height: 3px;
          }

          /* Text panels */

          #oqlo-main6 .m6-left {
            width: 100%;
          }

          #oqlo-main6 .m6-panel {
            min-height: 75vh;
            padding: 55px 0;
            align-items: center;
          }

          #oqlo-main6 .m6-panel-content {
            max-width: 100%;
          }

          #oqlo-main6 .m6-step-top {
            gap: 11px;
            margin-bottom: 20px;
          }

          #oqlo-main6 .m6-category {
            font-size: 9px;
            letter-spacing: 1.3px;
          }

          #oqlo-main6 .m6-title {
            font-size: clamp(25px, 6vw, 30px);
            line-height: 1.22;
            letter-spacing: -0.7px;
            margin-bottom: 17px;
          }

          #oqlo-main6 .m6-description {
            font-size: 14px;
            line-height: 1.8;
            margin-bottom: 22px;
          }

          #oqlo-main6 .m6-details {
            gap: 13px;
            margin-bottom: 25px;
          }

          #oqlo-main6 .m6-detail {
            font-size: 13px;
          }

          #oqlo-main6 .m6-link {
            font-size: 13px;
          }
        }

        /* =========================================
           SMALL MOBILE
        ========================================= */

        @media (max-width: 400px) {
          #oqlo-main6 {
            padding: 45px 16px 55px;
          }

          #oqlo-main6 .m6-main-heading {
            font-size: 31px;
          }

          #oqlo-main6 .m6-main-description {
            font-size: 13px;
          }

          #oqlo-main6 .m6-image-wrapper {
            height: 220px;
            min-height: 220px;
          }

          #oqlo-main6 .m6-image-title {
            font-size: 16px;
          }

          #oqlo-main6 .m6-image-overlay {
            padding: 40px 14px 14px;
          }

          #oqlo-main6 .m6-title {
            font-size: 26px;
          }

          #oqlo-main6 .m6-description {
            font-size: 13px;
          }

          #oqlo-main6 .m6-panel {
            min-height: 70vh;
          }
        }

        /* =========================================
           LANDSCAPE MOBILE
        ========================================= */

        @media (max-width: 767px) and (orientation: landscape) {
          #oqlo-main6 .m6-image-wrapper {
            height: 200px;
            min-height: 200px;
          }

          #oqlo-main6 .m6-panel {
            min-height: 100vh;
            padding: 40px 0;
          }
        }

        /* =========================================
           ACCESSIBILITY
        ========================================= */

        @media (prefers-reduced-motion: reduce) {
          #oqlo-main6 *,
          #oqlo-main6 *::before,
          #oqlo-main6 *::after {
            scroll-behavior: auto !important;
            transition-duration: 0.01ms !important;
            animation-duration: 0.01ms !important;
          }
        }
      `}</style>

      <div className="m6-container">
        {/* SECTION HEADER */}

        <div className="m6-header">
          <div className="m6-eyebrow">OUR PROCESS</div>

          <h2 className="m6-main-heading">
            From Reality Capture
            <br />
            to <span>Digital Intelligence.</span>
          </h2>

          <p className="m6-main-description">
            Explore how OQLO combines modern surveying, LiDAR, photogrammetry
            and geospatial technologies to transform real-world environments
            into meaningful digital representations.
          </p>
        </div>

        {/* MAIN CONTENT */}

        <div className="m6-grid">

          {/* LEFT: CHANGING TEXT */}

          <div className="m6-left">
            {processSteps.map((step, index) => (
              <div
                key={step.number}
                data-process-panel={index}
                className={`m6-panel ${
                  activeIndex === index ? "is-active" : ""
                }`}
              >
                <div className="m6-panel-content">

                  <div className="m6-step-top">
                    <span className="m6-step-number">
                      {step.number}
                    </span>

                    <span className="m6-step-line"></span>

                    <span className="m6-category">
                      {step.category}
                    </span>
                  </div>

                  <h3 className="m6-title">
                    {step.title}
                  </h3>

                  <p className="m6-description">
                    {step.description}
                  </p>

                  <div className="m6-details">
                    {step.details.map((detail, detailIndex) => (
                      <div
                        className="m6-detail"
                        key={detailIndex}
                      >
                        <span className="m6-detail-dot"></span>
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>

                  <Link to="/contact" className="m6-link">
                    Discuss this capability

                    <span className="m6-link-arrow">
                      ↗
                    </span>
                  </Link>

                </div>
              </div>
            ))}
          </div>

          {/* RIGHT: CHANGING IMAGE */}

          <div className="m6-right">

            <div className="m6-image-wrapper">

              {processSteps.map((step, index) => (
                <img
                  key={step.number}
                  src={step.image}
                  alt={step.imageTitle}
                  className={`m6-image ${
                    activeIndex === index ? "is-active" : ""
                  }`}
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
              ))}

              {/* IMAGE COUNTER */}

              <div className="m6-image-counter">
                <span className="m6-counter-current">
                  {processSteps[activeIndex].number}
                </span>

                <span>/</span>

                <span>07</span>
              </div>

              {/* IMAGE TEXT OVERLAY */}

              <div className="m6-image-overlay">
                <span className="m6-image-category">
                  OQLO PROJECT OUTPUT
                </span>

                <h3 className="m6-image-title">
                  {processSteps[activeIndex].imageTitle}
                </h3>

                <p className="m6-image-description">
                  {processSteps[activeIndex].imageDescription}
                </p>
              </div>

            </div>

            {/* PROGRESS INDICATOR */}

            <div className="m6-progress">
              {processSteps.map((step, index) => (
                <div
                  key={step.number}
                  className={`m6-progress-item ${
                    activeIndex === index ? "is-active" : ""
                  }`}
                />
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Main5;
