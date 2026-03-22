import { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import doctorConfig from "../../config/doctorConfig";

const Banner = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const [showDoctorName, setShowDoctorName] = useState(false);
  const [typedSubtitle, setTypedSubtitle] = useState("");
  const [showButtons1, setShowButtons1] = useState(false);

  const [typedText, setTypedText] = useState("");
  const [showButton2, setShowButton2] = useState(false);

  const [typedHeading3Line1, setTypedHeading3Line1] = useState("");
  const [typedHeading3Line2, setTypedHeading3Line2] = useState("");
  const [showDoctorImg, setShowDoctorImg] = useState(false);
  const [showButton3, setShowButton3] = useState(false);

  const interval1Ref = useRef(null);
  const interval2Ref = useRef(null);
  const interval3Ref = useRef(null);
  const interval4Ref = useRef(null);
  const t1 = useRef(null);
  const t2 = useRef(null);
  const t3 = useRef(null);

  const slides = doctorConfig.banner.slides;

  const clearAll = () => {
    clearInterval(interval1Ref.current);
    clearInterval(interval2Ref.current);
    clearInterval(interval3Ref.current);
    clearInterval(interval4Ref.current);
    clearTimeout(t1.current);
    clearTimeout(t2.current);
    clearTimeout(t3.current);
  };

  const resetAll = () => {
    setShowDoctorName(false);
    setTypedSubtitle("");
    setShowButtons1(false);
    setTypedText("");
    setShowButton2(false);
    setTypedHeading3Line1("");
    setTypedHeading3Line2("");
    setShowDoctorImg(false);
    setShowButton3(false);
  };

  useEffect(() => {
    clearAll();
    resetAll();

    const subtitleText = slides[0]?.subtitle || "";
    const slide2Line1 = slides[1]?.title || "";
    const slide2Line2 = "\n" + (slides[1]?.subtitle || "");
    const headingLine1 = slides[2]?.title || "";
    const headingLine2 = slides[2]?.subtitle || "";

    if (activeIndex === 0) {
      t1.current = setTimeout(() => setShowDoctorName(true), 300);
      t2.current = setTimeout(() => {
        let i = 0;
        interval1Ref.current = setInterval(() => {
          if (i < subtitleText.length) {
            const char = subtitleText[i];
            if (char !== undefined) setTypedSubtitle((prev) => prev + char);
            i++;
          } else {
            clearInterval(interval1Ref.current);
            t3.current = setTimeout(() => setShowButtons1(true), 200);
          }
        }, 65);
      }, 900);
    }

    if (activeIndex === 1) {
      let i = 0;
      interval2Ref.current = setInterval(() => {
        if (i < slide2Line1.length) {
          const char = slide2Line1[i];
          if (char !== undefined) setTypedText((prev) => prev + char);
          i++;
        } else {
          clearInterval(interval2Ref.current);
          setShowButton2(true);
          let j = 0;
          interval3Ref.current = setInterval(() => {
            if (j < slide2Line2.length) {
              const char = slide2Line2[j];
              if (char !== undefined) setTypedText((prev) => prev + char);
              j++;
            } else {
              clearInterval(interval3Ref.current);
            }
          }, 65);
        }
      }, 65);
    }

    if (activeIndex === 2) {
      t1.current = setTimeout(() => setShowButton3(true), 200);
      let i = 0;
      interval4Ref.current = setInterval(() => {
        if (i < headingLine1.length) {
          const char = headingLine1[i];
          if (char !== undefined) setTypedHeading3Line1((prev) => prev + char);
          i++;
        } else {
          clearInterval(interval4Ref.current);
          t2.current = setTimeout(() => setShowDoctorImg(true), 100);
          let j = 0;
          interval1Ref.current = setInterval(() => {
            if (j < headingLine2.length) {
              const char = headingLine2[j];
              if (char !== undefined) setTypedHeading3Line2((prev) => prev + char);
              j++;
            } else {
              clearInterval(interval1Ref.current);
            }
          }, 65);
        }
      }, 65);
    }

    return () => clearAll();
  }, [activeIndex]);

  return (
    <div className="w-full relative overflow-hidden">

      {/* Prev Button */}
      <div className="custom-prev absolute left-2 sm:left-3 md:left-6 top-1/2 -translate-y-1/2 z-20 cursor-pointer">
        <div className="w-7 h-7 sm:w-9 sm:h-9 md:w-12 md:h-12 bg-black/40 hover:bg-black/60 rounded-full flex items-center justify-center text-white text-sm sm:text-lg md:text-2xl transition">
          ❮
        </div>
      </div>

      <Swiper
        modules={[Navigation, Autoplay]}
        navigation={{ nextEl: ".custom-next", prevEl: ".custom-prev" }}
        autoplay={{ delay: 10000 }}
        loop
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className="!w-full"
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={i} className="!w-full">
            <div className="relative w-full">

              {/* ── BANNER IMAGE ── */}
              <img
                src={slide.img}
                alt={`Banner ${i + 1}`}
                className="block w-full h-[280px] sm:h-[360px] md:h-[450px] lg:h-[520px] xl:h-[calc(100vh-175px)]"
                style={{
                  objectFit: "cover",
                  objectPosition: "right center",
                }}
              />

              {/* ── OVERLAYS FOR SLIDE 1 ── */}
              {slide.type === "slide1" && (
                <>
                  {/* Base dark overlay */}
                  <div
                    className="absolute inset-0"
                    style={{ backgroundColor: "rgba(0,0,0,0.30)" }}
                  />
                  {/* Left dark gradient — hides skeleton */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to right, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.88) 20%, rgba(0,0,0,0.45) 42%, transparent 62%)",
                    }}
                  />
                  {/* RIGHT SIDE — warm golden lighting glow */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(ellipse at 78% 45%, rgba(255,190,90,0.22) 0%, rgba(255,150,50,0.12) 35%, transparent 62%)",
                    }}
                  />
                  {/* Top & bottom vignette */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to bottom, rgba(0,0,0,0.20) 0%, transparent 25%, transparent 72%, rgba(0,0,0,0.30) 100%)",
                    }}
                  />
                </>
              )}

              {/* ── OVERLAYS FOR SLIDE 3 ── */}
              {slide.type === "slide3" && (
                <>
                  {/* Base dark overlay */}
                  <div
                    className="absolute inset-0"
                    style={{ backgroundColor: "rgba(0,0,0,0.40)" }}
                  />
                  {/* Left dark gradient — hides knee/robot */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to right, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.85) 25%, rgba(0,0,0,0.3) 50%, transparent 70%)",
                    }}
                  />
                </>
              )}

              {/* ── SLIDE 1 ANIMATION ── */}
              {slide.type === "slide1" && activeIndex === i && (
                <div
                  className="absolute top-1/2 -translate-y-1/2
                    left-[4%] xl:left-[8%]
                    pr-4 xl:pr-8
                    w-[90%] sm:w-[75%] md:w-[60%] lg:w-[55%]
                    z-10"
                >
                  {/* Title */}
                  <div style={{ opacity: showDoctorName ? 1 : 0, transition: "opacity 0.6s ease" }}>
                    <h1 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[56px]
                      font-bold text-white leading-tight">
                      {slide.title}
                    </h1>
                  </div>

                  {/* Subtitle */}
                  <h2 className="mt-1 sm:mt-2
                    text-xs sm:text-base md:text-lg lg:text-xl xl:text-[22px]
                    font-medium text-gray-200 min-h-[2em]">
                    {typedSubtitle}
                  </h2>

                  {/* Bullets */}
                  {showButtons1 && slide.bullets && (
                    <ul className="mt-2 sm:mt-4 flex flex-col gap-1 sm:gap-2">
                      {slide.bullets.map((point, idx) => (
                        <li key={idx} className="flex items-center gap-2
                          text-white text-xs sm:text-sm xl:text-[16px] font-medium">
                          <span className="text-white text-sm sm:text-lg">✓</span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Buttons */}
                  <div
                    className="flex flex-wrap gap-2 sm:gap-3 mt-3 sm:mt-6"
                    style={{ opacity: showButtons1 ? 1 : 0, transition: "opacity 0.5s ease" }}
                  >
                    <button className="px-4 sm:px-6 xl:px-8 py-1.5 sm:py-2.5 xl:py-3
                      bg-white text-black rounded-full
                      text-xs sm:text-sm xl:text-base
                      font-semibold hover:bg-gray-100 transition whitespace-nowrap">
                      {slide.buttons[0].text}
                    </button>
                    <button className="px-4 sm:px-6 xl:px-8 py-1.5 sm:py-2.5 xl:py-3
                      bg-green-500 text-white rounded-full
                      text-xs sm:text-sm xl:text-base
                      font-semibold hover:bg-green-600 transition whitespace-nowrap">
                      {slide.buttons[1].text}
                    </button>
                  </div>

                  {/* Bottom Text */}
                  {slide.bottomText && showButtons1 && (
                    <p className="mt-4 sm:mt-6 xl:mt-8 text-white text-xs sm:text-base font-medium opacity-80">
                      {slide.bottomText}
                    </p>
                  )}
                </div>
              )}

              {/* ── SLIDE 2 ANIMATION ── */}
              {slide.type === "slide2" && activeIndex === i && (
                <div className="
                  absolute top-1/2 -translate-y-1/2
                  left-6 sm:left-10 md:left-20 xl:left-28
                  w-[85%] sm:w-[70%] md:w-auto md:max-w-[660px]
                  z-10
                ">
                  <h1 className="
                    text-xl sm:text-3xl md:text-4xl xl:text-[48px]
                    font-bold tracking-[0.08em] sm:tracking-[0.12em] leading-[1.3]
                    text-black whitespace-pre-line
                  ">
                    {typedText}
                  </h1>
                  {showButton2 && (
                    <button className="mt-4 sm:mt-8 px-5 sm:px-8 py-2 sm:py-3.5
                      bg-black text-white rounded-full
                      text-xs sm:text-sm
                      font-medium hover:bg-gray-800 transition">
                      Ask For Second Opinion
                    </button>
                  )}
                </div>
              )}

              {/* ── SLIDE 3 ANIMATION ── */}
              {slide.type === "slide3" && activeIndex === i && (
                <>
                  <div
                    className="absolute top-1/2 -translate-y-1/2
                      left-[4%] xl:left-[8%]
                      w-[90%] sm:w-[70%] md:w-[58%] lg:w-[55%]
                      flex flex-col gap-2 sm:gap-3
                      z-10"
                  >
                    {/* Title */}
                    <h1 className="text-lg sm:text-2xl md:text-3xl xl:text-[42px]
                      font-bold text-white leading-tight">
                      {typedHeading3Line1}
                    </h1>

                    {/* Subtitle */}
                    <h2 className="text-xs sm:text-base md:text-lg xl:text-[20px]
                      font-medium text-gray-200 min-h-[1.4em]">
                      {typedHeading3Line2}
                    </h2>

                    {/* Bullets */}
                    {showDoctorImg && slide.bullets && (
                      <ul className="flex flex-col gap-1 sm:gap-2 mt-1">
                        {slide.bullets.map((point, idx) => (
                          <li key={idx} className="flex items-center gap-2
                            text-white text-xs sm:text-base font-medium">
                            <span className="text-white text-sm sm:text-lg">✓</span>
                            {point}
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Buttons */}
                    <div
                      className="flex flex-wrap gap-2 sm:gap-3 mt-1 sm:mt-2"
                      style={{ opacity: showButton3 ? 1 : 0, transition: "opacity 0.5s ease" }}
                    >
                      <button className="px-4 sm:px-6 xl:px-8 py-1.5 sm:py-2.5 xl:py-3
                        bg-white text-black rounded-full
                        text-xs sm:text-sm
                        font-semibold hover:bg-gray-100 transition whitespace-nowrap">
                        {slide.buttons[0].text}
                      </button>
                      <button className="px-4 sm:px-6 xl:px-8 py-1.5 sm:py-2.5 xl:py-3
                        bg-green-500 text-white rounded-full
                        text-xs sm:text-sm
                        font-semibold hover:bg-green-600 transition whitespace-nowrap">
                        {slide.buttons[1].text}
                      </button>
                    </div>

                    {/* Bottom Text */}
                    {slide.bottomText && showDoctorImg && (
                      <p className="mt-2 sm:mt-4 text-white text-xs sm:text-base font-medium opacity-80">
                        {slide.bottomText}
                      </p>
                    )}
                  </div>

                  {/* Doctor Image */}
                  <div
                    className="absolute right-0 bottom-0
                      w-[35%] sm:w-[32%] md:w-[30%] xl:w-[28%]
                      flex items-end justify-end z-10"
                    style={{
                      opacity: showDoctorImg ? 1 : 0,
                      transition: "opacity 0.7s ease",
                    }}
                  >
                    <img
                      src={slide.doctorImg}
                      alt="Dr. Rahul Bade"
                      className="w-full object-contain object-bottom"
                    />
                  </div>
                </>
              )}

            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Next Button */}
      <div className="custom-next absolute right-2 sm:right-3 md:right-6 top-1/2 -translate-y-1/2 z-20 cursor-pointer">
        <div className="w-7 h-7 sm:w-9 sm:h-9 md:w-12 md:h-12 bg-black/40 hover:bg-black/60 rounded-full flex items-center justify-center text-white text-sm sm:text-lg md:text-2xl transition">
          ❯
        </div>
      </div>

    </div>
  );
};

export default Banner;