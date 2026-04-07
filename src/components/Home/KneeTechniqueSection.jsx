import bgImage from "../../assets/KneeTechniquesBg.png"; // replace with your image

function KneeTechniqueSection() {
  const features = [
    "Short Hospital stay",
    "Less Blood Loss",
    "Less Pain",
    "Minimal Access (smaller cut)",
    "Faster Recovery",
    "Robotic Joint Replacement",
  ];

  return (
    <section
      className="relative w-full py-16 text-white"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/80"></div>

      <div className="relative max-w-6xl mx-auto px-6">

        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-semibold text-center mb-20">
          “KNEEO Technique” For <br /> Knee Replacements
        </h2>

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left Side - Features */}
          <div className="grid sm:grid-cols-2 gap-y-10 gap-x-10">

            {features.map((item, index) => (
              <div key={index} className="flex items-center gap-4">
                <span className="w-4 h-4 border-2 border-orange-500 rounded-full flex items-center justify-center">
                  <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                </span>
                <p className="text-lg font-medium">{item}</p>
              </div>
            ))}

          </div>

          {/* Right Side - Booking */}
          <div className="lg:border-l lg:border-red-500 lg:pl-16">

            <h3 className="text-3xl font-semibold mb-10">
              Book Appointment Near You
            </h3>

            <div className="flex flex-col gap-6">

              <button className="bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-lg font-semibold transition">
                APPOINTMENT ( BALEWADI )
              </button>

              <button className="bg-gray-200 text-black py-4 rounded-lg font-semibold transition hover:bg-gray-300">
                APPOINTMENT ( SOMATNE PHATA )
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default KneeTechniqueSection;