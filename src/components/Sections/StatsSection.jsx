import { useEffect, useRef, useState } from "react";

const StatsSection = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12 mx-auto">
          <path d="M10 38c2-2 5-4 9-4 3 0 5 2 9 2s6-2 9-2c4 0 7 2 9 4" />
          <path d="M14 42l-5 5 11 11 5-5" />
          <path d="M50 42l5 5-11 11-5-5" />
          <path d="M22 34l-9-9 7-7 9 9" />
          <path d="M42 34l9-9-7-7-9 9" />
          <path d="M28 28l4-4 8 8-4 4z" />
          <circle cx="32" cy="14" r="5" fill="none" />
        </svg>
      ),
      number: "Over 15,300 +",
      label: "Happy Patients",
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12 mx-auto">
          <path d="M22 10v18a10 10 0 0 0 20 0V10" />
          <line x1="22" y1="10" x2="22" y2="6" />
          <line x1="42" y1="10" x2="42" y2="6" />
          <circle cx="22" cy="5" r="3" fill="white" stroke="none" />
          <circle cx="42" cy="5" r="3" fill="white" stroke="none" />
          <path d="M32 38v10" />
          <circle cx="38" cy="52" r="6" fill="none" />
          <circle cx="38" cy="52" r="2" fill="white" stroke="none" />
        </svg>
      ),
      number: "12,100 +",
      label: "Surgeries Made",
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12 mx-auto">
          <circle cx="36" cy="9" r="5" />
          <path d="M36 14l-5 13 5 7-4 14" />
          <path d="M36 14l5 13-5 7 3 14" />
          <path d="M31 27l-9 5" />
          <path d="M41 27l9 5" />
        </svg>
      ),
      number: "10,750 +",
      label: "Knee's Helped",
    },
  ];

  return (
    <div ref={sectionRef} className="max-w-xs mx-auto">

      {/* ── OUTSIDE blue div – white background ── */}
      <div className="flex flex-col items-center pb-5 bg-white">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 48 48"
          className="w-14 h-14 mb-2"
          fill="#3B5BDB"
        >
          <path d="M6 20h6v22H6V20zm10 22V18l8-16h2a4 4 0 0 1 4 4v10h8a4 4 0 0 1 4 4l-4 14a4 4 0 0 1-4 4H16z" />
        </svg>
        <h3 className="text-gray-900 text-xl font-bold text-center">
          Why People Choose Us
        </h3>
      </div>

      {/* ── BLUE card ── */}
      <div
        className="rounded-xl overflow-hidden shadow-xl"
        style={{ backgroundColor: "#3B5BDB" }}
      >
        <div className="px-6 py-12">
          {stats.map((stat, index) => (
            <div key={index}>

              {/* Each stat row animates up with staggered delay */}
              <div
                className="flex flex-col items-center py-14 text-center"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0px)" : "translateY(70px)",
                  transition: `opacity 0.75s ease ${index * 0.25}s,
                               transform 0.75s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.25}s`,
                }}
              >
                {/* Icon */}
                <div
                  className="mb-6"
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? "translateY(0px)" : "translateY(40px)",
                    transition: `opacity 0.65s ease ${index * 0.25 + 0.12}s,
                                 transform 0.65s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.25 + 0.12}s`,
                  }}
                >
                  {stat.icon}
                </div>

                {/* Number */}
                <p
                  className="text-white text-3xl font-bold tracking-wide"
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? "translateY(0px)" : "translateY(25px)",
                    transition: `opacity 0.6s ease ${index * 0.25 + 0.2}s,
                                 transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.25 + 0.2}s`,
                  }}
                >
                  {stat.number}
                </p>

                {/* Label */}
                <p
                  className="text-blue-200 text-base mt-2 font-medium"
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? "translateY(0px)" : "translateY(15px)",
                    transition: `opacity 0.6s ease ${index * 0.25 + 0.28}s,
                                 transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.25 + 0.28}s`,
                  }}
                >
                  {stat.label}
                </p>
              </div>

              {/* Divider – not after last item */}
              {index < stats.length - 1 && (
                <div
                  style={{
                    height: "1px",
                    backgroundColor: "rgba(255,255,255,0.25)",
                    width: "60%",
                    margin: "0 auto",
                    opacity: visible ? 1 : 0,
                    transition: `opacity 0.8s ease ${index * 0.25 + 0.35}s`,
                  }}
                />
              )}

            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default StatsSection;