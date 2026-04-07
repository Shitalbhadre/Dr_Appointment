// src/components/Sections/HeroSection.jsx

import heroImgage from "../../assets/Dropdown/service-banner.jpg";
const HeroSection = ({ title, breadcrumb }) => {
  return (
    <section
      className="relative w-full min-h-[320px] flex items-end pb-12"
      style={{
        backgroundImage: `url(${heroImgage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6">
        {/* Breadcrumb */}
        <nav className="mb-2 text-sm text-gray-300">
          <a href="/" className="text-blue-300 hover:underline">
            Home
          </a>
          <span className="mx-2">/</span>
          <span className="text-white">{breadcrumb}</span>
        </nav>

        {/* Title */}
        <h1 className="text-white text-3xl md:text-4xl font-bold">{title}</h1>
      </div>
    </section>
  );
};

export default HeroSection;