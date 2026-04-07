import { useEffect, useRef, useState } from "react";

import { FaSmile, FaUserMd, FaHandsHelping, FaBriefcaseMedical } from "react-icons/fa";

import doctorConfig from "../../config/doctorConfig";

/* ── Hook: fires only when THIS element enters viewport ── */
function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect(); // animate once only
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, inView];
}

const cards = [
  { icon: <FaSmile />,            title: "10000+ Happy Patients",  desc: "Fortified Thousands of People with Happy Joints."     },
  { icon: <FaUserMd />,           title: "Knee Specialized",        desc: "Specialized in Pain Management Techniques"           },
  { icon: <FaHandsHelping />,     title: "Safety & Care",           desc: "Innovation, Technology, Excellence & Care"           },
  { icon: <FaBriefcaseMedical />, title: "12 Years Of Experience",  desc: "First Choice for Orthopedics & Joint Replacements"   },
];

/* ── Each card gets its own observer so it triggers as it scrolls in ── */
function AnimatedCard({ card, index }) {
  const [ref, inView] = useInView(0.3);

  return (
    <div
      ref={ref}
      className={`
        bg-white p-5 md:p-6 rounded-xl shadow-md
        transition-all ease-out duration-700
        ${inView ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-8"}
      `}
      style={{ transitionDelay: inView ? `${index * 100}ms` : "0ms" }}
    >
      <div className="text-orange-500 text-3xl mb-3">{card.icon}</div>
      <h3 className="font-bold text-base md:text-lg mb-1">{card.title}</h3>
      <p className="text-gray-500 text-sm">{card.desc}</p>
    </div>
  );
}

function About() {
  const [imgRef,   imgInView]   = useInView(0.15);
  const [titleRef, titleInView] = useInView(0.5);
  const [paraRef,  paraInView]  = useInView(0.4);
  const [btnRef,   btnInView]   = useInView(0.8);

  return (
    <div className="bg-[#eef2f7] py-16 md:py-24 px-4 md:px-6 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">

          {/* ── LEFT: Doctor Image — slides from left ── */}
          <div
            ref={imgRef}
            className={`
              w-full lg:w-[40%]
              transition-all duration-[900ms] ease-out
              ${imgInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-16"}
            `}
          >
            <img
              src={doctorConfig.HomeAbout.doctor}
              alt="Dr. Rahul Bade"
              className="
                w-full
                h-[340px] sm:h-[420px] md:h-[500px] lg:h-[600px]
                object-cover object-top
                rounded-2xl shadow-xl
              "
              /*
                object-top → always anchors to the TOP of the image
                so the doctor's face/head is ALWAYS fully visible.
                Only the bottom (chest/waist area) may trim on short screens.
              */
            />
          </div>

          {/* ── RIGHT: Content ── */}
          <div className="w-full lg:w-[60%]">

            {/* Title — slides from right, triggers when it enters view */}
            <h2
              ref={titleRef}
              className={`
                text-2xl sm:text-3xl md:text-4xl font-bold mb-5 leading-snug
                transition-all duration-[800ms] ease-out
                ${titleInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-16"}
              `}
            >
              {doctorConfig.HomeAbout.title}
            </h2>

            {/* Paragraph — slides from right, own observer */}
            <p
              ref={paraRef}
              className={`
                text-gray-600 mb-8 md:mb-10 leading-relaxed text-sm md:text-base
                transition-all duration-[900ms] ease-out
                ${paraInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-16"}
              `}
            >
              {doctorConfig.HomeAbout.description}
            </p>

            {/* Cards — each card has its OWN observer → one by one as you scroll */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              {cards.map((card, i) => (
                <AnimatedCard key={i} card={card} index={i} />
              ))}
            </div>

            {/* Button — fades up when it enters view */}
            <div
              ref={btnRef}
              className={`
                mt-8 md:mt-10
                transition-all duration-700 ease-out
                ${btnInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
              `}
            >
              <button className="
                bg-orange-600 hover:bg-orange-700 active:scale-95
                text-white px-8 py-3 rounded-full font-semibold
                transition-all duration-200
              ">
                KNOW MORE
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default About;