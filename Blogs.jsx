import React, { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
/* ---------- LOCAL IMAGES ---------- */
// import Hampi1 from "../assets/images/Hampi1.svg";
// // import Hampi2 from "../assets/images/Hampi2.jpg";
// import Hampi2 from "../assets/images/Hampi2.svg";
// // import British1 from "../assets/images/british_residency_1.jpg";
// import British1 from "../assets/images/british_residency_1.svg";
// // import British2 from "../assets/images/British_Residency_2.jpg";
// import British2 from "../assets/images/British_Residency_2.svg";
// // import Buddhavanam1 from "../assets/images/Buddhavanam_image_1.jpg";
// // import Buddhavanam3 from "../assets/images/Buddhavanam_image_5_additional.jpg";
// import Buddhavanam1 from "../assets/images/Buddhavanam_image_1.svg";
// import Buddhavanam3 from "../assets/images/Buddhavanam_image_5_additional.svg";
// //              import Buddhavanam3 from "../assets/images/Buddhavanam_image_3.jpg";                  // need to recheck UI with this image
// // import Zresta1 from "../assets/images/zresta_villa_1.jpg";
// import Zresta1 from "../assets/images/zresta_villa_1.svg";
// // import Zresta2 from "../assets/images/zresta_villa_2.jpg";
// import Zresta2 from "../assets/images/zresta_villa_2.svg";
import Hampi1 from "../assets/images/Hampi1.svg";
import Hampi2 from "../assets/images/Hampi2.svg";
import British1 from "../assets/images/british_residency_1.svg";
import British2 from "../assets/images/British_Residency_2.svg";
import Buddhavanam1 from "../assets/images/Buddhavanam_image_1.svg";
import Buddhavanam3 from "../assets/images/Buddhavanam_image_5_additional.svg";
import Zresta1 from "../assets/images/zresta_villa_1.svg";
import Zresta2 from "../assets/images/zresta_villa_2.svg";
import ChandraHomeInterior1 from "../assets/videos/Chandra_Homeinterior_1.mp4";

import ChandraHomeInterior2 from "../assets/images/chandravilla.svg";
/*
  Gallery items can be images or videos:
    { url, alt }                                  -> image
    { type: "video", url, alt }                   -> video (normal speed)
    { type: "video", url, alt, speed: 2 }         -> video playing at 2x speed
  Keep an image as the FIRST item of every project (it is used as the cover).
*/
const projects = [
  {
    id: "hampi",
    title: "Hampi",
    subtitle: "Heritage Documentation & 3D Digital Reconstruction",
    location: "Hampi, Karnataka, India",
    images: [
      {
        url: Hampi1,
        alt: "Hampi project image"
      },
      {
        url: Hampi2,
        alt: "Hampi project aerial documentation"
      }
    ],
    overview:
      "Hampi is a UNESCO World Heritage Site known for its historic temples, monuments, stone structures and Vijayanagara-era architecture. Digital documentation can help preserve the appearance and condition of these heritage structures.",
    details: [
      {
        heading: "Project Focus",
        text: "Heritage site documentation, architectural visualization and digital preservation of historic structures."
      },
      {
        heading: "Geospatial Workflow",
        text: "Drone-based aerial image capture, photogrammetry, image alignment, point cloud generation and textured 3D mesh reconstruction."
      },
      {
        heading: "Digital Deliverables",
        text: "Potential outputs include orthomosaic maps, 3D textured models, point clouds and digital visualizations for documentation."
      },
      {
        heading: "Applications",
        text: "Heritage conservation, architectural documentation, historical site visualization and future condition assessment."
      }
    ]
  },
  {
    id: "british-residency",
    title: "British Residency",
    subtitle: "Historic Architecture & Reality Capture",
    location: "Hyderabad, Telangana, India",
    images: [
      {
        url: British1,
        alt: "British Residency project image"
      },
      {
        url: British2,
        alt: "British Residency building documentation"
      }
    ],
    overview:
      "The British Residency is an important historic architectural landmark in Hyderabad. Its architectural details, building surfaces and surrounding environment make it suitable for digital documentation and visualization.",
    details: [
      {
        heading: "Project Focus",
        text: "Historic building documentation, architectural visualization and digital recording of heritage structures."
      },
      {
        heading: "Geospatial Workflow",
        text: "Aerial and ground-level image capture, photogrammetry processing, 3D reconstruction and spatial visualization."
      },
      {
        heading: "Digital Deliverables",
        text: "Potential outputs include textured 3D building models, point clouds, facade visualizations and documentation images."
      },
      {
        heading: "Applications",
        text: "Heritage preservation, architectural analysis, building condition documentation and digital heritage presentation."
      }
    ]
  },
  {
    id: "buddhawanam",
    title: "Buddhavanam",
    subtitle: "Landscape Mapping & Digital Site Documentation",
    location: "Nagarjunasagar, Telangana, India",
    images: [
      {
        url: Buddhavanam1,
        alt: "Buddhavanam project image"
      },
      {
        url: Buddhavanam3,
        alt: "Buddhavanam site documentation"
      }
    ],
    overview:
      "Buddhavanam is a Buddhist heritage and tourism project near Nagarjunasagar. Its landscape, monuments, structures and visitor areas can be represented through geospatial mapping and digital visualization.",
    details: [
      {
        heading: "Project Focus",
        text: "Site documentation, landscape visualization, infrastructure mapping and digital representation of the project area."
      },
      {
        heading: "Geospatial Workflow",
        text: "Drone surveying, aerial image processing, photogrammetry, terrain visualization and 3D model generation."
      },
      {
        heading: "Digital Deliverables",
        text: "Potential outputs include aerial maps, orthomosaics, terrain models, point clouds and 3D visualizations."
      },
      {
        heading: "Applications",
        text: "Site planning, landscape documentation, infrastructure visualization and digital project presentation."
      }
    ]
  },
  {
    id: "zresta-gold-fish-villas",
    title: "Zresta Gold Fish Villas",
    subtitle: "Residential Survey & 3D Building Visualization",
    location: "India",
    images: [
      {
        url: Zresta1,
        alt: "Zresta Gold Fish Villas project image"
      },
      {
        url: Zresta2,
        alt: "Zresta Gold Fish Villas site documentation"
      }
    ],
    overview:
      "Zresta Gold Fish Villas is a residential villa project. Drone-based surveying and 3D reconstruction can help create visual records of individual buildings, roofs, facades and the surrounding development.",
    details: [
      {
        heading: "Project Focus",
        text: "Residential villa documentation, building visualization and 3D representation of the development."
      },
      {
        heading: "Geospatial Workflow",
        text: "Drone image acquisition, aerial and oblique image capture, photogrammetry processing and textured mesh generation."
      },
      {
        heading: "Digital Deliverables",
        text: "Potential outputs include individual villa 3D models, textured meshes, point clouds and aerial visualizations."
      },
      {
        heading: "Applications",
        text: "Construction documentation, villa visualization, building inspection support and digital project presentation."
      }
    ]
  },
  {
    id: "chandra-otsl",
    title: "Chandra Garu OTSI",
    subtitle: "Home Interior Documentation & Walkthrough Visualization",
    location: "India",
    // images: [
    //   {
    //     url: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1000&q=85",
    //     alt: "Chandra OTSL project image"
    //   },
    //   {
    //     type: "video",
    //     url: ChandraHomeInterior1,
    //     alt: "Chandra OTSL home interior walkthrough video (2x speed)",
    //     speed: 2
    //   }
    // ],
    images: [
      {
        url: ChandraHomeInterior2,
        alt: "Chandra OTSL project image"
      },
      {
        type: "video",
        url: ChandraHomeInterior1,
        alt: "Chandra OTSL home interior walkthrough video (2x speed)",
        speed: 2
      }
    ],
    overview:
      "Chandra OTSL is a home interior documentation project. Video walkthroughs and 3D capture can help present room layouts, finishes and interior spaces in a clear visual record.",
    details: [
      {
        heading: "Project Focus",
        text: "Home interior documentation, room-by-room visualization and digital presentation of finished spaces."
      },
      {
        heading: "Geospatial Workflow",
        text: "Interior video capture, image-based 3D reconstruction, spatial measurements and walkthrough visualization."
      },
      {
        heading: "Digital Deliverables",
        text: "Potential outputs include walkthrough videos, interior 3D models, floor plan references and documentation images."
      },
      {
        heading: "Applications",
        text: "Interior design presentation, progress documentation, client walkthroughs and digital project records."
      }
    ]
  }
];


const fallbackImage =
  "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=1000&q=85";


/* applies the playback speed of a video item (2x only when speed: 2 is set) */
function applyPlaybackSpeed(event, speed) {
  const video = event.currentTarget;
  const rate = speed || 1;


  video.defaultPlaybackRate = rate;
  video.playbackRate = rate;
}


export default function Blogs() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();


  const selectedProjectId = searchParams.get("project");


  const selectedProject = projects.find(
    (project) => project.id === selectedProjectId
  );


  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }, [selectedProjectId]);


  function handleProjectClick(projectId) {
    navigate(`/blogs?project=${encodeURIComponent(projectId)}`);
  }


  function handleBack() {
    navigate("/blogs");
  }


  return (
    <div className="blogs-page">
      <style>{`
        .blogs-page,
        .blogs-page * {
          box-sizing: border-box;
        }


        .blogs-page {
          --oq-blue: #1264d8;
          --oq-blue-dark: #0846a8;
          --oq-blue-soft: #edf5ff;
          --oq-text: #172b45;
          --oq-muted: #65758a;
          --oq-border: #e3ebf5;
          --oq-navy: rgba(4, 30, 65, 0.8);

          min-height: 100vh;
          padding: 110px 7% 80px;
          background: #f5f9ff;
          color: var(--oq-text);
          font-family: Inter, Arial, sans-serif;
        }


        .blogs-header {
          max-width: 850px;
          margin: 0 auto 55px;
          text-align: center;
        }


        .blogs-label {
          display: inline-block;
          margin-bottom: 16px;
          color: var(--oq-blue);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2.5px;
          text-transform: uppercase;
        }


        .blogs-header h1 {
          margin: 0;
          color: var(--oq-text);
          font-size: clamp(36px, 5vw, 62px);
          font-weight: 700;
          letter-spacing: -2px;
        }


        .blogs-header p {
          margin: 18px auto 0;
          max-width: 650px;
          color: var(--oq-muted);
          font-size: 16px;
          line-height: 1.8;
        }


        .blogs-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 28px;
          max-width: 1150px;
          margin: 0 auto;
        }


        .blog-project-card {
          overflow: hidden;
          border: 1px solid var(--oq-border);
          border-radius: 18px;
          background: #ffffff;
          box-shadow: 0 12px 35px rgba(20, 60, 110, 0.07);
          transition: transform .3s ease, box-shadow .3s ease, border-color .3s ease;
          cursor: pointer;
        }


        .blog-project-card:hover {
          transform: translateY(-7px);
          border-color: #8dbdff;
          box-shadow: 0 20px 45px rgba(18, 100, 216, 0.14);
        }


        .blog-project-card:focus-visible {
          outline: 3px solid var(--oq-blue);
          outline-offset: 4px;
        }


        .blog-project-card img {
          display: block;
          width: 100%;
          height: 270px;
          object-fit: cover;
        }


        .blog-card-content {
          padding: 25px;
        }


        .blog-card-content .blog-category {
          color: var(--oq-blue);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.8px;
          text-transform: uppercase;
        }


        .blog-card-content h2 {
          margin: 12px 0 8px;
          color: var(--oq-text);
          font-size: 25px;
        }


        .blog-card-content p {
          margin: 0;
          color: var(--oq-muted);
          font-size: 14px;
          line-height: 1.8;
        }


        .blog-location {
          display: block;
          margin-top: 14px;
          color: var(--oq-muted);
          font-size: 12px;
        }


        .blog-read-more {
          display: inline-block;
          margin-top: 20px;
          color: var(--oq-blue);
          font-size: 14px;
          font-weight: 700;
        }


        .blog-detail {
          max-width: 1050px;
          margin: 0 auto;
        }


        .blog-back-button {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          margin-bottom: 30px;
          padding: 11px 18px;
          border: 1px solid var(--oq-border);
          border-radius: 30px;
          background: #ffffff;
          color: var(--oq-text);
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: background .2s ease;
        }


        .blog-back-button:hover {
          background: var(--oq-blue-soft);
        }


        .blog-detail-hero {
          overflow: hidden;
          border-radius: 20px;
          background: #ffffff;
          box-shadow: 0 15px 45px rgba(20, 60, 110, 0.1);
        }


        .blog-detail-hero img {
          display: block;
          width: 100%;
          height: 460px;
          object-fit: cover;
        }


        .blog-detail-heading {
          padding: 35px 40px;
        }


        .blog-detail-heading span {
          color: var(--oq-blue);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
        }


        .blog-detail-heading h1 {
          margin: 13px 0;
          color: var(--oq-text);
          font-size: clamp(34px, 5vw, 52px);
          letter-spacing: -1.5px;
        }


        .blog-detail-heading h3 {
          margin: 0;
          color: var(--oq-muted);
          font-size: 18px;
          font-weight: 500;
        }


        .blog-detail-heading p {
          margin: 15px 0 0;
          color: var(--oq-muted);
          font-size: 13px;
        }


        .blog-overview {
          margin-top: 28px;
          padding: 30px;
          border: 1px solid var(--oq-border);
          border-radius: 18px;
          background: #ffffff;
        }


        .blog-overview h2,
        .blog-section-title {
          margin: 0 0 15px;
          color: var(--oq-text);
          font-size: 24px;
        }


        .blog-overview > p {
          margin: 0;
          color: var(--oq-muted);
          font-size: 15px;
          line-height: 1.9;
        }


        .blog-details-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 20px;
          margin-top: 25px;
        }


        .blog-info-card {
          padding: 25px;
          border: 1px solid var(--oq-border);
          border-radius: 16px;
          background: #ffffff;
        }


        .blog-info-card h3 {
          margin: 0 0 12px;
          color: var(--oq-blue);
          font-size: 17px;
        }


        .blog-info-card p {
          margin: 0;
          color: var(--oq-muted);
          font-size: 14px;
          line-height: 1.8;
        }


        .blog-gallery {
          margin-top: 35px;
        }


        .blog-gallery-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
        }
        .blog-gallery-grid img {
          width: 100%;
          height: 260px;
          display: block;
          object-fit: cover;
          border-radius: 15px;
        }
        .blog-gallery-grid video {
          width: 100%;
          height: 260px;
          display: block;
          object-fit: cover;
          border-radius: 15px;
          background: #061a35;
        }
        .blog-video-wrap {
          position: relative;
        }
        .blog-video-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          z-index: 2;
          padding: 5px 11px;
          border-radius: 20px;
          background: var(--oq-navy);
          color: #ffffff;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1px;
          pointer-events: none;
        }
        .blog-gallery-caption {
          margin-top: 10px;
          color: var(--oq-muted);
          font-size: 13px;
        }
        .blog-not-found {
          max-width: 650px;
          margin: 80px auto;
          text-align: center;
        }
        .blog-not-found h1 {
          color: var(--oq-text);
          font-size: 34px;
        }
        .blog-not-found p {
          color: var(--oq-muted);
          line-height: 1.8;
        }


        @media (max-width: 750px) {
          .blogs-page {
            padding: 90px 18px 55px;
          } /* closing brace added */
          .blogs-grid,
          .blog-details-grid {
            grid-template-columns: 1fr;
          }
          .blog-project-card img {
            height: 230px;
          }
          .blog-detail-hero img {
            height: 280px;
          }
          .blog-detail-heading {
            padding: 25px 22px;
          }
          .blog-overview {
            padding: 23px;
          }
          .blog-gallery-grid {
            grid-template-columns: 1fr;
          }
          .blog-gallery-grid img,
          .blog-gallery-grid video {
            height: 230px;
          }
        }
      `}</style>
      {!selectedProject ? (
        <>
          <div className="blogs-header">
            <span className="blogs-label">Our Work</span>
            <h1>Ongoing Projects</h1>
            <p>
              Explore our geospatial, drone surveying, photogrammetry,
              heritage documentation and 3D digital visualization projects.
              Select a project to view its overview and details.
            </p>
          </div>
          <div className="blogs-grid">
            {projects.map((project) => (
              <article
                className="blog-project-card"
                key={project.id}
                role="button"
                tabIndex={0}
                onClick={() => handleProjectClick(project.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleProjectClick(project.id);
                  }
                }}
              >
                <img
                  src={project.images[0].url}
                  alt={project.images[0].alt}
                  loading="lazy"
                  onError={(e) => {
                    if (!e.currentTarget.dataset.fallback) {
                      e.currentTarget.dataset.fallback = "true";
                      e.currentTarget.src = fallbackImage;
                    }
                  }}
                />
                <div className="blog-card-content">
                  <span className="blog-category">
                    Geospatial Project
                  </span>
                  <h2>{project.title}</h2>
                  <p>{project.subtitle}</p>
                  <small className="blog-location">
                    {project.location}
                  </small>
                  <span className="blog-read-more">
                    View Project Details →
                  </span>
                </div>
              </article>
            ))}
          </div>
        </>
      ) : (
        <div className="blog-detail">
          <button
            type="button"
            className="blog-back-button"
            onClick={handleBack}
          >
            ← Back to All Projects
          </button>
          <div className="blog-detail-hero">
            <img
              src={selectedProject.images[0].url}
              alt={selectedProject.images[0].alt}
              onError={(e) => {
                if (!e.currentTarget.dataset.fallback) {
                  e.currentTarget.dataset.fallback = "true";
                  e.currentTarget.src = fallbackImage;
                }
              }}
            />
            <div className="blog-detail-heading">
              <span>Project Details</span>
              <h1>{selectedProject.title}</h1>
              <h3>{selectedProject.subtitle}</h3>
              <p>{selectedProject.location}</p>
            </div>
          </div>
          <section className="blog-overview">
            <h2>Project Overview</h2>
            <p>{selectedProject.overview}</p>
          </section>
          <section className="blog-overview">
            <h2>Project Information</h2>
            <div className="blog-details-grid">
              {selectedProject.details.map((detail) => (
                <div className="blog-info-card" key={detail.heading}>
                  <h3>{detail.heading}</h3>
                  <p>{detail.text}</p>
                </div>
              ))}
            </div>
          </section>
          <section className="blog-gallery">
            <h2 className="blog-section-title">
              Project Gallery
            </h2>
            <div className="blog-gallery-grid">
              {selectedProject.images.map((image) => (
                <div key={image.url}>
                  {image.type === "video" ? (
                    <div className="blog-video-wrap">
                      {image.speed && image.speed !== 1 && (
                        <span className="blog-video-badge">
                          {/* {image.speed}x SPEED */}            
                            {/* interior survey */}
                            Walkthrough Visualization
                        </span>
                      )}
                      <video
                        src={image.url}
                        controls
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        onLoadedMetadata={(e) =>
                          applyPlaybackSpeed(e, image.speed)
                        }
                        onPlay={(e) =>
                          applyPlaybackSpeed(e, image.speed)
                        }
                      />
                    </div>
                  ) : (
                    <img
                      src={image.url}
                      alt={image.alt}
                      loading="lazy"
                      onError={(e) => {
                        if (!e.currentTarget.dataset.fallback) {
                          e.currentTarget.dataset.fallback = "true";
                          e.currentTarget.src = fallbackImage;
                        }
                      }}
                    />
                  )}
                  <p className="blog-gallery-caption">
                    {image.alt}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}


