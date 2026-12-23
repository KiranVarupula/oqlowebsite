import React, { useEffect, useState } from "react";

import lidarVideo from "../assets/videos/lidar.mp4";
import processingVideo from "../assets/videos/processing2.mp4";
import progressVideo2 from "../assets/videos/progress2.mp4";
import progressVideo8 from "../assets/videos/progress8.mp4";
// import captureImage from "../assets/images/IMAGE1.jpg";
// import agriPointCloud from "../assets/images/agri_pointcloud.png";
// import nagaviDsm from "../assets/images/nagavi_DSM1.png";
// import nagaviContour from "../assets/images/nagavi_Contour.png";
import progressVideo10 from "../assets/videos/kokapet_villa_site_map_video.mp4";
import captureImage from "../assets/images/IMAGE1.svg";
import agriPointCloud from "../assets/images/agri_pointcloud.svg";
import nagaviDsm from "../assets/images/nagavi_DSM1.svg";
import nagaviContour from "../assets/images/nagavi_Contour.svg";

function Process1() {
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("process-visible");
        });
      },
      { threshold: 0.12 }
    );

    const elements = document.querySelectorAll(".process-reveal");
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const stages = [
    {
      number: "01",
      title: "Data Capture",
      subtitle: "Capturing the Real World",
      description:
        "The process begins with high-quality aerial and ground data acquisition. Drone-based surveys capture detailed images and spatial information of the project site. Existing survey inputs, LiDAR datasets and 2D drawings can also support the workflow.",
      points: [
        "Drone-based aerial survey",
        "High-resolution image acquisition",
        "LiDAR data collection",
        "Ground-level data capture",
        "Existing 2D drawings and survey inputs",
        "Site coverage and flight planning",
      ],
      image: captureImage,
      label: "DATA CAPTURE",
    },
    {
      number: "02",
      title: "Data Processing",
      subtitle: "Transforming Raw Data",
      description:
        "Captured images and spatial datasets are processed to generate accurate 2D and 3D outputs, including point clouds, textured models and orthomosaic maps.",
      points: [
        "Photogrammetry processing",
        "Image alignment",
        "Point cloud generation",
        "3D mesh reconstruction",
        "Orthomosaic generation",
      ],
      video: processingVideo,
      image: agriPointCloud,
      label: "DATA PROCESSING",
    },
    {
      number: "03",
      title: "Analysis & Intelligence",
      subtitle: "Understanding Spatial Data",
      description:
        "Processed geospatial data is used to understand site conditions, terrain characteristics, elevation differences and spatial relationships.",
      points: [
        "Digital Surface Model",
        "Contour generation",
        "Elevation analysis",
        "Spatial measurements",
        "Survey data interpretation",
      ],
      video: progressVideo2,
      image: nagaviDsm,
      label: "DATA ANALYSIS",
    },
    {
      number: "04",
      title: "Digital Deliverables",
      subtitle: "From Data to Decisions",
      description:
        "The final outputs are organized into useful digital deliverables that support planning, documentation, visualization and project collaboration.",
      points: [
        "Orthomosaic maps",
        "3D point clouds",
        "Digital Surface Models",
        "Contour drawings",
        "3D visualization outputs",
      ],
      // video: progressVideo8,
      video: progressVideo10,
      image: nagaviContour,
      label: "FINAL DELIVERABLES",
    },
  ];

  const capabilities = [
    {
      icon: "◉",
      title: "Drone Survey",
      description:
        "Aerial data collection using drone-based survey workflows and high-resolution imagery.",
    },
    {
      icon: "⌁",
      title: "LiDAR Technology",
      description:
        "Spatial data acquisition and point cloud-based representation of physical environments.",
    },
    {
      icon: "▦",
      title: "Photogrammetry",
      description:
        "Converting overlapping images into measurable 2D and 3D spatial outputs.",
    },
    {
      icon: "◇",
      title: "3D Reconstruction",
      description:
        "Generating detailed 3D representations through processed survey data.",
    },
    {
      icon: "⌖",
      title: "Geospatial Analysis",
      description:
        "Understanding spatial information through terrain, elevation and mapping outputs.",
    },
    {
      icon: "▤",
      title: "2D Drawings",
      description:
        "Using existing 2D drawings and preparing mapping outputs for project documentation.",
    }
    // ,
    // {
    //   icon: "↔",
    //   title: "2D Measurements",
    //   description:
    //     "Measuring distances, areas, boundaries and spatial dimensions using survey outputs.",
    // },
    // {
    //   icon: "▧",
    //   title: "Elevation Models",
    //   description:
    //     "Generating DSM, terrain and elevation-based outputs for spatial analysis.",
    // },
    // {
    //   icon: "◈",
    //   title: "3D Mesh",
    //   description:
    //     "Creating textured 3D mesh models from processed survey datasets.",
    // },
  ];

  return (
    <div className="oq-process">
      <style>{`
        .oq-process {
          --oq-blue: #1264d8;
          --oq-blue-dark: #0846a8;
          --oq-blue-light: #eaf3ff;
          --oq-text: #172b45;
          --oq-muted: #65758a;
          --oq-white: #ffffff;
          --oq-border: #e3ebf5;
          width: 100%;
          overflow: hidden;
          background: #ffffff;
          color: var(--oq-text);
          font-family: Arial, Helvetica, sans-serif;
        }

        .oq-process * { box-sizing: border-box; }
        .oq-process img, .oq-process video { display: block; max-width: 100%; }
        .oq-process button { font: inherit; }
        .oq-container { width: min(1200px, 90%); margin: auto; }
        .oq-section { padding: 105px 0; }

        .oq-section-heading {
          max-width: 760px;
          margin: 0 auto 55px;
          text-align: center;
        }

        .oq-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: var(--oq-blue);
          background: #edf5ff;
          border: 1px solid #d8e9ff;
          border-radius: 50px;
          padding: 9px 17px;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.7px;
          text-transform: uppercase;
        }

        .oq-eyebrow::before {
          content: "";
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--oq-blue);
        }

        .oq-section-heading h2 {
          font-size: clamp(32px, 4.2vw, 53px);
          line-height: 1.12;
          letter-spacing: -2px;
          margin: 20px 0 17px;
          font-weight: 800;
        }

        .oq-section-heading p {
          color: var(--oq-muted);
          font-size: 16px;
          line-height: 1.8;
          margin: 0;
        }

        .oq-blue-text { color: var(--oq-blue); }

        .process-reveal {
          opacity: 0;
          transform: translateY(35px);
          transition: opacity .8s ease, transform .8s ease;
        }

        .process-reveal.process-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .oq-hero {
          min-height: 690px;
          position: relative;
          display: flex;
          align-items: center;
          background: #061a35;
          isolation: isolate;
          overflow: hidden;
        }

        .oq-hero-video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: .48;
          z-index: -2;
        }

        .oq-hero-overlay {
          position: absolute;
          inset: 0;
          z-index: -1;
          background: linear-gradient(90deg, rgba(4,20,45,.97) 0%, rgba(5,31,67,.88) 48%, rgba(5,38,81,.35) 100%);
        }

        .oq-hero-content {
          width: min(1200px, 90%);
          margin: auto;
          padding: 100px 0;
          color: white;
          position: relative;
          z-index: 2;
        }

        .oq-hero-tag {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 10px 17px;
          border: 1px solid rgba(255,255,255,.3);
          border-radius: 50px;
          background: rgba(255,255,255,.08);
          backdrop-filter: blur(10px);
          font-size: 11px;
          letter-spacing: 2px;
          font-weight: 800;
        }

        .oq-hero-tag span {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #50a4ff;
          box-shadow: 0 0 14px #50a4ff;
        }

        .oq-hero h1 {
          max-width: 850px;
          font-size: clamp(45px, 7vw, 82px);
          line-height: 1.03;
          letter-spacing: -3.5px;
          margin: 30px 0 24px;
          font-weight: 850;
        }

        .oq-hero h1 span { color: #64adff; }

        .oq-hero-description {
          max-width: 650px;
          font-size: 17px;
          line-height: 1.9;
          color: rgba(255,255,255,.78);
          margin-bottom: 35px;
        }

        .oq-hero-actions { display: flex; gap: 15px; flex-wrap: wrap; }

        .oq-primary-btn, .oq-secondary-btn {
          display: inline-flex;
          justify-content: center;
          align-items: center;
          gap: 12px;
          min-height: 52px;
          padding: 0 25px;
          border-radius: 7px;
          text-decoration: none;
          font-weight: 750;
          font-size: 14px;
          cursor: pointer;
          transition: .3s ease;
        }

        .oq-primary-btn {
          background: #1675e9;
          color: white;
          border: 1px solid #1675e9;
        }

        .oq-primary-btn:hover {
          background: #fff;
          color: #1264d8;
          transform: translateY(-3px);
        }

        .oq-secondary-btn {
          background: rgba(255,255,255,.08);
          color: white;
          border: 1px solid rgba(255,255,255,.4);
        }

        .oq-secondary-btn:hover {
          background: white;
          color: #1264d8;
          transform: translateY(-3px);
        }

        .oq-hero-bottom {
          display: flex;
          gap: 35px;
          flex-wrap: wrap;
          margin-top: 75px;
          padding-top: 25px;
          border-top: 1px solid rgba(255,255,255,.22);
        }

        .oq-hero-bottom div { display: flex; flex-direction: column; gap: 7px; }
        .oq-hero-bottom strong { font-size: 14px; color: white; }

        .oq-hero-bottom small {
          font-size: 11px;
          color: rgba(255,255,255,.62);
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .oq-stats {
          padding: 38px 0;
          background: #f5f9ff;
          border-bottom: 1px solid var(--oq-border);
        }

        .oq-stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        .oq-stat { text-align: center; border-right: 1px solid #dce7f4; }
        .oq-stat:last-child { border: none; }

        .oq-stat strong {
          display: block;
          font-size: 35px;
          color: var(--oq-blue);
          font-weight: 850;
        }

        .oq-stat span {
          display: block;
          margin-top: 8px;
          color: var(--oq-muted);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .oq-intro-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 65px;
          align-items: center;
        }

        .oq-intro-image {
          position: relative;
          min-height: 400px;
          overflow: hidden;
          border-radius: 18px;
          background: #edf4fc;
          box-shadow: 0 20px 55px rgba(21,65,120,.13);
        }

        .oq-intro-image img {
          width: 100%;
          height: 100%;
          min-height: 400px;
          object-fit: cover;
          transition: transform .7s ease;
        }

        .oq-intro-image:hover img { transform: scale(1.06); }

        .oq-image-label {
          position: absolute;
          left: 20px;
          bottom: 20px;
          padding: 12px 18px;
          border-radius: 8px;
          color: white;
          background: rgba(5,35,75,.85);
          backdrop-filter: blur(8px);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .oq-intro-content h2 {
          font-size: clamp(32px, 4vw, 48px);
          letter-spacing: -2px;
          line-height: 1.15;
          margin: 20px 0;
        }

        .oq-intro-content p {
          color: var(--oq-muted);
          line-height: 1.9;
          font-size: 15px;
        }

        .oq-check-list { list-style: none; padding: 0; margin: 25px 0 0; }

        .oq-check-list li {
          display: flex;
          gap: 12px;
          align-items: flex-start;
          margin: 15px 0;
          font-size: 14px;
          font-weight: 650;
        }

        .oq-check-list li span {
          flex-shrink: 0;
          width: 22px;
          height: 22px;
          display: grid;
          place-items: center;
          color: white;
          background: var(--oq-blue);
          border-radius: 50%;
          font-size: 12px;
        }

        .oq-workflow, .oq-video-section { background: #f5f9ff; }

        .oq-stage-tabs {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
          margin-bottom: 35px;
        }

        .oq-stage-tab {
          text-align: left;
          padding: 22px 18px;
          border: 1px solid #dfe9f5;
          background: white;
          border-radius: 10px;
          cursor: pointer;
          transition: .3s ease;
        }

        .oq-stage-tab:hover {
          border-color: var(--oq-blue);
          transform: translateY(-3px);
        }

        .oq-stage-tab.active {
          color: white;
          background: linear-gradient(135deg, #1264d8, #0846a8);
          border-color: #1264d8;
          box-shadow: 0 12px 28px rgba(18,100,216,.2);
        }

        .oq-stage-number {
          display: block;
          font-size: 12px;
          font-weight: 800;
          opacity: .65;
          margin-bottom: 12px;
        }

        .oq-stage-tab strong { font-size: 15px; display: block; }

        .oq-stage-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: white;
          border: 1px solid var(--oq-border);
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 15px 45px rgba(20,60,110,.07);
        }

        .oq-stage-info { padding: 48px; }

        .oq-stage-info h3 {
          font-size: clamp(28px, 3.5vw, 39px);
          line-height: 1.15;
          letter-spacing: -1.5px;
          margin: 15px 0;
        }

        .oq-stage-info p {
          color: var(--oq-muted);
          font-size: 14px;
          line-height: 1.9;
        }

        .oq-stage-media {
          min-height: 440px;
          background: #071d3c;
          position: relative;
          overflow: hidden;
        }

        .oq-stage-media img, .oq-stage-media video {
          width: 100%;
          height: 100%;
          min-height: 440px;
          object-fit: cover;
        }

        .oq-stage-media-label {
          position: absolute;
          left: 20px;
          top: 20px;
          z-index: 2;
          background: rgba(4,30,65,.8);
          color: white;
          padding: 10px 15px;
          border-radius: 5px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .oq-capabilities-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .oq-capability-card {
          padding: 30px;
          border: 1px solid var(--oq-border);
          border-radius: 13px;
          background: white;
          transition: .35s ease;
        }

        .oq-capability-card:hover {
          transform: translateY(-8px);
          border-color: #8dbdff;
          box-shadow: 0 18px 45px rgba(18,100,216,.1);
        }

        .oq-capability-icon {
          width: 55px;
          height: 55px;
          display: grid;
          place-items: center;
          background: #edf5ff;
          border-radius: 12px;
          color: var(--oq-blue);
          font-size: 25px;
          margin-bottom: 22px;
        }

        .oq-capability-card h3 { font-size: 19px; margin: 0 0 12px; }

        .oq-capability-card p {
          color: var(--oq-muted);
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        .oq-video-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
        }

        .oq-video-card {
          overflow: hidden;
          background: white;
          border: 1px solid var(--oq-border);
          border-radius: 13px;
          transition: .35s ease;
        }

        .oq-video-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 18px 40px rgba(15,70,130,.12);
        }

        .oq-video-frame {
          height: 220px;
          position: relative;
          background: #061a35;
          overflow: hidden;
        }

        .oq-video-frame video {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .oq-video-number {
          position: absolute;
          top: 14px;
          left: 14px;
          z-index: 2;
          color: white;
          background: rgba(4,30,65,.8);
          padding: 7px 10px;
          border-radius: 5px;
          font-size: 10px;
          font-weight: 800;
        }

        .oq-video-details { padding: 22px; }

        .oq-video-category {
          display: inline-block;
          color: var(--oq-blue);
          background: #edf5ff;
          padding: 6px 10px;
          border-radius: 4px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .8px;
          text-transform: uppercase;
        }

        .oq-video-details h3 { font-size: 18px; margin: 14px 0 8px; }

        .oq-video-details p {
          color: var(--oq-muted);
          font-size: 13px;
          line-height: 1.7;
          margin: 0;
        }

        .oq-gallery-filters {
          display: flex;
          justify-content: center;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 20px;
        }

        .oq-filter-btn {
          border: 1px solid #dce7f4;
          background: white;
          color: var(--oq-muted);
          padding: 11px 19px;
          border-radius: 50px;
          font-size: 12px;
          font-weight: 750;
          cursor: pointer;
          transition: .25s ease;
        }

        .oq-filter-btn:hover,
        .oq-filter-btn.active {
          background: var(--oq-blue);
          color: white;
          border-color: var(--oq-blue);
        }

        .oq-filter-btn:focus-visible {
          outline: 3px solid #9bc5ff;
          outline-offset: 3px;
        }

        .oq-filter-tools {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          margin: 0 0 35px;
        }

        .oq-filter-tools span {
          color: var(--oq-muted);
          font-size: 12px;
        }

        .oq-clear-filters {
          border: 0;
          background: transparent;
          color: var(--oq-blue);
          font-size: 12px;
          font-weight: 800;
          cursor: pointer;
          text-decoration: underline;
        }

        .oq-gallery-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .oq-gallery-card {
          position: relative;
          overflow: hidden;
          border-radius: 12px;
          background: #edf4fc;
          cursor: pointer;
          border: 1px solid var(--oq-border);
          min-width: 0;
        }

        .oq-gallery-card img {
          width: 100%;
          height: 265px;
          object-fit: cover;
          transition: transform .6s ease;
        }

        .oq-gallery-card:hover img { transform: scale(1.08); }

        .oq-gallery-overlay {
          position: absolute;
          inset: auto 0 0;
          padding: 45px 20px 20px;
          color: white;
          background: linear-gradient(transparent, rgba(4,25,55,.92));
          transition: .3s ease;
        }

        .oq-gallery-overlay h3 { margin: 0 0 6px; font-size: 16px; }

        .oq-gallery-overlay p {
          margin: 0;
          font-size: 12px;
          color: rgba(255,255,255,.75);
        }

        .oq-gallery-open {
          position: absolute;
          top: 15px;
          right: 15px;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: white;
          color: var(--oq-blue);
          font-size: 20px;
          opacity: 0;
          transform: translateY(8px);
          transition: .3s ease;
        }

        .oq-gallery-card:hover .oq-gallery-open,
        .oq-gallery-card:focus-visible .oq-gallery-open {
          opacity: 1;
          transform: translateY(0);
        }

        .oq-gallery-card:focus-visible {
          outline: 3px solid #1675e9;
          outline-offset: 4px;
        }

        .oq-empty-gallery {
          grid-column: 1 / -1;
          text-align: center;
          color: var(--oq-muted);
          padding: 45px 15px;
          background: #f5f9ff;
          border: 1px dashed #cbdcf0;
          border-radius: 12px;
        }

        .oq-walkmode { background: #ffffff; }

        .walkmode-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 65px;
          align-items: center;
        }

        .walkmode-media {
          min-height: 390px;
          position: relative;
          overflow: hidden;
          border-radius: 18px;
          background: #061a35;
          box-shadow: 0 20px 55px rgba(21,65,120,.15);
        }

        .walkmode-media video {
          width: 100%;
          height: 100%;
          min-height: 390px;
          object-fit: cover;
        }

        .walkmode-copy { padding: 15px 0; }

        .new-feature-badge {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 9px 15px;
          border: 1px solid #d8e9ff;
          background: #edf5ff;
          color: var(--oq-blue);
          border-radius: 50px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
          margin-bottom: 22px;
        }

        .live-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #1683ed;
          box-shadow: 0 0 10px #1683ed;
        }

        .walkmode-copy .eyebrow {
          display: block;
          color: var(--oq-blue);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
          margin-bottom: 15px;
        }

        .walkmode-copy h2 {
          font-size: clamp(32px, 4vw, 48px);
          line-height: 1.15;
          letter-spacing: -2px;
          margin: 0 0 20px;
        }

        .walkmode-copy h2 span { color: var(--oq-blue); }

        .walkmode-copy p {
          color: var(--oq-muted);
          font-size: 15px;
          line-height: 1.9;
          margin-bottom: 22px;
        }

        .walkmode-points {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
          margin: 25px 0;
        }

        .walkmode-points span {
          color: var(--oq-text);
          font-size: 13px;
          font-weight: 650;
        }

        .text-link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--oq-blue);
          text-decoration: none;
          font-weight: 800;
          font-size: 14px;
          margin-top: 10px;
        }

        .text-link:hover { color: var(--oq-blue-dark); }

        .oq-deliverables {
          background: #061b38;
          color: white;
        }

        .oq-deliverables .oq-section-heading h2 { color: white; }
        .oq-deliverables .oq-section-heading p { color: rgba(255,255,255,.65); }

        .oq-deliverable-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 15px;
        }

        .oq-deliverable {
          padding: 28px 20px;
          text-align: center;
          background: rgba(255,255,255,.06);
          border: 1px solid rgba(255,255,255,.13);
          border-radius: 10px;
          transition: .3s ease;
        }

        .oq-deliverable:hover {
          background: rgba(29,117,225,.22);
          border-color: #388df1;
          transform: translateY(-5px);
        }

        .oq-deliverable-icon { font-size: 27px; margin-bottom: 15px; }
        .oq-deliverable h3 { font-size: 15px; margin: 0 0 9px; }

        .oq-deliverable p {
          font-size: 12px;
          line-height: 1.7;
          color: rgba(255,255,255,.6);
          margin: 0;
        }

        .oq-final-cta {
          padding: 90px 20px;
          text-align: center;
          background: radial-gradient(circle at 50% 0%, #e5f1ff, #fff 70%);
        }

        .oq-final-cta h2 {
          max-width: 750px;
          margin: 20px auto;
          font-size: clamp(32px, 4.5vw, 52px);
          line-height: 1.13;
          letter-spacing: -2px;
        }

        .oq-final-cta p {
          max-width: 600px;
          margin: 0 auto 28px;
          color: var(--oq-muted);
          font-size: 15px;
          line-height: 1.8;
        }

        .oq-lightbox {
          position: fixed;
          inset: 0;
          z-index: 99999;
          background: rgba(2,12,28,.94);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 30px;
          animation: oqFade .25s ease;
        }

        .oq-lightbox-content {
          position: relative;
          width: min(1100px, 95vw);
          max-height: 90vh;
        }

        .oq-lightbox-content img {
          width: 100%;
          max-height: 82vh;
          object-fit: contain;
          border-radius: 8px;
        }

        .oq-lightbox-title {
          color: white;
          text-align: center;
          margin-top: 15px;
          font-size: 14px;
        }

        .oq-lightbox-close {
          position: absolute;
          top: -45px;
          right: 0;
          width: 38px;
          height: 38px;
          border: none;
          border-radius: 50%;
          color: #061a35;
          background: white;
          font-size: 25px;
          cursor: pointer;
        }

        @keyframes oqFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @media(max-width: 900px) {
          .oq-intro-grid, .oq-stage-content, .walkmode-grid {
            grid-template-columns: 1fr;
          }

          .oq-stage-info { padding: 35px; }

          .oq-stage-media, .oq-stage-media img, .oq-stage-media video {
            min-height: 350px;
          }

          .oq-video-grid, .oq-gallery-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .oq-capabilities-grid { grid-template-columns: repeat(2, 1fr); }
          .oq-deliverable-grid { grid-template-columns: repeat(2, 1fr); }
          .oq-stage-tabs { grid-template-columns: repeat(2, 1fr); }
          .walkmode-media, .walkmode-media video { min-height: 330px; }
        }

        @media(max-width: 600px) {
          .oq-section { padding: 70px 0; }
          .oq-hero { min-height: 650px; }
          .oq-hero h1 { letter-spacing: -2px; }
          .oq-hero-description { font-size: 14px; }
          .oq-hero-bottom { gap: 20px; }
          .oq-stats-grid { grid-template-columns: repeat(2, 1fr); row-gap: 25px; }
          .oq-stat:nth-child(2) { border-right: none; }
          .oq-stat strong { font-size: 29px; }
          .oq-intro-image, .oq-intro-image img { min-height: 280px; }
          .oq-stage-tabs { gap: 8px; }
          .oq-stage-tab { padding: 15px 12px; }
          .oq-stage-tab strong { font-size: 12px; }
          .oq-stage-info { padding: 25px 20px; }

          .oq-stage-media, .oq-stage-media img, .oq-stage-media video {
            min-height: 260px;
          }

          .oq-video-grid, .oq-gallery-grid, .oq-capabilities-grid {
            grid-template-columns: 1fr;
          }

          .oq-video-frame { height: 230px; }
          .oq-gallery-card img { height: 240px; }
          .oq-deliverable-grid { grid-template-columns: repeat(2, 1fr); }
          .oq-deliverable { padding: 22px 12px; }
          .oq-final-cta { padding: 70px 20px; }
          .walkmode-points { grid-template-columns: 1fr; }
          .walkmode-media, .walkmode-media video { min-height: 260px; }
          .oq-lightbox { padding: 18px; }
        }

        /* =========================================
   MOBILE WORKFLOW OPTIMIZATION
========================================= */

@media (max-width: 600px) {

  /* Prevent horizontal overflow */
  .oq-process {
    width: 100%;
    max-width: 100%;
    overflow-x: clip;
    overflow-y: visible;
  }

  .oq-container {
    width: 92%;
    max-width: 100%;
  }

  /* Workflow section fits mobile width */
  .oq-workflow {
    width: 100%;
    min-height: calc(100svh - 76px);
    padding: 35px 0 45px;
    scroll-margin-top: 76px;
  }

  /* Compact workflow heading */
  .oq-workflow .oq-section-heading {
    margin: 0 auto 22px;
    padding: 0 4px;
  }

  .oq-workflow .oq-section-heading .oq-eyebrow {
    font-size: 9px;
    padding: 7px 12px;
    letter-spacing: 1.2px;
  }

  .oq-workflow .oq-section-heading h2 {
    font-size: clamp(25px, 7vw, 34px);
    line-height: 1.15;
    letter-spacing: -1px;
    margin: 13px 0 10px;
  }

  .oq-workflow .oq-section-heading p {
    font-size: 12px;
    line-height: 1.6;
  }

  /* Four workflow tabs: 2 columns x 2 rows */
  .oq-stage-tabs {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 9px;
    width: 100%;
    margin: 0 0 18px;
    padding: 10px;
    position: sticky;
    top: 76px;
    z-index: 50;
    background: rgba(255, 255, 255, 0.97);
    backdrop-filter: blur(12px);
    border: 1px solid #e3ebf5;
    border-radius: 12px;
    box-shadow: 0 5px 18px rgba(20, 60, 110, 0.08);
  }

  .oq-stage-tab {
    min-width: 0;
    min-height: 66px;
    padding: 11px 10px;
    border-radius: 8px;
    text-align: left;
  }

  .oq-stage-number {
    font-size: 9px;
    margin-bottom: 6px;
    letter-spacing: 0.5px;
  }

  .oq-stage-tab strong {
    font-size: clamp(11px, 3vw, 13px);
    line-height: 1.3;
    overflow-wrap: anywhere;
  }

  /* Active stage content */
  .oq-stage-content {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    width: 100%;
    border-radius: 12px;
  }

  .oq-stage-info {
    min-width: 0;
    padding: 22px 18px;
  }

  .oq-stage-info h3 {
    font-size: 25px;
    line-height: 1.2;
    letter-spacing: -0.7px;
    margin: 13px 0;
  }

  .oq-stage-info p {
    font-size: 13px;
    line-height: 1.7;
  }

  .oq-check-list {
    margin-top: 18px;
  }

  .oq-check-list li {
    font-size: 12px;
    line-height: 1.5;
    gap: 9px;
    margin: 11px 0;
  }

  .oq-check-list li span {
    width: 19px;
    height: 19px;
    font-size: 10px;
  }

  /* Media fits the available mobile width */
  .oq-stage-media {
    width: 100%;
    min-width: 0;
    min-height: 230px;
    height: 230px;
  }

  .oq-stage-media img,
  .oq-stage-media video {
    width: 100%;
    height: 100%;
    min-height: 0;
    object-fit: cover;
  }

  .oq-stage-media-label {
    top: 12px;
    left: 12px;
    padding: 8px 11px;
    font-size: 9px;
  }
}

/* Smaller mobile screens */
@media (max-width: 380px) {

  .oq-workflow {
    padding-top: 28px;
  }

  .oq-workflow .oq-section-heading h2 {
    font-size: 25px;
  }

  .oq-stage-tabs {
    gap: 7px;
    padding: 8px;
  }

  .oq-stage-tab {
    min-height: 62px;
    padding: 9px 8px;
  }

  .oq-stage-tab strong {
    font-size: 11px;
  }

  .oq-stage-info {
    padding: 19px 15px;
  }

  .oq-stage-media {
    height: 205px;
    min-height: 205px;
  }
}
      `}</style>

      {/* HERO SECTION */}
      <section className="oq-hero">
        <video
          className="oq-hero-video"
          src={lidarVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />

        <div className="oq-hero-overlay"></div>

        <div className="oq-hero-content">
          <div className="oq-hero-tag">
            <span></span> OUR PROCESS
          </div>

          <h1>
            Turning Reality
            <br />
            Into <span>Digital Intelligence.</span>
          </h1>

          <p className="oq-hero-description">
            Discover how we transform real-world environments into intelligent
            digital assets through drone surveys, LiDAR technology,
            photogrammetry and advanced geospatial processing.
          </p>

          <div className="oq-hero-actions">
            <a href="#oq-workflow" className="oq-primary-btn">
              Explore Our Process <span>→</span>
            </a>

            <a href="#oq-project-gallery" className="oq-secondary-btn">
              View Project Outputs <span>↗</span>
            </a>
          </div>

          <div className="oq-hero-bottom">
            <div>
              <strong>Drone Survey</strong>
              <small>Data Acquisition</small>
            </div>
            <div>
              <strong>Photogrammetry</strong>
              <small>3D Reconstruction</small>
            </div>
            <div>
              <strong>Geospatial Analysis</strong>
              <small>Spatial Intelligence</small>
            </div>
            <div>
              <strong>Digital Twin</strong>
              <small>Digital Visualization</small>
            </div>
          </div>
        </div>
      </section>

      {/* STATS
      <section className="oq-stats">
        <div className="oq-container oq-stats-grid">
          <div className="oq-stat">
            <strong>01</strong>
            <span>Data Acquisition</span>
          </div>
          <div className="oq-stat">
            <strong>02</strong>
            <span>Data Processing</span>
          </div>
          <div className="oq-stat">
            <strong>03</strong>
            <span>Spatial Analysis</span>
          </div>
          <div className="oq-stat">
            <strong>04</strong>
            <span>Digital Outputs</span>
          </div>
        </div>
      </section> */}

      {/* INTRODUCTION
      <section className="oq-section">
        <div className="oq-container oq-intro-grid">
          <div className="oq-intro-image process-reveal">
            <img src={captureImage} alt="Project data capture" />
            <div className="oq-image-label">REAL-WORLD SURVEY DATA</div>
          </div>

          <div className="oq-intro-content process-reveal">
            <span className="oq-eyebrow">HOW IT WORKS</span>
            <h2>
              A smarter approach to{" "}
              <span className="oq-blue-text">spatial data.</span>
            </h2>

            <p>
              Every successful digital project begins with accurate real-world
              data. Our process combines aerial survey technologies, advanced
              processing workflows and geospatial visualization to transform
              raw data into meaningful digital information.
            </p>

            <ul className="oq-check-list">
              <li><span>✓</span>High-resolution aerial data capture</li>
              <li><span>✓</span>LiDAR data and point cloud inputs</li>
              <li><span>✓</span>Existing 2D drawings and survey inputs</li>
              <li><span>✓</span>Photogrammetry and 3D reconstruction</li>
              <li><span>✓</span>2D and 3D digital deliverables</li>
            </ul>
          </div>
        </div>
      </section> */}

      {/* WORKFLOW */}
      <section className="oq-section oq-workflow" id="oq-workflow">
        <div className="oq-container">
          <div className="oq-section-heading process-reveal">
            <span className="oq-eyebrow">OUR WORKFLOW</span>
            <h2>
              From reality to <span className="oq-blue-text">digital results.</span>
            </h2>
            <p>
              Explore the four major stages of our geospatial workflow. Select
              each stage to understand how the captured data becomes useful
              project outputs.
            </p>
          </div>

          <div className="oq-stage-tabs">
            {stages.map((stage, index) => (
              <button
                type="button"
                key={stage.number}
                className={`oq-stage-tab ${
                  activeStage === index ? "active" : ""
                }`}
                onClick={() => setActiveStage(index)}
                aria-pressed={activeStage === index}
              >
                <span className="oq-stage-number">STEP {stage.number}</span>
                <strong>{stage.title}</strong>
              </button>
            ))}
          </div>

          <div className="oq-stage-content process-reveal">
            <div className="oq-stage-info">
              <span className="oq-eyebrow">
                {stages[activeStage].label}
              </span>

              <h3>{stages[activeStage].subtitle}</h3>
              <p>{stages[activeStage].description}</p>

              <ul className="oq-check-list">
                {stages[activeStage].points.map((point, index) => (
                  <li key={index}>
                    <span>✓</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="oq-stage-media">
              <div className="oq-stage-media-label">
                STEP {stages[activeStage].number}
              </div>

              {stages[activeStage].video ? (
                <video
                  key={stages[activeStage].video}
                  src={stages[activeStage].video}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                />
              ) : (
                <img
                  src={stages[activeStage].image}
                  alt="Data capture survey"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="oq-section">
        <div className="oq-container">
          <div className="oq-section-heading process-reveal">
            <span className="oq-eyebrow">OUR CAPABILITIES</span>
            <h2>
              Technology that <span className="oq-blue-text">transforms data.</span>
            </h2>
            <p>
              A combination of modern surveying and geospatial technologies
              enables the creation of detailed digital representations of
              real-world environments.
            </p>
          </div>

          <div className="oq-capabilities-grid">
            {capabilities.map((item, index) => (
              <div className="oq-capability-card process-reveal" key={index}>
                <div className="oq-capability-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Process1;



// import React, { useState } from "react";
// import stage1 from "../assets/videos/stage1.mp4";

// function Process1() {
//   const [error, setError] = useState("");

//   return (
//     <div style={{ padding: "100px 30px", textAlign: "center" }}>
//       <h1>Welcome to Process Page</h1>

//       <p style={{ wordBreak: "break-all" }}>
//         Video URL: {stage1}
//       </p>

//       <video
//         src={stage1}
//         controls
//         autoPlay
//         loop
//         muted
//         playsInline
//         style={{
//           width: "100%",
//           maxWidth: 800,
//           background: "#000",
//           borderRadius: 12,
//         }}
//         onError={(e) => {
//           const code = e.currentTarget.error?.code;

//           setError(
//             code === 4
//               ? "File not found or format not supported (code 4)"
//               : `Video error code: ${code}`
//           );
//         }}
//       />

//       {error && (
//         <p style={{ color: "red", marginTop: 16 }}>
//           {error}
//         </p>
//       )}
//     </div>
//   );
// }

// export default Process1;