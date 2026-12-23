// import React, { useEffect, useState } from "react";

import processingVideo from "../assets/videos/processing2.mp4";
import progressVideo8 from "../assets/videos/progress8.mp4";
import walkmodeVideo from "../assets/images/walkmode.mp4";
import gaussian from "../assets/videos/gaussian.mp4";
import contours from "../assets/videos/contours.mp4";
import progressVideo10 from "../assets/videos/kokapet_villa_site_map_video.mp4";


// import lidarImage1 from "../assets/images/lidar1.jpg";
// import lidarImage2 from "../assets/images/lidar2.jpg";
// import lidarImage3 from "../assets/images/lidar3.jpg";
// import measurementImage1 from "../assets/images/Capture1.png";
// import measurementImage2 from "../assets/images/Capture2.png";
// import measurementImage3 from "../assets/images/Capture3.png";
// import meshDatasetImage from "../assets/images/meshdataset.png";
// import agriPointCloud from "../assets/images/agri_pointcloud.png";
// import agriOrtho from "../assets/images/agri_ortho.png";
// import agriDsm from "../assets/images/agri_dsm.png";
// import agriContour from "../assets/images/agri_contour.png";
// import nagaviDsm from "../assets/images/nagavi_DSM1.png";
// import nagaviOrtho from "../assets/images/Nagavi_Temple_Area_Ortho.png";
// import nagaviContour from "../assets/images/nagavi_Contour.png";
// import nagaviPointCloud from "../assets/images/Nagavi_Temple_Area_Pointcloud.png";
import lidarImage1 from "../assets/images/lidar1.svg";
import lidarImage2 from "../assets/images/lidar2.svg";
import lidarImage3 from "../assets/images/lidar3.svg";
import measurementImage1 from "../assets/images/Capture1-upscaled.svg";
import measurementImage2 from "../assets/images/Capture2.svg";
import measurementImage3 from "../assets/images/Capture3.svg";
import meshDatasetImage from "../assets/images/meshdataset.svg";
import agriPointCloud from "../assets/images/agri_pointcloud.svg";
import agriOrtho from "../assets/images/agri_ortho.svg";
import agriDsm from "../assets/images/agri_dsm.svg";
import agriContour from "../assets/images/agri_contour.svg";
import nagaviDsm from "../assets/images/nagavi_DSM1.svg";
import nagaviOrtho from "../assets/images/Nagavi_Temple_Area_Ortho.svg";
import nagaviContour from "../assets/images/nagavi_Contour.svg";
import nagaviPointCloud from "../assets/images/Nagavi_Temple_Area_Pointcloud.svg";



// import British1 from "../assets/images/british_residency_1.jpg";
import British1 from "../assets/images/british_residency_1.svg";
// import VillaOrtho from "../assets/images/Villa_Orthomosaic.png";
import VillaOrtho from "../assets/images/Villa_Orthomosaic.svg";

/* =====================================================
   GALLERY DATA
   Every item can belong to several filters (categories).
   Each filter below has at least one image.
===================================================== */
const GALLERY_FILTERS = [
  "Orthomosaic",
  "DSM",
  "LiDAR",
  "Point Cloud",
  "Contour",
  "Measurements",
  "Mesh Datasets",
  "Ortho",             // additional feature if needed
    //   "Nadir",             // additional feature if needed
];


const GALLERY_ITEMS = [
  {
    title: "Agriculture Orthomosaic",
    categories: ["Orthomosaic"],
    description: "Agriculture survey orthomosaic output.",
    image: agriOrtho,
  },
  {
    title: "Nagavi Ortho",
    categories: ["Ortho"],
    description: "Nagavi Temple Area orthomosaic output.",
    image: nagaviOrtho,
  },
      {
        title: " Ortho",
        categories: ["Nadir"],
        description: "Nadir output.",
        image: British1,
      },
      {
        title: "Villa Orthomosaic",
        categories: ["Orthomosaic"],
        description: "Orthomosaic output.",
        image: VillaOrtho,
      },
  {
    title: "Agriculture DSM",
    categories: ["DSM"],
    description: "Agriculture Digital Surface Model.",
    image: agriDsm,
  },
  {
    title: "Nagavi DSM",
    categories: ["DSM"],
    description: "Nagavi Temple Area Digital Surface Model.",
    image: nagaviDsm,
  },
  {
    title: "LiDAR Survey – 01",
    categories: ["LiDAR" ],
    description: "LiDAR survey visualization and point cloud output.",
    image: lidarImage1,
  },
  {
    title: "LiDAR Survey – 02",
    categories: ["LiDAR" ],
    description: "LiDAR data capture with contour representation of spatial survey data.",
    image: lidarImage2,
  },
  {
    title: "LiDAR Survey – 03",
    categories: ["LiDAR" ],
    description: "LiDAR-based 3D spatial data and mesh representation.",
    image: lidarImage3,
  },
  {
    title: "Nagavi Temple Point Cloud",
    categories: [ "Point Cloud"],
    description: "3D spatial point cloud from the Nagavi Temple survey.",
    image: nagaviPointCloud,
  },
  {
    title: "Agriculture Point Cloud",
    categories: ["Point Cloud"],
    description: "Agriculture survey point cloud visualization.",
    image: agriPointCloud,
  },
  {
    title: "Agriculture Contour Map",
    categories: ["Contour"],
    description: "Agriculture terrain contour representation.",
    image: agriContour,
  },
  {
    title: "Nagavi Contour Map",
    categories: ["Contour"],
    description: "Nagavi Temple terrain contour output.",
    image: nagaviContour,
  },
  {
    title: "2D Measurement – Distance",
    categories: ["Measurements"],
    description: "Distance measured directly on the survey map.",
    image: measurementImage1,
  },
  {
    title: "2D Measurement – Area",
    categories: ["Measurements"],
    description: "Area calculated on the orthomosaic.",
    image: measurementImage2,
  },
  {
    title: "2D Measurement – Profile",
    categories: ["Measurements"],
    description: "Measurement results taken from processed survey data.",
    image: measurementImage3,
  },
  {
    title: "Mesh Dataset",
    categories: ["Mesh Datasets"],
    description: "3D mesh reconstructed from processed survey data.",
    image: meshDatasetImage,
  },
];


function Process2() {
  const [selectedFilters, setSelectedFilters] = useState(() => new Set());
  const [brokenImages, setBrokenImages] = useState(() => new Set());
  const [selectedMedia, setSelectedMedia] = useState(null);


  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") setSelectedMedia(null);
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);


  /* ---------- gallery filter logic ---------- */
  const toggleFilter = (filter) => {
    setSelectedFilters((previous) => {
      const next = new Set(previous);
      if (next.has(filter)) next.delete(filter);
      else next.add(filter);
      return next;
    });
  };


  const clearFilters = () => setSelectedFilters(new Set());


  const isVisible = (item) =>
    selectedFilters.size === 0 ||
    item.categories.some((category) => selectedFilters.has(category));


  const countFor = (filter) =>
    GALLERY_ITEMS.filter((item) => item.categories.includes(filter)).length;


  const visibleCount = GALLERY_ITEMS.filter(isVisible).length;


  const markBroken = (title) =>
    setBrokenImages((previous) => new Set(previous).add(title));


  const videos = [
    {
      title: "Walk Mode",
      category: "Visualization",
      description:
        "Explore the project environment through an immersive walk-mode experience.",
      src: walkmodeVideo,
      number: "01",
    },
    {
      title: "Data Processing",
      category: "Processing",
      description: "Processing captured survey datasets.",
      src: processingVideo,
      number: "02",
    },
    {
      title: "Residential Villa – 3D Digital Visualization",
      category: "Data Visualization",
      description: "Aerial survey data capture and project workflow.",
      src: progressVideo10,
      number: "03",
    },
    {
      title: "3D Reconstruction",
      category: "Visualization",
      description: "3D data and reconstruction workflow.",
      src: progressVideo8,
      number: "04",
    },
    {
      title: "Gaussian Visualization",
      category: "3D Visualization",
      description:
        "Visual representation of the project using Gaussian visualization.",
      src: gaussian,
      number: "05",
    },
    {
      title: "Contours",
      category: "Visualization",
      description: "Digital project visualization.",
      src: contours,
      number: "06",
    },
  ];


  const deliverables = [
    {
      icon: "✧",
      title: "Gaussian Splatting",
      text: "Realistic 3D scene reconstruction and immersive visualization.",
    },
    {
      icon: "▦",
      title: "Orthomosaic",
      text: "Georeferenced aerial map representation.",
    },
    {
      icon: "◈",
      title: "Point Cloud",
      text: "3D spatial representation of captured points.",
    },
    {
      icon: "▧",
      title: "DSM",
      text: "Digital Surface Model for elevation visualization.",
    },
    {
      icon: "⌁",
      title: "Contour Map",
      text: "Terrain representation through contour lines.",
    },
    {
      icon: "◇",
      title: "3D Models",
      text: "Three-dimensional digital reconstruction.",
    },
    {
      icon: "⌖",
      title: "Spatial Data",
      text: "Geospatial information for analysis.",
    },
    {
      icon: "▤",
      title: "2D Drawings",
      text: "Survey drawings for project documentation.",
    },
    {
      icon: "◎",
      title: "Visualization",
      text: "Digital representation of project environments.",
    },
    {
      icon: "↔",
      title: "2D Measurements",
      text: "Distance, area and dimension measurements.",
    },
    {
      icon: "⌁",
      title: "LiDAR Data",
      text: "Detailed spatial data and point cloud outputs.",
    },
    {
      icon: "◇",
      title: "3D Mesh",
      text: "Detailed 3D mesh reconstruction outputs.",
    },
  ];


  return (
    <div className="oq-process">
      {/* PROJECT VIDEOS */}
      <section className="oq-section oq-video-section">
        <div className="oq-container">
          <div className="oq-section-heading process-reveal">
            <span className="oq-eyebrow">PROJECT VIDEOS</span>
            <h2>
              See the process <span className="oq-blue-text">in action.</span>
            </h2>
            <p>
              Explore six project videos demonstrating different stages of
              the survey and digital processing workflow.
            </p>
          </div>


          <div className="oq-video-grid">
            {videos.map((video) => (
              <div
                className="oq-video-card process-reveal"
                key={video.number}
              >
                <div className="oq-video-frame">
                  <span className="oq-video-number">
                    VIDEO {video.number}
                  </span>


                  <video
                    src={video.src}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                  />
                </div>


                <div className="oq-video-details">
                  <span className="oq-video-category">
                    {video.category}
                  </span>
                  <h3>{video.title}</h3>
                  <p>{video.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* WALK MODE SECTION */}
      <section className="oq-section oq-walkmode">
        <div className="oq-container walkmode-grid">
          <div className="walkmode-media process-reveal">
            <video
              src={walkmodeVideo}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
          </div>


          <div className="walkmode-copy process-reveal">
            <div className="new-feature-badge">
              <span className="live-dot" />
              NEW CAPABILITY
            </div>


            <div className="eyebrow">WALK MODE</div>


            <h2>
              Don't just view the model.
              <span> Walk through it.</span>
            </h2>


            <p>
              Explore captured environments through an immersive ground-level
              experience. Navigate structures and site spaces, inspect visual
              details and understand the project from a human perspective.
            </p>


            <div className="walkmode-points">
              <span>↗ First-person navigation</span>
              <span>↗ Ground-level exploration</span>
              <span>↗ Visual site inspection</span>
              <span>↗ Immersive 3D experience</span>
            </div>


            <a href="/contact" className="text-link">
              Explore Walk Mode <span>↗</span>
            </a>
          </div>
        </div>
      </section>


      {/* PROJECT SHOWCASE WITH WORKING FILTERS */}
      <section className="oq-section" id="oq-project-gallery">
        <div className="oq-container">
          <div className="oq-section-heading process-reveal">
            <span className="oq-eyebrow">PROJECT SHOWCASE</span>
            <h2>
              Explore our <span className="oq-blue-text">survey outputs.</span>
            </h2>
            <p>
              A collection of local project images showcasing orthomosaic, DSM,
              LiDAR, point clouds, contour maps, measurements and 3D mesh
              datasets.
            </p>
          </div>


          {/* FILTER BUTTONS */}
          <div className="oq-gallery-filters">
            {GALLERY_FILTERS.map((filter) => (
              <button
                type="button"
                key={filter}
                className={`oq-filter-btn ${
                  selectedFilters.has(filter) ? "active" : ""
                }`}
                onClick={() => toggleFilter(filter)}
                aria-pressed={selectedFilters.has(filter)}
              >
                {filter}
                <em>{countFor(filter)}</em>
              </button>
            ))}
          </div>


          <div className="oq-filter-tools">
            <span>
              {selectedFilters.size === 0
                ? `Showing all ${GALLERY_ITEMS.length} project outputs`
                : `Showing ${visibleCount} matching project outputs`}
            </span>


            {selectedFilters.size > 0 && (
              <button
                type="button"
                className="oq-clear-filters"
                onClick={clearFilters}
              >
                Clear filters ×
              </button>
            )}
          </div>


          {/* GALLERY: every card stays mounted, filters only show / hide */}
          <div className="oq-gallery-grid">
            {GALLERY_ITEMS.map((item, index) => (
              <div
                className="oq-gallery-card"
                key={item.title}
                style={{
                  "--i": index,
                  display: isVisible(item) ? undefined : "none",
                }}
                onClick={() => {
                  if (!brokenImages.has(item.title)) setSelectedMedia(item);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    if (!brokenImages.has(item.title)) setSelectedMedia(item);
                  }
                }}
              >
                {brokenImages.has(item.title) ? (
                  <div
                    style={{
                      height: "265px",
                      display: "grid",
                      placeItems: "center",
                      padding: "20px",
                      textAlign: "center",
                      color: "#65758a",
                      fontSize: "13px",
                      background: "#edf4fc",
                    }}
                  >
                    Image not found:
                    <br />
                    {item.title}
                  </div>
                ) : (
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    onError={() => markBroken(item.title)}
                  />
                )}


                <div className="oq-gallery-open">+</div>


                <div className="oq-gallery-overlay">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* PROJECT OUTPUTS */}
      <section className="oq-section oq-deliverables">
        <div className="oq-container">
          <div className="oq-section-heading process-reveal">
            <span className="oq-eyebrow">PROJECT OUTPUTS</span>
            <h2>
              From raw data to{" "}
              <span className="oq-blue-text">valuable outputs.</span>
            </h2>
            <p>
              Different geospatial outputs provide different ways to
              understand, measure and visualize the real-world environment.
            </p>
          </div>


          <div className="oq-deliverable-grid">
            {deliverables.map((item, index) => (
              <div className="oq-deliverable" key={index}>
                <div className="oq-deliverable-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* FINAL CTA */}
      <section className="oq-final-cta">
        <span className="oq-eyebrow">DISCOVER THE POSSIBILITIES</span>


        <h2>
          Build a better understanding of the{" "}
          <span className="oq-blue-text">real world.</span>
        </h2>


        <p>
          Explore how aerial data, geospatial technologies and digital
          visualization can support your next project.
        </p>


        {/* <a
          href="https://www.oqlo.ai/contact"
          className="oq-primary-btn"
        > */}
        <a
          href="/contact"
          className="oq-primary-btn"
        >
          Get in Touch <span>→</span>
        </a>
      </section>
      {/* IMAGE LIGHTBOX */}
      {selectedMedia && (
        <div
          className="oq-lightbox"
          onClick={() => setSelectedMedia(null)}
          role="presentation"
        >
          <div
            className="oq-lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="oq-lightbox-close"
              onClick={() => setSelectedMedia(null)}
              aria-label="Close image preview"
            >
              ×
            </button>
            <img
              src={selectedMedia.image}
              alt={selectedMedia.title}
            />
            <div className="oq-lightbox-title">
              {selectedMedia.title}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export default Process2;

import React, { useEffect, useState } from "react";

