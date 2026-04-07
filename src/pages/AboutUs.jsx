import { useRef, useState, useEffect } from "react";

import doctor  from "../assets/Dr.png";

import logo1 from "../assets/5_Logo/aor_logo1.png";
import logo2 from "../assets/5_Logo/isakos-logo2.png";
import logo3 from "../assets/5_Logo/sliderlogo3.png";
import logo4 from "../assets/5_Logo/slidernew4.png";
import logo5 from "../assets/5_Logo/slidernew5.png";

import doctorConfig from "../config/doctorConfig";

import { FaSmile, FaUserMd, FaHandsHelping, FaBriefcaseMedical } from "react-icons/fa";

/* ── hook ── */
function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

const allLogos  = [logo1, logo2, logo3, logo4, logo5];
const logoNames = ["AOR", "ISAKOS", "Slider Logo", "Slider New 4", "Slider New 5"];

const cards = [
  { icon: FaSmile,            title: "1000+ Happy Patients",   desc: "Fortified Thousands of People with Happy Joints."                     },
  { icon: FaUserMd,           title: "Knee Specialized",       desc: "Specialized in Pain Management Techniques."                           },
  { icon: FaHandsHelping,     title: "Safety & Care",          desc: "Accorded Innovation, Technology, Excellence, Quality, Safety & Care." },
  { icon: FaBriefcaseMedical, title: doctorConfig.experience, desc: "First Choice for Orthopedics & Joint Replacements."                   },
];

function FeatureCard({ card, index }) {
  const [ref, inView] = useInView(0.15);
  const Icon = card.icon;
  return (
    <div className="p-6 border rounded-2xl shadow-lg"
      ref={ref}
      style={{
        transition: "opacity 750ms ease-out, transform 750ms ease-out",
        transitionDelay: inView ? `${index * 140}ms` : "0ms",
        opacity:   inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(-55px)",
      }}
    >
      <Icon className="text-orange-500 text-3xl sm:text-4xl mb-3 sm:mb-4" />
      <h3 className="text-[#1a2a4a] font-bold text-base sm:text-lg mb-2">{card.title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed">{card.desc}</p>
    </div>
  );
}

function AboutUs() {
  const [imgRef,   imgInView]   = useInView(0.2);
  const [titleRef, titleInView] = useInView(0.2);
  const [paraRef,  paraInView]  = useInView(0.2);
  const [leftRef,  leftInView]  = useInView(0.2);
  const [logoRef,  logoInView]  = useInView(0.25);

  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActive(p => (p + 1) % allLogos.length), 1800);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      {/* ── HERO ── */}
      <div
        className="relative h-[200px] sm:h-[270px] md:h-[330px] w-full bg-cover bg-center"
        style={{ backgroundImage: `url(${doctorConfig.images.AboutBg})` }}
      >
        <div className="absolute inset-0 bg-gray-950/40" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 md:px-16 pt-14 sm:pt-20 md:pt-24">
          <div className="flex items-center text-orange-700 text-sm sm:text-base">
            <span>Home</span>
            <span className="mx-2 text-2xl sm:text-3xl text-[#3f4d63] leading-none">›</span>
            <span>About Us</span>
          </div>
          <h1 className="mt-3 sm:mt-5 text-2xl sm:text-3xl md:text-4xl font-bold text-white">
            About Us
          </h1>
        </div>
      </div>

      {/* ── DOCTOR BIO ── */}
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-14 items-start">

          <div
            ref={imgRef}
            className="w-full sm:w-[70%] md:w-[52%] lg:w-[40%] mx-auto lg:mx-0"
            style={{
              transition: "opacity 900ms ease-out, transform 900ms ease-out",
              opacity:   imgInView ? 1 : 0,
              transform: imgInView ? "translateX(0)" : "translateX(-60px)",
            }}
          >
            <img
              src={doctorConfig.images.AboutDoctor}
              alt="{doctorConfig.name}"
              className="w-full h-[280px] sm:h-[380px] md:h-[460px] lg:h-[560px]
                         object-cover object-top rounded-2xl shadow-xl scale-x-[-1]"
            />
          </div>

          <div className="w-full lg:w-[60%]">
            <h2
              ref={titleRef}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 leading-tight text-[#1a2a4a]"
              style={{
                transition: "opacity 900ms ease-out, transform 900ms ease-out",
                opacity:   titleInView ? 1 : 0,
                transform: titleInView ? "translateX(0)" : "translateX(60px)",
              }}
            >
              {doctorConfig.name} <br /> {doctorConfig.specialization}
            </h2>

            <p className="text-[14px] sm:text-[16px] font-bold text-[#1a2a4a] mb-4">
              {doctorConfig.qualification}
            </p>

            <p
              ref={paraRef}
              className="text-gray-700 mb-5 leading-relaxed text-sm md:text-base text-justify"
              style={{
                transition: "opacity 900ms ease-out 150ms, transform 900ms ease-out 150ms",
                opacity:   paraInView ? 1 : 0,
                transform: paraInView ? "translateX(0)" : "translateX(60px)",
              }}
            >
              {doctorConfig.aboutDoctor}
            </p>

            <a
              href="/contact"
              className="text-orange-500 font-semibold text-sm sm:text-base
                         hover:text-orange-600 hover:underline transition-colors duration-200"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════
          LOGO STRIP — 100% viewport width, outside max-w box
      ══════════════════════════════════════════════════════ */}
      <div className="w-full bg-gray-100 py-6 sm:py-8">
        {/*
          Inner div uses px-4…px-16 so logos have breathing room
          but the gray background bleeds full width.
        */}
        <div
          ref={logoRef}
          className="max-w-[1300px] mx-auto
                     px-4 sm:px-8 md:px-16
                     flex flex-wrap justify-center md:justify-between items-center
                     gap-6 sm:gap-8"
        >
          {allLogos.map((logo, i) => (
            <div
              key={i}
              style={{
                transition: "opacity 700ms ease-out, transform 700ms ease-out",
                transitionDelay: logoInView ? `${i * 120}ms` : "0ms",
                opacity:   logoInView ? 1 : 0,
                transform: logoInView ? "scale(1)" : "scale(0)",
              }}
            >
              <img
                src={logo}
                alt={logoNames[i]}
                style={{
                  height: "clamp(34px, 4.5vw, 52px)",
                  width: "auto",
                  objectFit: "contain",
                  transition: "transform 600ms ease, opacity 600ms ease",
                  transform: active === i ? "scale(1.15)" : "scale(1)",
                  opacity:   active === i ? 1 : 0.55,
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* ── WHY CHOOSE US ── */}
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-14">

          {/* Text — smooth slide from right */}
          <div
            ref={leftRef}
            className="w-full lg:w-[42%]"
            style={{
              transition: "opacity 900ms ease-out, transform 900ms ease-out",
              opacity:   leftInView ? 1 : 0,
              transform: leftInView ? "translateX(0)" : "translateX(110px)",
            }}
          >
            <p className="text-orange-500 font-semibold text-base sm:text-lg mb-2">
              Why Choose Us?
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold
                           text-[#1a2a4a] leading-tight mb-5">
              Trust us and we will do the Best
            </h2>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-7">
              Dr. Bade keeping in mind the growing need for curative knee treatment
              and lack of orthopaedic awareness in the current day and age. Through
              KNEEO it is made possible to provide various knee treatment options
              under one roof.
            </p>
            <a
              href="/about"
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold
                         uppercase tracking-widest px-6 py-3 sm:px-8 sm:py-4
                         rounded-full inline-block transition-colors duration-200
                         text-xs sm:text-sm"
            >
              Know More
            </a>
          </div>

          {/* 2×2 feature cards — drop from top, staggered */}
          <div className="w-full lg:w-[58%]
                          grid grid-cols-1 sm:grid-cols-2
                          gap-x-8 sm:gap-x-12 gap-y-8 sm:gap-y-10">
            {cards.map((card, i) => (
              <FeatureCard key={i} card={card} index={i} />
            ))}
          </div>

        </div>
      </div>
    </>
  );
}

export default AboutUs;