import React, { useEffect, useRef, useState } from "react";

// import IMAGE1 from "../assets/images/IMAGE1.jpg";
// import IMAGE2 from "../assets/images/IMAGE2.jpg";
// import IMAGE3 from "../assets/images/IMAGE3.png";
import IMAGE1 from "../assets/images/IMAGE1.svg";
import IMAGE2 from "../assets/images/IMAGE12.svg";
import IMAGE3 from "../assets/images/IMAGE3.svg";

const slides = [
  {
    label: "Data Capture",
    title: (
      <>
        Data
        <br />
        <span>Acquisition.</span>
      </>
    ),
    description: "Drone surveying and GNSS data collection.",
    image: IMAGE1,
  },
  {
    label: "Data Processing",
    title: (
      <>
        Smart
        <br />
        <span>Processing.</span>
      </>
    ),
    description: "Transform survey data into accurate 3D models.",
    image: IMAGE2,
  },
  {
    label: "Final Outputs",
    title: (
      <>
        Survey
        <br />
        <span>Deliverables.</span>
      </>
    ),
    description: "GIS data, CAD drawings and survey reports.",
    image: IMAGE3,
  },
];

export default function Main3() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let ticking = false;

    const updateActiveSlide = () => {
      const rect = section.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;

      // Total scroll distance through the image section
      const scrollDistance = window.innerHeight * (slides.length - 1);

      // Current scroll position inside the section
      const currentScroll = window.scrollY - sectionTop;

      const progress = Math.max(
        0,
        Math.min(1, currentScroll / scrollDistance)
      );

      const index = Math.round(progress * (slides.length - 1));

      setActiveIndex(index);
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateActiveSlide);
        ticking = true;
      }
    };

    updateActiveSlide();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <section className="main3-section" ref={sectionRef}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Outfit:wght@400;500;600;700;800&display=swap');

        * {
          box-sizing: border-box;
        }

        html,
        body {
          margin: 0;
          padding: 0;
          width: 100%;
        }

        .main3-section {
          width: 100%;
          height: 300vh;
          height: calc(100dvh * 3);
          position: relative;
          font-family: "DM Sans", sans-serif;
          background: #102b46;
          overflow: clip;
        }

        .workflow-sticky {
          position: sticky;
          top: 0;
          width: 100%;
          height: 100vh;
          height: 100dvh;
          min-height: 0;
          overflow: hidden;
          isolation: isolate;
          background: #102b46;
        }

        .workflow-slide {
          position: absolute;
          inset: 0;
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transition:
            opacity 1.1s ease,
            visibility 1.1s ease;
        }

        .workflow-slide.active {
          opacity: 1;
          visibility: visible;
          pointer-events: auto;
          z-index: 1;
        }

        /* IMAGE ZOOM EFFECT */

        .workflow-image {
          position: absolute;
          inset: -10% 0;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          transform: scale(1.2);
          transition:
            transform 7s cubic-bezier(.2,.7,.2,1);
          will-change: transform;
        }

        .workflow-slide.active .workflow-image {
          transform: scale(1) translate3d(0,-3%,0);
        }

        .workflow-slide:not(.active) .workflow-image {
          transform: scale(1.12) translate3d(0,4%,0);
        }

        /* DARK OVERLAY */

        .workflow-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            rgba(7,22,40,.78),
            rgba(7,22,40,.40) 55%,
            rgba(7,22,40,.15)
          );
        }

        /* TEXT CONTENT */

        .workflow-content {
          position: absolute;
          left: 9%;
          top: 50%;
          transform: translateY(-35%);
          color: white;
          max-width: 750px;
          width: 75%;
          padding: 20px;
        }

        .workflow-label {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 3px;
          text-transform: uppercase;
          margin-bottom: 22px;
          opacity: 0;
          transform: translateY(30px);
          transition: .8s ease .3s;
        }

        .workflow-label::before {
          content: "";
          width: 35px;
          height: 2px;
          flex-shrink: 0;
          background: #f39a45;
        }

        .workflow-content h1 {
          font-family: "Outfit", sans-serif;
          font-size: clamp(55px, 8vw, 105px);
          line-height: .98;
          font-weight: 700;
          letter-spacing: -3px;
          margin: 0 0 22px;
          opacity: 0;
          transform: translateY(55px);
          transition: 1s cubic-bezier(.2,.7,.2,1) .4s;
        }

        .workflow-content h1 span {
          color: #77b6ff;
        }

        .workflow-content p {
          max-width: 420px;
          font-size: 15px;
          line-height: 1.7;
          color: rgba(255,255,255,.85);
          opacity: 0;
          transform: translateY(35px);
          transition: .9s ease .6s;
        }

        /* TEXT ANIMATION */

        .workflow-slide.active .workflow-label,
        .workflow-slide.active .workflow-content h1,
        .workflow-slide.active .workflow-content p {
          opacity: 1;
          transform: translateY(0);
        }

        /* SCROLL PROGRESS INDICATOR */

        .workflow-progress {
          position: absolute;
          right: 5%;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
          z-index: 10;
        }

        .workflow-progress-item {
          width: 3px;
          height: 45px;
          border: none;
          padding: 0;
          background: rgba(255,255,255,.35);
          transition: background .4s ease, height .4s ease;
        }

        .workflow-progress-item.active {
          height: 65px;
          background: #f39a45;
        }

        .workflow-counter {
          color: white;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
          margin-top: 10px;
          white-space: nowrap;
        }

        /* =================================
           LARGE DESKTOPS / ULTRA-WIDE
        ================================= */

        @media (min-width: 1600px) {
          .workflow-content {
            left: 10%;
            max-width: 950px;
          }

          .workflow-content h1 {
            font-size: clamp(100px, 7vw, 140px);
          }

          .workflow-content p {
            font-size: 18px;
            max-width: 520px;
          }

          .workflow-label {
            font-size: 14px;
          }

          .workflow-progress {
            right: 6%;
            gap: 18px;
          }

          .workflow-progress-item {
            height: 55px;
          }

          .workflow-progress-item.active {
            height: 75px;
          }
        }

        /* =================================
           STANDARD DESKTOPS / LAPTOPS
        ================================= */

        @media (min-width: 1025px) and (max-width: 1599px) {
          .workflow-content {
            left: 8%;
            max-width: 750px;
          }

          .workflow-content h1 {
            font-size: clamp(65px, 7.5vw, 105px);
          }
        }

        /* =================================
           SMALL LAPTOPS
        ================================= */

        @media (min-width: 769px) and (max-width: 1024px) {
          .workflow-content {
            left: 7%;
            width: 78%;
            max-width: 680px;
          }

          .workflow-content h1 {
            font-size: clamp(58px, 7vw, 78px);
            letter-spacing: -2.5px;
          }

          .workflow-content p {
            font-size: 15px;
          }

          .workflow-progress {
            right: 4%;
          }
        }

        /* =================================
           TABLETS - LANDSCAPE
        ================================= */

        @media (min-width: 769px) and (max-width: 1100px)
          and (orientation: landscape) {
          .workflow-content {
            top: 48%;
            left: 6%;
            width: 75%;
          }

          .workflow-content h1 {
            font-size: clamp(52px, 6vw, 75px);
          }

          .workflow-label {
            margin-bottom: 16px;
          }

          .workflow-content p {
            font-size: 14px;
          }
        }

        /* =================================
           TABLETS - PORTRAIT
        ================================= */

        @media (min-width: 600px) and (max-width: 768px) {
          .workflow-content {
            left: 6%;
            right: 10%;
            width: 84%;
            max-width: 620px;
            top: 50%;
            padding: 15px;
          }

          .workflow-content h1 {
            font-size: clamp(58px, 10vw, 76px);
            letter-spacing: -2px;
          }

          .workflow-content p {
            font-size: 15px;
            max-width: 380px;
          }

          .workflow-label {
            font-size: 11px;
            letter-spacing: 2.5px;
          }

          .workflow-progress {
            right: 4%;
            gap: 12px;
          }

          .workflow-progress-item {
            height: 38px;
          }

          .workflow-progress-item.active {
            height: 52px;
          }
        }

        /* =================================
           MOBILE DEVICES
        ================================= */

        @media (max-width: 599px) {
          .workflow-content {
            left: 5%;
            right: 9%;
            width: 86%;
            max-width: none;
            top: 50%;
            transform: translateY(-40%);
            padding: 10px;
          }

          .workflow-content h1 {
            font-size: clamp(46px, 11vw, 64px);
            line-height: 1.02;
            letter-spacing: -2px;
            margin-bottom: 18px;
          }

          .workflow-content p {
            max-width: 320px;
            font-size: 14px;
            line-height: 1.65;
          }

          .workflow-label {
            font-size: 10px;
            letter-spacing: 2px;
            gap: 9px;
            margin-bottom: 18px;
          }

          .workflow-label::before {
            width: 25px;
          }

          .workflow-progress {
            right: 3%;
            gap: 10px;
          }

          .workflow-progress-item {
            width: 3px;
            height: 30px;
          }

          .workflow-progress-item.active {
            height: 43px;
          }

          .workflow-counter {
            font-size: 10px;
            letter-spacing: 1px;
          }

          .workflow-overlay {
            background: linear-gradient(
              90deg,
              rgba(7,22,40,.82),
              rgba(7,22,40,.58) 65%,
              rgba(7,22,40,.30)
            );
          }

          .workflow-image {
            background-position: center center;
          }
        }

        /* =================================
           SMALL MOBILE SCREENS
        ================================= */

        @media (max-width: 380px) {
          .workflow-content {
            left: 4%;
            right: 10%;
            width: 86%;
            padding: 8px;
          }

          .workflow-content h1 {
            font-size: clamp(40px, 10.5vw, 48px);
            letter-spacing: -1.5px;
          }

          .workflow-content p {
            font-size: 12px;
          }

          .workflow-label {
            font-size: 9px;
            letter-spacing: 1.5px;
          }

          .workflow-progress {
            right: 2.5%;
            gap: 8px;
          }

          .workflow-progress-item {
            height: 26px;
          }

          .workflow-progress-item.active {
            height: 38px;
          }
        }

        /* =================================
           VERY SMALL VIEWPORT HEIGHTS
        ================================= */

        @media (max-height: 600px) {
          .workflow-content {
            top: 50%;
            transform: translateY(-42%);
          }

          .workflow-label {
            margin-bottom: 12px;
          }

          .workflow-content h1 {
            font-size: clamp(42px, 6vw, 65px);
            margin-bottom: 12px;
          }

          .workflow-content p {
            font-size: 13px;
            line-height: 1.5;
          }

          .workflow-progress {
            gap: 8px;
          }

          .workflow-progress-item {
            height: 28px;
          }

          .workflow-progress-item.active {
            height: 40px;
          }
        }

        /* =================================
           MOBILE LANDSCAPE
        ================================= */

        @media (max-width: 900px)
          and (max-height: 500px)
          and (orientation: landscape) {
          .workflow-content {
            left: 7%;
            width: 75%;
            top: 50%;
            transform: translateY(-42%);
            padding: 5px;
          }

          .workflow-label {
            font-size: 9px;
            margin-bottom: 8px;
          }

          .workflow-content h1 {
            font-size: clamp(32px, 6vw, 48px);
            line-height: 1;
            margin-bottom: 8px;
          }

          .workflow-content p {
            font-size: 11px;
            line-height: 1.4;
          }

          .workflow-progress {
            right: 4%;
            gap: 6px;
          }

          .workflow-progress-item {
            height: 22px;
          }

          .workflow-progress-item.active {
            height: 32px;
          }

          .workflow-counter {
            font-size: 9px;
          }
        }

        /* =================================
           REDUCED MOTION ACCESSIBILITY
        ================================= */

        @media (prefers-reduced-motion: reduce) {
          .workflow-slide,
          .workflow-image,
          .workflow-content * {
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <div className="workflow-sticky">
        {slides.map((slide, index) => (
          <div
            className={`workflow-slide ${
              index === activeIndex ? "active" : ""
            }`}
            key={slide.label}
          >
            <div
              className="workflow-image"
              style={{
                backgroundImage: `url("${slide.image}")`,
              }}
            />

            <div className="workflow-overlay" />

            <div className="workflow-content">
              <div className="workflow-label">
                {slide.label}
              </div>

              <h1>{slide.title}</h1>

              <p>{slide.description}</p>
            </div>
          </div>
        ))}

        <div className="workflow-progress">
          {slides.map((slide, index) => (
            <div
              key={slide.label}
              className={`workflow-progress-item ${
                index === activeIndex ? "active" : ""
              }`}
            />
          ))}

          <div className="workflow-counter">
            0{activeIndex + 1} / 0{slides.length}
          </div>
        </div>
      </div>
    </section>
  );
}









