import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import pointcloud from "../../assets/images/pointcloud.svg";
import advancedDrone from "../../assets/images/AdvancedDronetechnology.svg";
import viplavImage from "../../assets/images/viplavvalluri.svg";
import accessibility from "../../assets/images/accessibility.svg";

/* ===================== LOCAL IMAGES ONLY ===================== */

const IMAGES = {
  hero: advancedDrone,
  about: advancedDrone,
  platform: advancedDrone,
  digitalTwin: pointcloud,
  accessibility,
  viplav: viplavImage,
};

/* ===================== TESTIMONIALS ===================== */

const testimonials = [
  {
    name: "Sri Rama",
    role: "Managing Director, Lantek Engineering Consultants",
    initials: "SR",
    quote:
      "The comparison feature proved to be an invaluable tool for our construction project. The ability to accurately track stockpile levels in real-time enabled us to optimise our material management, prevent delays, and maintain consistent project progress. We highly commend Oqlo for providing such a valuable and efficient solution.",
  },
  {
    name: "Viplav Valluri",
    role: "Founder, VASA HABITATS PRIVATE LIMITED",
    image: IMAGES.viplav,
    quote:
      "I was truly impressed with the drone-based survey conducted by Oqlo. The accuracy was outstanding, around 99%, which surpassed our expectations and what we could have achieved with a traditional survey. It was also much more efficient and cost-effective. I highly recommend their services!",
  },
  {
    name: "Surya Prakash G",
    role: "Managing Director, S P ASSOCIATES",
    initials: "SP",
    quote:
      "Oqlo’s drone services provided us with highly detailed site analysis and mapping, allowing us to make more informed decisions. The technology was seamless, and the team was very professional.",
  },
];

/* ===================== REVEAL ANIMATION ===================== */

function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Show content immediately if IntersectionObserver is unavailable.
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`oq-reveal ${visible ? "show" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ===================== IMAGE COMPONENT ===================== */

function Image({ src, alt = "", className = "" }) {
  const [failed, setFailed] = useState(false);

  return (
    <img
      src={failed ? IMAGES.hero : src}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      onError={() => {
        if (!failed) setFailed(true);
      }}
    />
  );
}

/* ===================== STYLES ===================== */

const STYLES = `
.oq-about,
.oq-about * {
  box-sizing: border-box;
}

.oq-about {
  --blue: #1264d8;
  --blue-light: #eaf3ff;
  --blue-dark: #0846a8;
  --navy: #071b38;
  --text: #172b45;
  --muted: #65758a;
  --border: #e2eaf4;

  width: 100%;
  overflow: hidden;
  background: #fff;
  color: var(--text);
  font-family: Inter, Arial, Helvetica, sans-serif;
}

.oq-about img {
  display: block;
  max-width: 100%;
}

.oq-container {
  width: min(1200px, 90%);
  margin: auto;
}

.oq-section {
  padding: 105px 0;
}

.oq-reveal {
  opacity: 0;
  transform: translateY(32px);
  transition: opacity .8s ease, transform .8s ease;
}

.oq-reveal.show {
  opacity: 1;
  transform: translateY(0);
}

/* COMMON HEADINGS */

.oq-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 10px 17px;
  border: 1px solid #d6e7ff;
  border-radius: 50px;
  background: var(--blue-light);
  color: var(--blue);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.6px;
  text-transform: uppercase;
}

.oq-eyebrow::before {
  content: "";
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--blue);
}

.oq-heading {
  max-width: 780px;
  margin: 0 auto 55px;
  text-align: center;
}

.oq-heading h2 {
  margin: 20px 0 16px;
  color: var(--text);
  font-size: clamp(32px, 4vw, 51px);
  line-height: 1.13;
  letter-spacing: -2px;
  font-weight: 800;
}

.oq-heading p {
  max-width: 680px;
  margin: auto;
  color: var(--muted);
  font-size: 16px;
  line-height: 1.85;
}

.oq-blue {
  color: var(--blue);
}

/* BUTTONS */

.oq-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 54px;
  padding: 0 28px;
  border-radius: 7px;
  text-decoration: none;
  font-size: 14px;
  font-weight: 750;
  transition: .3s ease;
}

.oq-btn-primary {
  color: #fff;
  background: var(--blue);
  border: 1px solid var(--blue);
  box-shadow: 0 10px 25px rgba(18,100,216,.2);
}

.oq-btn-primary:hover {
  color: #fff;
  background: var(--blue-dark);
  border-color: var(--blue-dark);
  transform: translateY(-3px);
  box-shadow: 0 15px 30px rgba(18,100,216,.25);
}

.oq-btn-outline {
  color: #fff;
  background: transparent;
  border: 1px solid rgba(255,255,255,.55);
}

.oq-btn-outline:hover {
  color: var(--blue);
  background: #fff;
  transform: translateY(-3px);
}

/* HERO */

.oq-hero {
  position: relative;
  display: flex;
  align-items: center;
  min-height: 720px;
  overflow: hidden;
  isolation: isolate;
  background: var(--navy);
}

.oq-hero-bg {
  position: absolute;
  inset: 0;
  z-index: -2;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: .48;
  animation: oqHeroZoom 22s ease-in-out infinite alternate;
}

@keyframes oqHeroZoom {
  from { transform: scale(1); }
  to { transform: scale(1.08); }
}

.oq-hero-overlay {
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(
    90deg,
    rgba(4,19,43,.97) 0%,
    rgba(5,34,75,.87) 55%,
    rgba(5,42,90,.32) 100%
  );
}

.oq-hero-content {
  width: min(1200px, 90%);
  margin: auto;
  padding: 100px 0 85px;
  color: #fff;
}

.oq-hero-tag {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  padding: 11px 18px;
  border: 1px solid rgba(255,255,255,.3);
  border-radius: 50px;
  background: rgba(255,255,255,.09);
  backdrop-filter: blur(12px);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2px;
}

.oq-hero-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #64adff;
  box-shadow: 0 0 15px #64adff;
}

.oq-hero h1 {
  max-width: 850px;
  margin: 30px 0 22px;
  font-size: clamp(44px, 6.5vw, 82px);
  line-height: 1.04;
  letter-spacing: -3.5px;
  font-weight: 850;
}

.oq-hero h1 span {
  color: #70b5ff;
}

.oq-hero-description {
  max-width: 720px;
  color: rgba(255,255,255,.82);
  font-size: 17px;
  line-height: 1.9;
}

.oq-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  margin-top: 32px;
}

.oq-hero-stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  max-width: 850px;
  gap: 25px;
  margin-top: 55px;
  padding-top: 28px;
  border-top: 1px solid rgba(255,255,255,.2);
}

.oq-hero-stat span {
  display: block;
  margin-bottom: 8px;
  color: rgba(255,255,255,.6);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.2px;
  text-transform: uppercase;
}

.oq-hero-stat strong {
  color: #fff;
  font-size: 16px;
  font-weight: 750;
}

/* INTRODUCTION */

.oq-intro {
  padding: 85px 0;
  background: #f5f9ff;
  border-bottom: 1px solid var(--border);
}

.oq-intro-content {
  max-width: 950px;
  margin: auto;
  text-align: center;
}

.oq-intro-content h2 {
  margin: 22px 0 18px;
  font-size: clamp(30px, 4vw, 46px);
  line-height: 1.2;
  letter-spacing: -1.7px;
}

.oq-intro-content p {
  margin: 0;
  color: var(--muted);
  font-size: 18px;
  line-height: 1.9;
}

/* ABOUT OQLO */

.oq-about-grid {
  display: grid;
  grid-template-columns: 1.05fr .95fr;
  align-items: center;
  gap: 70px;
}

.oq-about-image {
  position: relative;
  min-height: 500px;
  overflow: hidden;
  border-radius: 20px;
  background: #eaf2fb;
  box-shadow: 0 22px 60px rgba(15,55,105,.13);
}

.oq-about-image img {
  width: 100%;
  height: 500px;
  object-fit: cover;
  transition: transform .7s ease;
}

.oq-about-image:hover img {
  transform: scale(1.06);
}

.oq-image-label {
  position: absolute;
  left: 22px;
  bottom: 22px;
  padding: 15px 20px;
  border: 1px solid rgba(255,255,255,.2);
  border-radius: 9px;
  color: #fff;
  background: rgba(5,30,66,.88);
  backdrop-filter: blur(10px);
  font-size: 12px;
  font-weight: 800;
  letter-spacing: .7px;
}

.oq-about-copy h2 {
  margin: 20px 0;
  font-size: clamp(32px, 4vw, 49px);
  line-height: 1.13;
  letter-spacing: -2px;
}

.oq-about-copy p {
  margin: 0 0 18px;
  color: var(--muted);
  font-size: 15px;
  line-height: 1.95;
}

.oq-about-points {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 13px;
  margin-top: 28px;
}

.oq-about-point {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 14px;
  border: 1px solid var(--border);
  border-radius: 9px;
  background: #fff;
  font-size: 13px;
  font-weight: 750;
  transition: .35s ease;
}

.oq-about-point:hover {
  color: #fff;
  background: var(--blue);
  border-color: var(--blue);
  transform: translateY(-4px);
  box-shadow: 0 12px 28px rgba(18,100,216,.25);
}

.oq-check {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 25px;
  height: 25px;
  border-radius: 50%;
  color: var(--blue);
  background: var(--blue-light);
  transition: .35s ease;
}

.oq-about-point:hover .oq-check {
  color: var(--blue);
  background: #fff;
}

/* PLATFORM HIGHLIGHTS */

.oq-platform-section {
  background: #f5f9ff;
}

.oq-platform-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

.oq-platform-card {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 16px;
  background: #fff;
  transition: .4s ease;
  min-width: 0;
}

.oq-platform-card::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(135deg, #1264d8, #0846a8);
  opacity: 0;
  transition: opacity .4s ease;
  pointer-events: none;
}

.oq-platform-card:hover::before {
  opacity: .96;
}

.oq-platform-card img {
  width: 100%;
  height: 220px;
  object-fit: cover;
  transition: transform .6s ease;
}

.oq-platform-card:hover img {
  transform: scale(1.08);
}

.oq-platform-body {
  position: relative;
  z-index: 2;
  padding: 27px 25px 30px;
  transition: color .4s ease;
}

.oq-platform-number {
  color: var(--blue);
  font-size: 12px;
  font-weight: 850;
  letter-spacing: 1.5px;
  transition: color .4s ease;
}

.oq-platform-body h3 {
  margin: 12px 0 10px;
  font-size: 21px;
  letter-spacing: -.5px;
  transition: color .4s ease;
}

.oq-platform-body p {
  margin: 0;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.85;
  transition: color .4s ease;
}

.oq-platform-card:hover {
  transform: translateY(-8px);
  border-color: var(--blue);
  box-shadow: 0 22px 48px rgba(18,100,216,.22);
}

.oq-platform-card:hover .oq-platform-number,
.oq-platform-card:hover .oq-platform-body h3,
.oq-platform-card:hover .oq-platform-body p {
  color: #fff;
}

/* WHY OQLO */

.oq-why {
  position: relative;
  overflow: hidden;
  color: #fff;
  background: var(--navy);
}

.oq-why::before {
  content: "";
  position: absolute;
  top: -220px;
  right: -130px;
  width: 520px;
  height: 520px;
  border-radius: 50%;
  background: rgba(28,112,225,.13);
  filter: blur(2px);
}

.oq-why .oq-heading h2 {
  color: #fff;
}

.oq-why .oq-heading p {
  color: rgba(255,255,255,.65);
}

.oq-why .oq-eyebrow {
  color: #91c4ff;
  background: rgba(255,255,255,.08);
  border-color: rgba(255,255,255,.18);
}

.oq-why .oq-eyebrow::before {
  background: #91c4ff;
}

.oq-why-grid {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.oq-why-card {
  position: relative;
  overflow: hidden;
  padding: 36px 28px;
  border: 1px solid rgba(255,255,255,.14);
  border-radius: 14px;
  background: rgba(255,255,255,.055);
  transition: .4s ease;
}

.oq-why-card::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #2588ef, #0750b8);
  opacity: 0;
  transition: opacity .4s ease;
}

.oq-why-card:hover::before {
  opacity: 1;
}

.oq-why-card > * {
  position: relative;
  z-index: 1;
}

.oq-why-card:hover {
  transform: translateY(-7px);
  border-color: #438de7;
  box-shadow: 0 20px 45px rgba(0,90,210,.3);
}

.oq-why-icon {
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  margin-bottom: 22px;
  border-radius: 15px;
  color: #fff;
  background: linear-gradient(135deg, #2588ef, #0750b8);
  font-size: 25px;
  transition: .4s ease;
}

.oq-why-card:hover .oq-why-icon {
  color: var(--blue);
  background: #fff;
}

.oq-why-card h3 {
  margin: 0 0 12px;
  font-size: 20px;
}

.oq-why-card p {
  margin: 0;
  color: rgba(255,255,255,.65);
  font-size: 14px;
  line-height: 1.85;
  transition: color .4s ease;
}

.oq-why-card:hover p {
  color: rgba(255,255,255,.9);
}

/* VISION AND MISSION */

.oq-vm-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.oq-vm-card {
  position: relative;
  min-height: 270px;
  overflow: hidden;
  padding: 42px;
  border: 1px solid var(--border);
  border-radius: 18px;
  background: #fff;
  box-shadow: 0 12px 35px rgba(20,60,110,.06);
  transition: .4s ease;
}

.oq-vm-card::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #1264d8, #0846a8);
  opacity: 0;
  transition: opacity .4s ease;
}

.oq-vm-card:hover::before {
  opacity: 1;
}

.oq-vm-card > * {
  position: relative;
  z-index: 1;
  transition: color .4s ease;
}

.oq-vm-card:hover {
  transform: translateY(-6px);
  border-color: var(--blue);
  box-shadow: 0 20px 50px rgba(18,100,216,.2);
}

.oq-vm-card::after {
  content: "";
  position: absolute;
  top: -65px;
  right: -65px;
  width: 190px;
  height: 190px;
  border-radius: 50%;
  background: var(--blue-light);
  transition: .4s ease;
}

.oq-vm-card:hover::after {
  background: rgba(255,255,255,.12);
  transform: scale(1.4);
}

.oq-vm-icon {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 58px;
  height: 58px;
  border-radius: 15px;
  color: #fff;
  background: linear-gradient(135deg, #2588ef, #0846a8);
  font-size: 25px;
  transition: .4s ease;
}

.oq-vm-card:hover .oq-vm-icon {
  color: var(--blue);
  background: #fff;
}

.oq-vm-card h3 {
  position: relative;
  z-index: 1;
  margin: 25px 0 13px;
  font-size: 27px;
}

.oq-vm-card p {
  position: relative;
  z-index: 1;
  max-width: 480px;
  margin: 0;
  color: var(--muted);
  font-size: 15px;
  line-height: 1.9;
}

.oq-vm-card:hover h3,
.oq-vm-card:hover p {
  color: #fff;
}

/* CLIENT TESTIMONIALS */

.oq-testimonials {
  background: #f5f9ff;
}

.oq-testimonial-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: stretch;
  gap: 22px;
}

.oq-testimonial-card {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 30px 27px;
  border: 1px solid #e1eaf5;
  border-radius: 17px;
  background: #fff;
  box-shadow: 0 10px 35px rgba(20,60,110,.055);
  transition: .35s ease;
}

.oq-testimonial-card:hover {
  transform: translateY(-8px);
  border-color: #a8cbfa;
  box-shadow: 0 22px 48px rgba(18,100,216,.12);
}

.oq-quote-symbol {
  color: #c5ddff;
  font-family: Georgia, serif;
  font-size: 65px;
  font-weight: 800;
  line-height: .8;
}

.oq-stars {
  margin: 17px 0;
  color: #f1ad32;
  font-size: 16px;
  letter-spacing: 3px;
}

.oq-testimonial-quote {
  flex: 1;
  margin: 0;
  color: #50647c;
  font-size: 14px;
  line-height: 1.9;
}

.oq-client-info {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 27px;
  padding-top: 22px;
  border-top: 1px solid var(--border);
}

.oq-client-photo {
  flex-shrink: 0;
  width: 58px;
  height: 58px;
  overflow: hidden;
  border: 2px solid #e4efff;
  border-radius: 50%;
  background: var(--blue-light);
}

.oq-client-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.oq-client-initials {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  color: #fff;
  background: linear-gradient(135deg, #2588ef, #0846a8);
  font-size: 17px;
  font-weight: 800;
}

.oq-client-details {
  min-width: 0;
}

.oq-client-details strong {
  display: block;
  color: var(--text);
  font-size: 14px;
  font-weight: 800;
}

.oq-client-details span {
  display: block;
  margin-top: 5px;
  color: var(--muted);
  font-size: 11px;
  line-height: 1.55;
}

/* CTA */

.oq-cta {
  padding: 90px 0;
  background: radial-gradient(circle at 50% 0%, #e4f0ff, #fff 72%);
}

.oq-cta-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 28px;
  padding: 48px;
  border: 1px solid #d7e7fc;
  border-radius: 20px;
  background: #fff;
  box-shadow: 0 20px 55px rgba(20,60,110,.09);
}

.oq-cta-copy {
  max-width: 680px;
}

.oq-cta-copy h2 {
  margin: 0 0 12px;
  font-size: clamp(27px, 3.5vw, 39px);
  line-height: 1.2;
  letter-spacing: -1.4px;
}

.oq-cta-copy p {
  margin: 0;
  color: var(--muted);
  font-size: 15px;
  line-height: 1.8;
}

/* RESPONSIVE */

@media (max-width: 1000px) {
  .oq-about-grid {
    gap: 40px;
  }

  .oq-testimonial-grid {
    grid-template-columns: 1fr 1fr;
  }

  .oq-testimonial-card:last-child {
    grid-column: 1 / -1;
  }

  .oq-platform-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 760px) {
  .oq-section {
    padding: 75px 0;
  }

  .oq-hero {
    min-height: 680px;
  }

  .oq-hero h1 {
    letter-spacing: -2px;
  }

  .oq-hero-stats {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .oq-about-grid {
    grid-template-columns: 1fr;
  }

  .oq-about-image,
  .oq-about-image img {
    min-height: 340px;
    height: 340px;
  }

  .oq-platform-grid,
  .oq-why-grid {
    grid-template-columns: 1fr;
  }

  .oq-vm-grid {
    grid-template-columns: 1fr;
  }

  .oq-cta-box {
    padding: 32px 25px;
  }
}

@media (max-width: 560px) {
  .oq-container,
  .oq-hero-content {
    width: 91%;
  }

  .oq-hero {
    min-height: 700px;
  }

  .oq-hero h1 {
    font-size: clamp(36px, 10vw, 43px);
  }

  .oq-hero-description {
    font-size: 15px;
  }

  .oq-hero-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .oq-btn {
    width: 100%;
  }

  .oq-about-points {
    grid-template-columns: 1fr;
  }

  .oq-platform-grid,
  .oq-testimonial-grid {
    grid-template-columns: 1fr;
  }

  .oq-testimonial-card:last-child {
    grid-column: auto;
  }

  .oq-vm-card {
    padding: 32px 25px;
  }

  .oq-cta-box {
    padding: 28px 22px;
  }

  .oq-heading h2,
  .oq-about-copy h2 {
    letter-spacing: -1px;
  }

  .oq-intro-content p {
    font-size: 16px;
  }
}

/* TABLET LANDSCAPE / SMALL LAPTOP */

@media (min-width: 761px) and (max-width: 1100px) {
  .oq-container,
  .oq-hero-content {
    width: 92%;
  }

  .oq-about-grid {
    gap: 32px;
  }

  .oq-about-image,
  .oq-about-image img {
    height: 420px;
    min-height: 420px;
  }

  .oq-about-points {
    gap: 9px;
  }

  .oq-about-point {
    padding: 11px;
    font-size: 12px;
  }
}

/* REDUCED MOTION */

@media (prefers-reduced-motion: reduce) {
  .oq-reveal {
    opacity: 1;
    transform: none;
    transition: none;
  }

  .oq-hero-bg {
    animation: none;
  }

  .oq-about *,
  .oq-about *::before,
  .oq-about *::after {
    scroll-behavior: auto !important;
    transition-duration: .01ms !important;
  }
}
`;

/* ===================== ABOUT PAGE ===================== */

function About() {
  return (
    <div className="oq-about">
      <style>{STYLES}</style>

      {/* HERO SECTION */}

      <section className="oq-hero">
        <Image
          src={IMAGES.hero}
          alt="OQLO advanced drone technology"
          className="oq-hero-bg"
        />

        <div className="oq-hero-overlay" />

        <div className="oq-hero-content">
          <Reveal>
            <span className="oq-hero-tag">
              <span className="oq-hero-dot" />
              ABOUT OQLO.AI
            </span>

            <h1>
              Welcome to
              <span> OQLO.AI</span>
            </h1>

            <p className="oq-hero-description">
              OQLO.AI is a self-contained solution for fast, precise
              digital twin generation, offering a powerful cloud-based
              3D reconstruction platform with exceptional accuracy.
              <br />
              <br />
              We deliver advanced digital twin solutions for physical
              assets, optimising workflows while reducing time and costs.
              With cloud-powered analytics, we bring precision, efficiency
              and seamless integration to every project.
            </p>

            <div className="oq-hero-actions">
              <a
                href="https://www.oqlo.ai/contact"
                className="oq-btn oq-btn-primary"
                target="_blank"
                rel="noreferrer"
              >
                Contact Us <span>→</span>
              </a>

              <Link to="/process" className="oq-btn oq-btn-outline">
                Explore OQLO <span>↗</span>
              </Link>
            </div>
          </Reveal>

          <Reveal delay={180}>
            <div className="oq-hero-stats">
              <div className="oq-hero-stat">
                <span>Our Focus</span>
                <strong>Digital Twin Generation</strong>
              </div>

              <div className="oq-hero-stat">
                <span>Our Platform</span>
                <strong>Cloud-Based 3D Platform</strong>
              </div>

              <div className="oq-hero-stat">
                <span>Our Approach</span>
                <strong>Speed & Precision</strong>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* COMPANY INTRODUCTION */}

      <section className="oq-intro">
        <div className="oq-container">
          <Reveal className="oq-intro-content">
            <span className="oq-eyebrow">WHO WE ARE</span>

            <h2>
              Transforming the way you
              <span className="oq-blue"> understand the real world.</span>
            </h2>

            <p>
              We’re here to transform the way you tackle site surveys
              with our game-changing drone technology and AI-powered
              smart platform. No more slow, outdated methods — we deliver
              speed, accuracy and real cost savings.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ABOUT OQLO */}

      <section className="oq-section">
        <div className="oq-container oq-about-grid">
          <Reveal className="oq-about-image">
            <Image
              src={IMAGES.about}
              alt="OQLO advanced drone technology"
            />

            <div className="oq-image-label">
              OQLO DRONE TECHNOLOGY
            </div>
          </Reveal>

          <Reveal delay={120} className="oq-about-copy">
            <span className="oq-eyebrow">ABOUT OQLO.AI</span>

            <h2>
              From real-world surveys to
              <span className="oq-blue"> digital intelligence.</span>
            </h2>

            <p>
              With OQLO, drones gather crystal-clear data, which our
              platform processes to create dynamic digital twins —
              interactive 3D representations that enhance planning
              and decision-making.
            </p>

            <p>
              We make your work simpler, faster and more efficient.
              Whether in construction, interior design, agriculture
              or mining, our technology helps you power through
              projects of every scale.
            </p>

            <p>
              From start to finish, we support your workflow with
              advanced drone surveys and intelligent digital solutions.
              Say goodbye to traditional survey limitations and move
              towards smarter, data-driven decisions.
            </p>

            <div className="oq-about-points">
              <div className="oq-about-point">
                <span className="oq-check">✓</span>
                Drone-Based Surveys
              </div>

              <div className="oq-about-point">
                <span className="oq-check">✓</span>
                AI-Powered Platform
              </div>

              <div className="oq-about-point">
                <span className="oq-check">✓</span>
                Interactive Digital Twins
              </div>

              <div className="oq-about-point">
                <span className="oq-check">✓</span>
                Cloud-Based Analytics
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PLATFORM HIGHLIGHTS */}

      <section className="oq-section oq-platform-section">
        <div className="oq-container">
          <Reveal className="oq-heading">
            <span className="oq-eyebrow">THE OQLO PLATFORM</span>

            <h2>
              Powerful technology.
              <span className="oq-blue"> Smarter workflows.</span>
            </h2>

            <p>
              OQLO combines drone data capture, advanced 3D
              reconstruction and cloud-powered visualisation
              in one connected digital experience.
            </p>
          </Reveal>

          <div className="oq-platform-grid">
            <Reveal>
              <article className="oq-platform-card">
                <Image
                  src={IMAGES.platform}
                  alt="Advanced drone technology"
                />

                <div className="oq-platform-body">
                  <span className="oq-platform-number">
                    01 / DATA CAPTURE
                  </span>

                  <h3>Advanced Drone Technology</h3>

                  <p>
                    Capture detailed site information using drone
                    technology and create reliable datasets for
                    your project requirements.
                  </p>
                </div>
              </article>
            </Reveal>

            <Reveal delay={100}>
              <article className="oq-platform-card">
                <Image
                  src={IMAGES.digitalTwin}
                  alt="Point cloud digital twin visualisation"
                />

                <div className="oq-platform-body">
                  <span className="oq-platform-number">
                    02 / RECONSTRUCTION
                  </span>

                  <h3>Digital Twin Generation</h3>

                  <p>
                    Transform captured data into interactive 3D
                    representations that help you explore and
                    understand physical environments.
                  </p>
                </div>
              </article>
            </Reveal>

            <Reveal delay={200}>
              <article className="oq-platform-card">
                <Image
                  src={IMAGES.accessibility}
                  alt="Cloud-based accessibility"
                />

                <div className="oq-platform-body">
                  <span className="oq-platform-number">
                    03 / CLOUD PLATFORM
                  </span>

                  <h3>Cloud-Based Accessibility</h3>

                  <p>
                    Access project information through a centralised
                    platform designed to make digital data easier
                    to view, share and collaborate on.
                  </p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* WHY OQLO */}

      <section className="oq-section oq-why">
        <div className="oq-container">
          <Reveal className="oq-heading">
            <span className="oq-eyebrow">WHY OQLO.AI</span>

            <h2>
              Making digital transformation
              <span style={{ color: "#70b5ff" }}> practical.</span>
            </h2>

            <p>
              We focus on making complex real-world data easier to
              understand and more valuable through technology.
            </p>
          </Reveal>

          <div className="oq-why-grid">
            <Reveal>
              <article className="oq-why-card">
                <div className="oq-why-icon">◎</div>
                <h3>Precision</h3>
                <p>
                  Detailed digital representations help users gain
                  a clearer understanding of real-world assets and
                  project information.
                </p>
              </article>
            </Reveal>

            <Reveal delay={100}>
              <article className="oq-why-card">
                <div className="oq-why-icon">◷</div>
                <h3>Efficiency</h3>
                <p>
                  Digital workflows help simplify information access,
                  reduce manual effort and support more efficient
                  decision-making.
                </p>
              </article>
            </Reveal>

            <Reveal delay={200}>
              <article className="oq-why-card">
                <div className="oq-why-icon">⌘</div>
                <h3>Innovation</h3>
                <p>
                  We continuously explore modern technologies to
                  improve digital experiences and make advanced
                  visualisation more accessible.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* VISION AND MISSION */}

      <section className="oq-section">
        <div className="oq-container">
          <Reveal className="oq-heading">
            <span className="oq-eyebrow">OUR DIRECTION</span>

            <h2>
              Our vision and
              <span className="oq-blue"> mission.</span>
            </h2>

            <p>
              The ideas and values that guide our approach to building
              meaningful digital solutions.
            </p>
          </Reveal>

          <div className="oq-vm-grid">
            <Reveal>
              <article className="oq-vm-card">
                <div className="oq-vm-icon">◎</div>

                <h3>Our Vision</h3>

                <p>
                  Our vision is to innovate and lead the way to a
                  better future by delivering exceptional experiences.
                  We aim to make real-world information more accessible,
                  understandable and valuable through digital technology.
                </p>
              </article>
            </Reveal>

            <Reveal delay={120}>
              <article className="oq-vm-card">
                <div className="oq-vm-icon">➤</div>

                <h3>Our Mission</h3>

                <p>
                  Our mission is to empower communities and drive
                  progress with cutting-edge solutions and commitment.
                  We strive to deliver intelligent digital twin
                  technology that supports better decisions and
                  meaningful progress.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CLIENT TESTIMONIALS */}

      <section className="oq-section oq-testimonials">
        <div className="oq-container">
          <Reveal className="oq-heading">
            <span className="oq-eyebrow">CLIENT EXPERIENCES</span>

            <h2>
              Trusted by our
              <span className="oq-blue"> clients.</span>
            </h2>

            <p>
              We value the trust our clients place in OQLO. Their
              experiences reflect our commitment to technology,
              accuracy and professional service.
            </p>
          </Reveal>

          <div className="oq-testimonial-grid">
            {testimonials.map((client, index) => (
              <Reveal key={client.name} delay={index * 110}>
                <article className="oq-testimonial-card">
                  <div className="oq-quote-symbol">“</div>

                  <div className="oq-stars" aria-label="5 stars">
                    ★★★★★
                  </div>

                  <p className="oq-testimonial-quote">
                    {client.quote}
                  </p>

                  <div className="oq-client-info">
                    <div className="oq-client-photo">
                      {client.image ? (
                        <Image
                          src={client.image}
                          alt={client.name}
                        />
                      ) : (
                        <div className="oq-client-initials">
                          {client.initials}
                        </div>
                      )}
                    </div>

                    <div className="oq-client-details">
                      <strong>{client.name}</strong>
                      <span>{client.role}</span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}

      <section className="oq-cta">
        <div className="oq-container">
          <Reveal className="oq-cta-box">
            <div className="oq-cta-copy">
              <h2>
                Ready to transform your
                <span className="oq-blue"> project?</span>
              </h2>

              <p>
                Discover how OQLO.AI can help you capture, visualise
                and understand your real-world assets with digital
                twin technology.
              </p>
            </div>

            <Link to="/contact" className="oq-btn oq-btn-primary">
              Contact OQLO <span>→</span>
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export default About;
// import React, { useEffect, useRef, useState } from "react";
// import { Link } from "react-router-dom";
// /* ===================== IMAGES ===================== */
// const IMAGES = {
//   hero:
//     "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=2000&q=90",

//   about:
//     "https://www.oqlo.ai/assets/drone_pic-kc_OB1EA.png",

//   platform:
//     "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85",

//   digitalTwin:
//     "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1200&q=85",

//   viplav:
//     "https://www.oqlo.ai/assets/viplav-DY3bqWfx.png",

//   surya:
//     "https://www.oqlo.ai/assets/S_P_Associates-BYnW_LqB.jpg",
// };

// /* ===================== TESTIMONIALS ===================== */

// const testimonials = [
//   {
//     name: "Sri Rama",
//     role: "Managing Director, Lantek Engineering Consultants",
//     initials: "SR",
//     quote:
//       "The comparison feature proved to be an invaluable tool for our construction project. The ability to accurately track stockpile levels in real-time enabled us to optimise our material management, prevent delays, and maintain consistent project progress. We highly commend Oqlo for providing such a valuable and efficient solution.",
//   },
//   {
//     name: "Viplav Valluri",
//     role: "Founder, VASA HABITATS PRIVATE LIMITED",
//     image: IMAGES.viplav,
//     quote:
//       "I was truly impressed with the drone-based survey conducted by Oqlo. The accuracy was outstanding, around 99%, which surpassed our expectations and what we could have achieved with a traditional survey. It was also much more efficient and cost-effective. I highly recommend their services!",
//   },
//   {
//     name: "Surya Prakash G",
//     role: "Managing Director, S P ASSOCIATES",
//     image: IMAGES.surya,
//     quote:
//       "Oqlo’s drone services provided us with highly detailed site analysis and mapping, allowing us to make more informed decisions. The technology was seamless, and the team was very professional.",
//   },
// ];

// /* ===================== REVEAL ANIMATION ===================== */

// function Reveal({ children, delay = 0, className = "" }) {
//   const ref = useRef(null);
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     const element = ref.current;
//     if (!element) return;

//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setVisible(true);
//           observer.disconnect();
//         }
//       },
//       { threshold: 0.12 }
//     );

//     observer.observe(element);
//     return () => observer.disconnect();
//   }, []);

//   return (
//     <div
//       ref={ref}
//       className={`oq-reveal ${visible ? "show" : ""} ${className}`}
//       style={{ transitionDelay: `${delay}ms` }}
//     >
//       {children}
//     </div>
//   );
// }

// /* ===================== IMAGE COMPONENT ===================== */

// function Image({ src, alt = "", className = "" }) {
//   const [failed, setFailed] = useState(false);

//   return (
//     <img
//       src={failed ? IMAGES.hero : src}
//       alt={alt}
//       className={className}
//       loading="lazy"
//       decoding="async"
//       onError={() => setFailed(true)}
//     />
//   );
// }

// /* ===================== STYLES ===================== */

// const STYLES = `
// .oq-about,
// .oq-about * {
//   box-sizing: border-box;
// }

// .oq-about {
//   --blue: #1264d8;
//   --blue-light: #eaf3ff;
//   --blue-dark: #0846a8;
//   --navy: #071b38;
//   --text: #172b45;
//   --muted: #65758a;
//   --border: #e2eaf4;

//   width: 100%;
//   overflow: hidden;
//   background: #fff;
//   color: var(--text);
//   font-family: Inter, Arial, Helvetica, sans-serif;
// }

// .oq-about img {
//   display: block;
//   max-width: 100%;
// }

// .oq-container {
//   width: min(1200px, 90%);
//   margin: auto;
// }

// .oq-section {
//   padding: 105px 0;
// }

// .oq-reveal {
//   opacity: 0;
//   transform: translateY(32px);
//   transition: opacity .8s ease, transform .8s ease;
// }

// .oq-reveal.show {
//   opacity: 1;
//   transform: translateY(0);
// }

// /* COMMON HEADINGS */

// .oq-eyebrow {
//   display: inline-flex;
//   align-items: center;
//   gap: 10px;
//   padding: 10px 17px;
//   border: 1px solid #d6e7ff;
//   border-radius: 50px;
//   background: var(--blue-light);
//   color: var(--blue);
//   font-size: 11px;
//   font-weight: 800;
//   letter-spacing: 1.6px;
//   text-transform: uppercase;
// }

// .oq-eyebrow::before {
//   content: "";
//   width: 7px;
//   height: 7px;
//   border-radius: 50%;
//   background: var(--blue);
// }

// .oq-heading {
//   max-width: 780px;
//   margin: 0 auto 55px;
//   text-align: center;
// }

// .oq-heading h2 {
//   margin: 20px 0 16px;
//   color: var(--text);
//   font-size: clamp(32px, 4vw, 51px);
//   line-height: 1.13;
//   letter-spacing: -2px;
//   font-weight: 800;
// }

// .oq-heading p {
//   max-width: 680px;
//   margin: auto;
//   color: var(--muted);
//   font-size: 16px;
//   line-height: 1.85;
// }

// .oq-blue {
//   color: var(--blue);
// }

// /* BUTTONS */

// .oq-btn {
//   display: inline-flex;
//   align-items: center;
//   justify-content: center;
//   gap: 12px;
//   min-height: 54px;
//   padding: 0 28px;
//   border-radius: 7px;
//   text-decoration: none;
//   font-size: 14px;
//   font-weight: 750;
//   transition: .3s ease;
// }

// .oq-btn-primary {
//   color: #fff;
//   background: var(--blue);
//   border: 1px solid var(--blue);
//   box-shadow: 0 10px 25px rgba(18,100,216,.2);
// }

// .oq-btn-primary:hover {
//   color: #fff;
//   background: var(--blue-dark);
//   border-color: var(--blue-dark);
//   transform: translateY(-3px);
//   box-shadow: 0 15px 30px rgba(18,100,216,.25);
// }

// .oq-btn-outline {
//   color: #fff;
//   background: transparent;
//   border: 1px solid rgba(255,255,255,.55);
// }

// .oq-btn-outline:hover {
//   color: var(--blue);
//   background: #fff;
//   transform: translateY(-3px);
// }

// /* HERO */

// .oq-hero {
//   position: relative;
//   display: flex;
//   align-items: center;
//   min-height: 720px;
//   overflow: hidden;
//   isolation: isolate;
//   background: var(--navy);
// }

// .oq-hero-bg {
//   position: absolute;
//   inset: 0;
//   z-index: -2;
//   width: 100%;
//   height: 100%;
//   object-fit: cover;
//   opacity: .48;
//   animation: oqHeroZoom 22s ease-in-out infinite alternate;
// }

// @keyframes oqHeroZoom {
//   from { transform: scale(1); }
//   to { transform: scale(1.08); }
// }

// .oq-hero-overlay {
//   position: absolute;
//   inset: 0;
//   z-index: -1;
//   background: linear-gradient(
//     90deg,
//     rgba(4,19,43,.97) 0%,
//     rgba(5,34,75,.87) 55%,
//     rgba(5,42,90,.32) 100%
//   );
// }

// .oq-hero-content {
//   width: min(1200px, 90%);
//   margin: auto;
//   padding: 100px 0 85px;
//   color: #fff;
// }

// .oq-hero-tag {
//   display: inline-flex;
//   align-items: center;
//   gap: 11px;
//   padding: 11px 18px;
//   border: 1px solid rgba(255,255,255,.3);
//   border-radius: 50px;
//   background: rgba(255,255,255,.09);
//   backdrop-filter: blur(12px);
//   font-size: 11px;
//   font-weight: 800;
//   letter-spacing: 2px;
// }

// .oq-hero-dot {
//   width: 8px;
//   height: 8px;
//   border-radius: 50%;
//   background: #64adff;
//   box-shadow: 0 0 15px #64adff;
// }

// .oq-hero h1 {
//   max-width: 850px;
//   margin: 30px 0 22px;
//   font-size: clamp(44px, 6.5vw, 82px);
//   line-height: 1.04;
//   letter-spacing: -3.5px;
//   font-weight: 850;
// }

// .oq-hero h1 span {
//   color: #70b5ff;
// }

// .oq-hero-description {
//   max-width: 720px;
//   color: rgba(255,255,255,.82);
//   font-size: 17px;
//   line-height: 1.9;
// }

// .oq-hero-actions {
//   display: flex;
//   flex-wrap: wrap;
//   gap: 15px;
//   margin-top: 32px;
// }

// .oq-hero-stats {
//   display: grid;
//   grid-template-columns: repeat(3, minmax(0, 1fr));
//   max-width: 850px;
//   gap: 25px;
//   margin-top: 55px;
//   padding-top: 28px;
//   border-top: 1px solid rgba(255,255,255,.2);
// }

// .oq-hero-stat span {
//   display: block;
//   margin-bottom: 8px;
//   color: rgba(255,255,255,.6);
//   font-size: 11px;
//   font-weight: 700;
//   letter-spacing: 1.2px;
//   text-transform: uppercase;
// }

// .oq-hero-stat strong {
//   color: #fff;
//   font-size: 16px;
//   font-weight: 750;
// }

// /* INTRODUCTION */

// .oq-intro {
//   padding: 85px 0;
//   background: #f5f9ff;
//   border-bottom: 1px solid var(--border);
// }

// .oq-intro-content {
//   max-width: 950px;
//   margin: auto;
//   text-align: center;
// }

// .oq-intro-content h2 {
//   margin: 22px 0 18px;
//   font-size: clamp(30px, 4vw, 46px);
//   line-height: 1.2;
//   letter-spacing: -1.7px;
// }

// .oq-intro-content p {
//   margin: 0;
//   color: var(--muted);
//   font-size: 18px;
//   line-height: 1.9;
// }

// /* ABOUT OQLO */

// .oq-about-grid {
//   display: grid;
//   grid-template-columns: 1.05fr .95fr;
//   align-items: center;
//   gap: 70px;
// }

// .oq-about-image {
//   position: relative;
//   min-height: 500px;
//   overflow: hidden;
//   border-radius: 20px;
//   background: #eaf2fb;
//   box-shadow: 0 22px 60px rgba(15,55,105,.13);
// }

// .oq-about-image img {
//   width: 100%;
//   height: 500px;
//   object-fit: cover;
//   transition: transform .7s ease;
// }

// .oq-about-image:hover img {
//   transform: scale(1.06);
// }

// .oq-image-label {
//   position: absolute;
//   left: 22px;
//   bottom: 22px;
//   padding: 15px 20px;
//   border: 1px solid rgba(255,255,255,.2);
//   border-radius: 9px;
//   color: #fff;
//   background: rgba(5,30,66,.88);
//   backdrop-filter: blur(10px);
//   font-size: 12px;
//   font-weight: 800;
//   letter-spacing: .7px;
// }

// .oq-about-copy h2 {
//   margin: 20px 0;
//   font-size: clamp(32px, 4vw, 49px);
//   line-height: 1.13;
//   letter-spacing: -2px;
// }

// .oq-about-copy p {
//   margin: 0 0 18px;
//   color: var(--muted);
//   font-size: 15px;
//   line-height: 1.95;
// }

// .oq-about-points {
//   display: grid;
//   grid-template-columns: 1fr 1fr;
//   gap: 13px;
//   margin-top: 28px;
// }

// .oq-about-point {
//   display: flex;
//   align-items: center;
//   gap: 11px;
//   padding: 14px;
//   border: 1px solid var(--border);
//   border-radius: 9px;
//   background: #fff;
//   font-size: 13px;
//   font-weight: 750;
//   transition: .35s ease;
// }

// .oq-about-point:hover {
//   color: #fff;
//   background: var(--blue);
//   border-color: var(--blue);
//   transform: translateY(-4px);
//   box-shadow: 0 12px 28px rgba(18,100,216,.25);
// }

// .oq-check {
//   display: grid;
//   flex-shrink: 0;
//   place-items: center;
//   width: 25px;
//   height: 25px;
//   border-radius: 50%;
//   color: var(--blue);
//   background: var(--blue-light);
//   transition: .35s ease;
// }

// .oq-about-point:hover .oq-check {
//   color: var(--blue);
//   background: #fff;
// }

// /* PLATFORM HIGHLIGHTS */

// .oq-platform-section {
//   background: #f5f9ff;
// }

// .oq-platform-grid {
//   display: grid;
//   grid-template-columns: repeat(3, 1fr);
//   gap: 22px;
// }

// .oq-platform-card {
//   position: relative;
//   overflow: hidden;
//   border: 1px solid var(--border);
//   border-radius: 16px;
//   background: #fff;
//   transition: .4s ease;
// }

// .oq-platform-card::before {
//   content: "";
//   position: absolute;
//   inset: 0;
//   z-index: 1;
//   background: linear-gradient(135deg, #1264d8, #0846a8);
//   opacity: 0;
//   transition: opacity .4s ease;
//   pointer-events: none;
// }

// .oq-platform-card:hover::before {
//   opacity: .96;
// }

// .oq-platform-card img {
//   width: 100%;
//   height: 220px;
//   object-fit: cover;
//   transition: transform .6s ease;
// }

// .oq-platform-card:hover img {
//   transform: scale(1.08);
// }

// .oq-platform-body {
//   position: relative;
//   z-index: 2;
//   padding: 27px 25px 30px;
//   transition: color .4s ease;
// }

// .oq-platform-number {
//   color: var(--blue);
//   font-size: 12px;
//   font-weight: 850;
//   letter-spacing: 1.5px;
//   transition: color .4s ease;
// }

// .oq-platform-body h3 {
//   margin: 12px 0 10px;
//   font-size: 21px;
//   letter-spacing: -.5px;
//   transition: color .4s ease;
// }

// .oq-platform-body p {
//   margin: 0;
//   color: var(--muted);
//   font-size: 14px;
//   line-height: 1.85;
//   transition: color .4s ease;
// }

// .oq-platform-card:hover {
//   transform: translateY(-8px);
//   border-color: var(--blue);
//   box-shadow: 0 22px 48px rgba(18,100,216,.22);
// }

// .oq-platform-card:hover .oq-platform-number,
// .oq-platform-card:hover .oq-platform-body h3,
// .oq-platform-card:hover .oq-platform-body p {
//   color: #fff;
// }

// /* WHY OQLO */

// .oq-why {
//   position: relative;
//   overflow: hidden;
//   color: #fff;
//   background: var(--navy);
// }

// .oq-why::before {
//   content: "";
//   position: absolute;
//   top: -220px;
//   right: -130px;
//   width: 520px;
//   height: 520px;
//   border-radius: 50%;
//   background: rgba(28,112,225,.13);
//   filter: blur(2px);
// }

// .oq-why .oq-heading h2 {
//   color: #fff;
// }

// .oq-why .oq-heading p {
//   color: rgba(255,255,255,.65);
// }

// .oq-why .oq-eyebrow {
//   color: #91c4ff;
//   background: rgba(255,255,255,.08);
//   border-color: rgba(255,255,255,.18);
// }

// .oq-why .oq-eyebrow::before {
//   background: #91c4ff;
// }

// .oq-why-grid {
//   position: relative;
//   display: grid;
//   grid-template-columns: repeat(3, 1fr);
//   gap: 20px;
// }

// .oq-why-card {
//   position: relative;
//   overflow: hidden;
//   padding: 36px 28px;
//   border: 1px solid rgba(255,255,255,.14);
//   border-radius: 14px;
//   background: rgba(255,255,255,.055);
//   transition: .4s ease;
// }

// .oq-why-card::before {
//   content: "";
//   position: absolute;
//   inset: 0;
//   background: linear-gradient(135deg, #2588ef, #0750b8);
//   opacity: 0;
//   transition: opacity .4s ease;
// }

// .oq-why-card:hover::before {
//   opacity: 1;
// }

// .oq-why-card > * {
//   position: relative;
//   z-index: 1;
// }

// .oq-why-card:hover {
//   transform: translateY(-7px);
//   border-color: #438de7;
//   box-shadow: 0 20px 45px rgba(0,90,210,.3);
// }

// .oq-why-icon {
//   display: grid;
//   place-items: center;
//   width: 56px;
//   height: 56px;
//   margin-bottom: 22px;
//   border-radius: 15px;
//   color: #fff;
//   background: linear-gradient(135deg, #2588ef, #0750b8);
//   font-size: 25px;
//   transition: .4s ease;
// }

// .oq-why-card:hover .oq-why-icon {
//   color: var(--blue);
//   background: #fff;
// }

// .oq-why-card h3 {
//   margin: 0 0 12px;
//   font-size: 20px;
// }

// .oq-why-card p {
//   margin: 0;
//   color: rgba(255,255,255,.65);
//   font-size: 14px;
//   line-height: 1.85;
//   transition: color .4s ease;
// }

// .oq-why-card:hover p {
//   color: rgba(255,255,255,.9);
// }

// /* VISION AND MISSION */

// .oq-vm-grid {
//   display: grid;
//   grid-template-columns: 1fr 1fr;
//   gap: 24px;
// }

// .oq-vm-card {
//   position: relative;
//   min-height: 270px;
//   overflow: hidden;
//   padding: 42px;
//   border: 1px solid var(--border);
//   border-radius: 18px;
//   background: #fff;
//   box-shadow: 0 12px 35px rgba(20,60,110,.06);
//   transition: .4s ease;
// }

// .oq-vm-card::before {
//   content: "";
//   position: absolute;
//   inset: 0;
//   background: linear-gradient(135deg, #1264d8, #0846a8);
//   opacity: 0;
//   transition: opacity .4s ease;
// }

// .oq-vm-card:hover::before {
//   opacity: 1;
// }

// .oq-vm-card > * {
//   position: relative;
//   z-index: 1;
//   transition: color .4s ease;
// }

// .oq-vm-card:hover {
//   transform: translateY(-6px);
//   border-color: var(--blue);
//   box-shadow: 0 20px 50px rgba(18,100,216,.2);
// }

// .oq-vm-card::after {
//   content: "";
//   position: absolute;
//   top: -65px;
//   right: -65px;
//   width: 190px;
//   height: 190px;
//   border-radius: 50%;
//   background: var(--blue-light);
//   transition: .4s ease;
// }

// .oq-vm-card:hover::after {
//   background: rgba(255,255,255,.12);
//   transform: scale(1.4);
// }

// .oq-vm-icon {
//   position: relative;
//   z-index: 1;
//   display: grid;
//   place-items: center;
//   width: 58px;
//   height: 58px;
//   border-radius: 15px;
//   color: #fff;
//   background: linear-gradient(135deg, #2588ef, #0846a8);
//   font-size: 25px;
//   transition: .4s ease;
// }

// .oq-vm-card:hover .oq-vm-icon {
//   color: var(--blue);
//   background: #fff;
// }

// .oq-vm-card h3 {
//   position: relative;
//   z-index: 1;
//   margin: 25px 0 13px;
//   font-size: 27px;
// }

// .oq-vm-card p {
//   position: relative;
//   z-index: 1;
//   max-width: 480px;
//   margin: 0;
//   color: var(--muted);
//   font-size: 15px;
//   line-height: 1.9;
// }

// .oq-vm-card:hover h3,
// .oq-vm-card:hover p {
//   color: #fff;
// }

// /* CLIENT TESTIMONIALS
//    Original testimonial CSS preserved from your code. */

// .oq-testimonials {
//   background: #f5f9ff;
// }

// .oq-testimonial-grid {
//   display: grid;
//   grid-template-columns: repeat(3, minmax(0, 1fr));
//   align-items: stretch;
//   gap: 22px;
// }

// .oq-testimonial-card {
//   position: relative;
//   display: flex;
//   flex-direction: column;
//   min-width: 0;
//   padding: 30px 27px;
//   border: 1px solid #e1eaf5;
//   border-radius: 17px;
//   background: #fff;
//   box-shadow: 0 10px 35px rgba(20,60,110,.055);
//   transition: .35s ease;
// }

// .oq-testimonial-card:hover {
//   transform: translateY(-8px);
//   border-color: #a8cbfa;
//   box-shadow: 0 22px 48px rgba(18,100,216,.12);
// }

// .oq-quote-symbol {
//   color: #c5ddff;
//   font-family: Georgia, serif;
//   font-size: 65px;
//   font-weight: 800;
//   line-height: .8;
// }

// .oq-stars {
//   margin: 17px 0;
//   color: #f1ad32;
//   font-size: 16px;
//   letter-spacing: 3px;
// }

// .oq-testimonial-quote {
//   flex: 1;
//   margin: 0;
//   color: #50647c;
//   font-size: 14px;
//   line-height: 1.9;
// }

// .oq-client-info {
//   display: flex;
//   align-items: center;
//   gap: 14px;
//   margin-top: 27px;
//   padding-top: 22px;
//   border-top: 1px solid var(--border);
// }

// .oq-client-photo {
//   flex-shrink: 0;
//   width: 58px;
//   height: 58px;
//   overflow: hidden;
//   border: 2px solid #e4efff;
//   border-radius: 50%;
//   background: var(--blue-light);
// }

// .oq-client-photo img {
//   width: 100%;
//   height: 100%;
//   object-fit: cover;
// }

// .oq-client-initials {
//   display: grid;
//   place-items: center;
//   width: 100%;
//   height: 100%;
//   color: #fff;
//   background: linear-gradient(135deg, #2588ef, #0846a8);
//   font-size: 17px;
//   font-weight: 800;
// }

// .oq-client-details {
//   min-width: 0;
// }

// .oq-client-details strong {
//   display: block;
//   color: var(--text);
//   font-size: 14px;
//   font-weight: 800;
// }

// .oq-client-details span {
//   display: block;
//   margin-top: 5px;
//   color: var(--muted);
//   font-size: 11px;
//   line-height: 1.55;
// }

// /* CTA */

// .oq-cta {
//   padding: 90px 0;
//   background: radial-gradient(circle at 50% 0%, #e4f0ff, #fff 72%);
// }

// .oq-cta-box {
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   flex-wrap: wrap;
//   gap: 28px;
//   padding: 48px;
//   border: 1px solid #d7e7fc;
//   border-radius: 20px;
//   background: #fff;
//   box-shadow: 0 20px 55px rgba(20,60,110,.09);
// }

// .oq-cta-copy {
//   max-width: 680px;
// }

// .oq-cta-copy h2 {
//   margin: 0 0 12px;
//   font-size: clamp(27px, 3.5vw, 39px);
//   line-height: 1.2;
//   letter-spacing: -1.4px;
// }

// .oq-cta-copy p {
//   margin: 0;
//   color: var(--muted);
//   font-size: 15px;
//   line-height: 1.8;
// }

// /* RESPONSIVE */

// @media (max-width: 1000px) {
//   .oq-about-grid {
//     gap: 40px;
//   }

//   .oq-testimonial-grid {
//     grid-template-columns: 1fr 1fr;
//   }

//   .oq-testimonial-card:last-child {
//     grid-column: 1 / -1;
//   }

//   .oq-platform-grid {
//     grid-template-columns: 1fr 1fr;
//   }
// }

// @media (max-width: 760px) {
//   .oq-section {
//     padding: 75px 0;
//   }

//   .oq-hero {
//     min-height: 680px;
//   }

//   .oq-hero h1 {
//     letter-spacing: -2px;
//   }

//   .oq-hero-stats {
//     grid-template-columns: 1fr;
//     gap: 20px;
//   }

//   .oq-about-grid {
//     grid-template-columns: 1fr;
//   }

//   .oq-about-image,
//   .oq-about-image img {
//     min-height: 340px;
//     height: 340px;
//   }

//   .oq-platform-grid,
//   .oq-why-grid {
//     grid-template-columns: 1fr;
//   }

//   .oq-vm-grid {
//     grid-template-columns: 1fr;
//   }

//   .oq-cta-box {
//     padding: 32px 25px;
//   }
// }

// @media (max-width: 560px) {
//   .oq-container,
//   .oq-hero-content {
//     width: 91%;
//   }

//   .oq-hero {
//     min-height: 700px;
//   }

//   .oq-hero h1 {
//     font-size: 43px;
//   }

//   .oq-hero-description {
//     font-size: 15px;
//   }

//   .oq-hero-actions {
//     flex-direction: column;
//     align-items: stretch;
//   }

//   .oq-btn {
//     width: 100%;
//   }

//   .oq-about-points {
//     grid-template-columns: 1fr;
//   }

//   .oq-platform-grid,
//   .oq-testimonial-grid {
//     grid-template-columns: 1fr;
//   }

//   .oq-testimonial-card:last-child {
//     grid-column: auto;
//   }

//   .oq-vm-card {
//     padding: 32px 25px;
//   }

//   .oq-cta-box {
//     padding: 28px 22px;
//   }
// }

// @media (prefers-reduced-motion: reduce) {
//   .oq-reveal {
//     opacity: 1;
//     transform: none;
//     transition: none;
//   }

//   .oq-hero-bg {
//     animation: none;
//   }

//   .oq-about *,
//   .oq-about *::before,
//   .oq-about *::after {
//     scroll-behavior: auto !important;
//     transition-duration: .01ms !important;
//   }
// }
// `;

// /* ===================== ABOUT PAGE ===================== */

// function About() {
//   return (
//     <div className="oq-about">
//       <style>{STYLES}</style>

//       {/* HERO SECTION */}

//       <section className="oq-hero">
//         <Image
//           src={IMAGES.hero}
//           alt="OQLO drone aerial survey"
//           className="oq-hero-bg"
//         />

//         <div className="oq-hero-overlay" />

//         <div className="oq-hero-content">
//           <Reveal>
//             <span className="oq-hero-tag">
//               <span className="oq-hero-dot" />
//               ABOUT OQLO.AI
//             </span>

//             <h1>
//               Welcome to
//               <span> OQLO.AI</span>
//             </h1>

//             <p className="oq-hero-description">
//               OQLO.AI is a self-contained solution for fast, precise
//               digital twin generation, offering a powerful cloud-based
//               3D reconstruction platform with exceptional accuracy.
//               <br /><br />
//               We deliver advanced digital twin solutions for physical
//               assets, optimising workflows while reducing time and costs.
//               With cloud-powered analytics, we bring precision, efficiency
//               and seamless integration to every project.
//             </p>

//             <div className="oq-hero-actions">
//               <a
//                 href="https://www.oqlo.ai/contact"
//                 className="oq-btn oq-btn-primary"
//                 target="_blank"
//                 rel="noreferrer"
//               >
//                 Contact Us <span>→</span>
//               </a>

//               <Link to="/process" className="oq-btn oq-btn-outline">
//                 Explore OQLO <span>↗</span>
//               </Link>
//             </div>
//           </Reveal>

//           <Reveal delay={180}>
//             <div className="oq-hero-stats">
//               <div className="oq-hero-stat">
//                 <span>Our Focus</span>
//                 <strong>Digital Twin Generation</strong>
//               </div>

//               <div className="oq-hero-stat">
//                 <span>Our Platform</span>
//                 <strong>Cloud-Based 3D Platform</strong>
//               </div>

//               <div className="oq-hero-stat">
//                 <span>Our Approach</span>
//                 <strong>Speed & Precision</strong>
//               </div>
//             </div>
//           </Reveal>
//         </div>
//       </section>

//       {/* COMPANY INTRODUCTION */}

//       <section className="oq-intro">
//         <div className="oq-container">
//           <Reveal className="oq-intro-content">
//             <span className="oq-eyebrow">WHO WE ARE</span>

//             <h2>
//               Transforming the way you
//               <span className="oq-blue"> understand the real world.</span>
//             </h2>

//             <p>
//               We’re here to transform the way you tackle site surveys
//               with our game-changing drone technology and AI-powered
//               smart platform. No more slow, outdated methods — we deliver
//               speed, accuracy and real cost savings.
//             </p>
//           </Reveal>
//         </div>
//       </section>

//       {/* ABOUT OQLO */}

//       <section className="oq-section">
//         <div className="oq-container oq-about-grid">
//           <Reveal className="oq-about-image">
//             <Image
//               src={IMAGES.about}
//               alt="OQLO drone technology"
//             />

//             <div className="oq-image-label">
//               OQLO DRONE TECHNOLOGY
//             </div>
//           </Reveal>

//           <Reveal delay={120} className="oq-about-copy">
//             <span className="oq-eyebrow">ABOUT OQLO.AI</span>

//             <h2>
//               From real-world surveys to
//               <span className="oq-blue"> digital intelligence.</span>
//             </h2>

//             <p>
//               With OQLO, drones gather crystal-clear data, which our
//               platform processes to create dynamic digital twins —
//               interactive 3D representations that enhance planning
//               and decision-making.
//             </p>

//             <p>
//               We make your work simpler, faster and more efficient.
//               Whether in construction, interior design, agriculture
//               or mining, our technology helps you power through
//               projects of every scale.
//             </p>

//             <p>
//               From start to finish, we support your workflow with
//               advanced drone surveys and intelligent digital solutions.
//               Say goodbye to traditional survey limitations and move
//               towards smarter, data-driven decisions.
//             </p>

//             <div className="oq-about-points">
//               <div className="oq-about-point">
//                 <span className="oq-check">✓</span>
//                 Drone-Based Surveys
//               </div>

//               <div className="oq-about-point">
//                 <span className="oq-check">✓</span>
//                 AI-Powered Platform
//               </div>

//               <div className="oq-about-point">
//                 <span className="oq-check">✓</span>
//                 Interactive Digital Twins
//               </div>

//               <div className="oq-about-point">
//                 <span className="oq-check">✓</span>
//                 Cloud-Based Analytics
//               </div>
//             </div>
//           </Reveal>
//         </div>
//       </section>

//       {/* PLATFORM HIGHLIGHTS */}

//       <section className="oq-section oq-platform-section">
//         <div className="oq-container">
//           <Reveal className="oq-heading">
//             <span className="oq-eyebrow">THE OQLO PLATFORM</span>

//             <h2>
//               Powerful technology.
//               <span className="oq-blue"> Smarter workflows.</span>
//             </h2>

//             <p>
//               OQLO combines drone data capture, advanced 3D
//               reconstruction and cloud-powered visualisation
//               in one connected digital experience.
//             </p>
//           </Reveal>

//           <div className="oq-platform-grid">
//             <Reveal>
//               <article className="oq-platform-card">
//                 <Image
//                   src={IMAGES.platform}
//                   alt="Advanced digital technology"
//                 />

//                 <div className="oq-platform-body">
//                   <span className="oq-platform-number">
//                     01 / DATA CAPTURE
//                   </span>

//                   <h3>Advanced Drone Technology</h3>

//                   <p>
//                     Capture detailed site information using drone
//                     technology and create reliable datasets for
//                     your project requirements.
//                   </p>
//                 </div>
//               </article>
//             </Reveal>

//             <Reveal delay={100}>
//               <article className="oq-platform-card">
//                 <Image
//                   src={IMAGES.digitalTwin}
//                   alt="Digital twin visualisation"
//                 />

//                 <div className="oq-platform-body">
//                   <span className="oq-platform-number">
//                     02 / RECONSTRUCTION
//                   </span>

//                   <h3>Digital Twin Generation</h3>

//                   <p>
//                     Transform captured data into interactive 3D
//                     representations that help you explore and
//                     understand physical environments.
//                   </p>
//                 </div>
//               </article>
//             </Reveal>

//             <Reveal delay={200}>
//               <article className="oq-platform-card">
//                 <Image
//                   src={IMAGES.about}
//                   alt="Cloud-based drone platform"
//                 />

//                 <div className="oq-platform-body">
//                   <span className="oq-platform-number">
//                     03 / CLOUD PLATFORM
//                   </span>

//                   <h3>Cloud-Based Accessibility</h3>

//                   <p>
//                     Access project information through a centralised
//                     platform designed to make digital data easier
//                     to view, share and collaborate on.
//                   </p>
//                 </div>
//               </article>
//             </Reveal>
//           </div>
//         </div>
//       </section>

//       {/* WHY OQLO */}

//       <section className="oq-section oq-why">
//         <div className="oq-container">
//           <Reveal className="oq-heading">
//             <span className="oq-eyebrow">WHY OQLO.AI</span>

//             <h2>
//               Making digital transformation
//               <span style={{ color: "#70b5ff" }}> practical.</span>
//             </h2>

//             <p>
//               We focus on making complex real-world data easier to
//               understand and more valuable through technology.
//             </p>
//           </Reveal>

//           <div className="oq-why-grid">
//             <Reveal>
//               <article className="oq-why-card">
//                 <div className="oq-why-icon">◎</div>
//                 <h3>Precision</h3>
//                 <p>
//                   Detailed digital representations help users gain
//                   a clearer understanding of real-world assets and
//                   project information.
//                 </p>
//               </article>
//             </Reveal>

//             <Reveal delay={100}>
//               <article className="oq-why-card">
//                 <div className="oq-why-icon">◷</div>
//                 <h3>Efficiency</h3>
//                 <p>
//                   Digital workflows help simplify information access,
//                   reduce manual effort and support more efficient
//                   decision-making.
//                 </p>
//               </article>
//             </Reveal>

//             <Reveal delay={200}>
//               <article className="oq-why-card">
//                 <div className="oq-why-icon">⌘</div>
//                 <h3>Innovation</h3>
//                 <p>
//                   We continuously explore modern technologies to
//                   improve digital experiences and make advanced
//                   visualisation more accessible.
//                 </p>
//               </article>
//             </Reveal>
//           </div>
//         </div>
//       </section>

//       {/* VISION AND MISSION */}

//       <section className="oq-section">
//         <div className="oq-container">
//           <Reveal className="oq-heading">
//             <span className="oq-eyebrow">OUR DIRECTION</span>

//             <h2>
//               Our vision and
//               <span className="oq-blue"> mission.</span>
//             </h2>

//             <p>
//               The ideas and values that guide our approach to building
//               meaningful digital solutions.
//             </p>
//           </Reveal>

//           <div className="oq-vm-grid">
//             <Reveal>
//               <article className="oq-vm-card">
//                 <div className="oq-vm-icon">◎</div>

//                 <h3>Our Vision</h3>

//                 <p>
//                   Our vision is to innovate and lead the way to a
//                   better future by delivering exceptional experiences.
//                   We aim to make real-world information more accessible,
//                   understandable and valuable through digital technology.
//                 </p>
//               </article>
//             </Reveal>

//             <Reveal delay={120}>
//               <article className="oq-vm-card">
//                 <div className="oq-vm-icon">➤</div>

//                 <h3>Our Mission</h3>

//                 <p>
//                   Our mission is to empower communities and drive
//                   progress with cutting-edge solutions and commitment.
//                   We strive to deliver intelligent digital twin
//                   technology that supports better decisions and
//                   meaningful progress.
//                 </p>
//               </article>
//             </Reveal>
//           </div>
//         </div>
//       </section>

//       {/* CLIENT TESTIMONIALS */}

//       <section className="oq-section oq-testimonials">
//         <div className="oq-container">
//           <Reveal className="oq-heading">
//             <span className="oq-eyebrow">CLIENT EXPERIENCES</span>

//             <h2>
//               Trusted by our
//               <span className="oq-blue"> clients.</span>
//             </h2>

//             <p>
//               We value the trust our clients place in OQLO. Their
//               experiences reflect our commitment to technology,
//               accuracy and professional service.
//             </p>
//           </Reveal>

//           <div className="oq-testimonial-grid">
//             {testimonials.map((client, index) => (
//               <Reveal key={client.name} delay={index * 110}>
//                 <article className="oq-testimonial-card">
//                   <div className="oq-quote-symbol">“</div>

//                   <div className="oq-stars" aria-label="5 stars">
//                     ★★★★★
//                   </div>

//                   <p className="oq-testimonial-quote">
//                     {client.quote}
//                   </p>

//                   <div className="oq-client-info">
//                     <div className="oq-client-photo">
//                       {client.image ? (
//                         <Image
//                           src={client.image}
//                           alt={client.name}
//                         />
//                       ) : (
//                         <div className="oq-client-initials">
//                           {client.initials}
//                         </div>
//                       )}
//                     </div>

//                     <div className="oq-client-details">
//                       <strong>{client.name}</strong>
//                       <span>{client.role}</span>
//                     </div>
//                   </div>
//                 </article>
//               </Reveal>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CONTACT CTA */}

//       <section className="oq-cta">
//         <div className="oq-container">
//           <Reveal className="oq-cta-box">
//             <div className="oq-cta-copy">
//               <h2>
//                 Ready to transform your
//                 <span className="oq-blue"> project?</span>
//               </h2>

//               <p>
//                 Discover how OQLO.AI can help you capture, visualise
//                 and understand your real-world assets with digital
//                 twin technology.
//               </p>
//             </div>

//             <a
//               href="/contact"
//               target=""
//               rel="noreferrer"
//               className="oq-btn oq-btn-primary"
//             >
//               Contact OQLO <span>→</span>
//             </a>
//           </Reveal>
//         </div>
//       </section>
//     </div>
//   );
// }

// export default About;



// import React from "react";
// import Capture11 from "../../assets/images/Capture11.png";
// import Capture12 from "../../assets/images/Capture12.png";
// import Capture13 from "../../assets/images/Capture13.png";

// const About = () => {
//   return (
//     <section className="about-section">
//       <div className="about-image-layout">

//         {/* First Layer - Top Center */}
//         <div className="about-image image-layer-one">
//           <img src={Capture11} alt="About OQLO - Main Image" />
//         </div>

//         {/* Second Layer - Bottom Left */}
//         <div className="about-image image-layer-two">
//           <img src={Capture12} alt="About OQLO - Second Image" />
//         </div>

//         {/* Third Layer - Bottom Right */}
//         <div className="about-image image-layer-three">
//           <img src={Capture13} alt="About OQLO - Third Image" />
//         </div>

//       </div>
//     </section>
//   );
// };

// export default About;

// /* Add these styles to your About.css */

// const styles = `
// .about-section {
//   width: 100%;
//   min-height: 650px;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   padding: 60px 20px;
//   background: #ffffff;
// }

// .about-image-layout {
//   position: relative;
//   width: 650px;
//   height: 520px;
//   max-width: 100%;
//   margin: 0 auto;
// }

// .about-image {
//   position: absolute;
//   overflow: hidden;
//   border-radius: 14px;
//   background: #f2f6fa;
//   box-shadow: 0 12px 35px rgba(20, 65, 110, 0.16);
// }

// .about-image img {
//   display: block;
//   width: 100%;
//   height: 100%;
//   object-fit: cover;
// }

// /* Top Layer */
// .image-layer-one {
//   width: 65%;
//   height: 58%;
//   top: 0;
//   left: 17.5%;
//   z-index: 3;
// }

// /* Bottom Left Layer */
// .image-layer-two {
//   width: 52%;
//   height: 48%;
//   left: 0;
//   bottom: 0;
//   z-index: 2;
// }

// /* Bottom Right Layer */
// .image-layer-three {
//   width: 52%;
//   height: 48%;
//   right: 0;
//   bottom: 0;
//   z-index: 1;
// }

// @media (max-width: 600px) {
//   .about-section {
//     min-height: 480px;
//     padding: 35px 15px;
//   }

//   .about-image-layout {
//     width: 100%;
//     height: 380px;
//   }

//   .image-layer-one {
//     width: 75%;
//     height: 48%;
//     left: 12.5%;
//   }

//   .image-layer-two {
//     width: 58%;
//     height: 42%;
//   }

//   .image-layer-three {
//     width: 58%;
//     height: 42%;
//   }
// }
// `;