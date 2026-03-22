import { useEffect, useRef, useState } from "react";

import doctorConfig from "../../config/doctorConfig";


/* ─── useInView hook ─── */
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

const allLogos = doctorConfig.logos.map(l => l.img);
const logoNames = doctorConfig.logos.map(l => l.name);

const buttons = doctorConfig.buttons;
const treatments = doctorConfig.treatments;
const videoUrl = doctorConfig.videoUrl;


/* Each treatment card has its own observer → rises up one by one */
function TreatmentCard({ item, index }) {
  const [ref, inView] = useInView(0.2);
  return (
    <div
      ref={ref}
      className="flex flex-col items-center text-center"
      style={{
        transition: "opacity 800ms ease-out, transform 800ms ease-out",
        transitionDelay: inView ? `${(index % 4) * 130}ms` : "0ms",
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(60px)",
      }}
    >
      <img src={item.img} alt={item.title} className="w-full h-36 object-cover rounded-lg mb-5" />
      <h3 className="text-base md:text-lg font-semibold text-[#1f2d5a] leading-snug">
        {item.title}
      </h3>
    </div>
  );
}

export default function Treatments() {
  const [logoRef, logoInView] = useInView(0.3);
  const [videoRef, videoInView] = useInView(0.2);
  const [btnsRef, btnsInView] = useInView(0.2);
  /* FIX: threshold lowered to 0.1 so observer fires early enough */
  const [headRef, headInView] = useInView(0.1);

  /* Auto-cycling logo highlight */
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActive(p => (p + 1) % allLogos.length), 1800);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="w-full py-16 md:py-24 overflow-x-hidden">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">

        {/* ══ LOGOS — pop out from inside (scale 0 → 1) ══ */}
        <div
          ref={logoRef}
          className="flex flex-wrap justify-center md:justify-between items-center gap-6 mb-16 md:mb-20"
        >
          {allLogos.map((logo, i) => (
            <div
              key={i}
              style={{
                transition: "opacity 700ms ease-out, transform 700ms ease-out",
                transitionDelay: logoInView ? `${i * 120}ms` : "0ms",
                opacity: logoInView ? 1 : 0,
                transform: logoInView ? "scale(1)" : "scale(0)",
              }}
            >
              <img
                src={logo}
                alt={logoNames[i]}
                style={{
                  height: "52px",
                  width: "auto",
                  objectFit: "contain",
                  transition: "transform 600ms ease, opacity 600ms ease",
                  transform: active === i ? "scale(1.15)" : "scale(1)",
                  opacity: active === i ? 1 : 0.55,
                }}
              />
            </div>

          ))}
        </div>

        {/* ══ VIDEO + BUTTONS ══ */}
        <div className="flex flex-col lg:flex-row items-stretch gap-10 lg:gap-16">

          {/* Video — zooms out from small, never disappears */}
          <div
            ref={videoRef}
            className="w-full lg:w-1/2"
            style={{
              transition: "transform 1000ms cubic-bezier(0.22, 1, 0.36, 1)",
              transform: videoInView ? "scale(1)" : "scale(0.6)",
            }}
          >
            <div className="rounded-xl overflow-hidden shadow-xl">
              <iframe
                title="vimeo-player"
                src={videoUrl}
                className="w-full aspect-video"
                frameBorder="0"
                allowFullScreen
              />
            </div>
          </div>

          {/* Buttons — slide in from right edge, staggered */}
          <div
            ref={btnsRef}
            className="w-full lg:w-1/2 flex flex-col justify-center gap-4 md:gap-6"
          >
            {buttons.map((btn, i) => (
              <button
                key={i}
                className={`${btn.color} text-white py-3 md:py-4 px-4 rounded-lg font-semibold text-sm md:text-base`}
                style={{
                  transition: "opacity 700ms ease-out, transform 700ms ease-out",
                  transitionDelay: btnsInView ? `${i * 160}ms` : "0ms",
                  opacity: btnsInView ? 1 : 0,
                  transform: btnsInView ? "translateX(0)" : "translateX(100vw)",
                }}
              >
                {btn.text}
              </button>
            ))}
          </div>

        </div>

        {/* ══ TREATMENTS GRID ══ */}
        <div className="pt-20 md:pt-28">

          {/*
            FIX: wrapped in overflow-hidden div so the slide-from-right
            animation is clipped cleanly (same as buttons) without the
            section's overflow-x-hidden blocking the IntersectionObserver.
          */}

          <h1
            ref={headRef}
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1f2d5a] text-center mb-14 md:mb-20 tracking-wide"
            style={{
              transition: "opacity 800ms ease-out, transform 800ms ease-out",
              opacity: headInView ? 1 : 0,
              transform: headInView ? "translateX(0)" : "translateX(120px)",
            }}
          >
            Treatments We Provide
          </h1>


          {/* Cards — each rises from bottom one by one as you scroll */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 md:gap-x-12 gap-y-10 md:gap-y-16">
            {treatments.map((item, i) => (
              <TreatmentCard key={i} item={item} index={i} />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}