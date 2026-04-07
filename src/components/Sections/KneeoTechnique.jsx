import doctorConfig from "../../config/doctorConfig";

const { background, title, features, appointments } = doctorConfig.kneeTechnique;

const TargetIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="flex-shrink-0 mt-1">
    <circle cx="12" cy="12" r="11" stroke="#E85D04" strokeWidth="2" />
    <circle cx="12" cy="12" r="5" fill="#E85D04" />
  </svg>
);

const KneeoTechnique = () => {
  return (
    <div
      className="relative text-white py-12 sm:py-16 lg:py-20"
      style={{
        backgroundImage: `url(${background})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center right',
      }}
    >
      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: 'rgba(10, 10, 10, 0.80)' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

        {/* Title */}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-white mb-8 sm:mb-10 lg:mb-14">
          {title}
        </h2>

        {/* Layout: stacked on mobile, 2-col on md, 3-col on lg */}
        <div className="flex flex-col lg:grid lg:grid-cols-3 gap-8 lg:gap-12 items-start">

          {/* Bullet points — merge into one column on mobile/tablet, split on lg */}
          <div className="flex flex-col sm:flex-row lg:contents gap-8 sm:gap-12">

            {/* Column 1 */}
            <div className="flex flex-col gap-8 sm:gap-14 sm:w-1/2 lg:w-auto">
              <div className="flex items-start gap-4">
                <TargetIcon />
                <p className="text-gray-300 text-sm sm:text-base leading-7">
                  To provide comprehensive, one stop solutions for all knee Problems
                </p>
              </div>
              <div className="flex items-start gap-4">
                <TargetIcon />
                <p className="text-gray-300 text-sm sm:text-base leading-7">
                  To facilitate early return to routine activities and/or sports
                </p>
              </div>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-8 sm:gap-14 sm:w-1/2 lg:w-auto">
              <div className="flex items-start gap-4">
                <TargetIcon />
                <p className="text-gray-300 text-sm sm:text-base leading-7">
                  To cater to all population - from young to old, elite athletes, etc.
                </p>
              </div>
              <div className="flex items-start gap-4">
                <TargetIcon />
                <p className="text-gray-300 text-sm sm:text-base leading-7">
                  To Train orthopaedic surgeons in skill and efficiency development
                </p>
              </div>
            </div>

          </div>

          {/* Column 3 - Booking */}
          <div
            className="flex flex-col gap-4 pt-6 mt-2 lg:pt-0 lg:mt-0 lg:pl-4"
            style={{
              borderTop: '1px solid #444',
            }}
          >
            <style>{`
              @media (min-width: 1024px) {
                .booking-box {
                  border-top: none !important;
                  border-left: 1px solid #444 !important;
                  padding-top: 0 !important;
                  margin-top: 0 !important;
                  padding-left: 1rem !important;
                }
              }
            `}</style>
            <div
              className="booking-box flex flex-col gap-4"
              style={{ borderTop: '1px solid #444', paddingTop: '1.5rem' }}
            >
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                Book Appointment Near You
              </h3>

              {appointments.map((btn, index) => (
                <button
                  key={index}
                  className={`${btn.style} py-3 sm:py-4 rounded-lg font-semibold transition`}
                >
                  {btn.text}
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default KneeoTechnique;