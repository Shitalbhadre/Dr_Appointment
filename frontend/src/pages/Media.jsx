import { useState } from "react";

import doctorConfig from "../config/doctorConfig";

import { motion } from "framer-motion";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";

import {
  FaTimes,
  FaFacebookF,
  FaTwitter,
  FaPinterestP,
  FaDownload,
  FaSearchPlus,
  FaSearchMinus,
  FaExpand,
} from "react-icons/fa";

import news1 from "../assets/Media/News1.png";
import news2 from "../assets/Media/News2.png";
import news3 from "../assets/Media/News3.png";
import news4 from "../assets/Media/News4.png";
import news5 from "../assets/Media/News5.png";
import news6 from "../assets/Media/News6.png";
import news7 from "../assets/Media/News7.png";
import news8 from "../assets/Media/News8.png";
import news9 from "../assets/Media/News9.png";

const images = [
  { src: news1 },
  { src: news2 },
  { src: news3 },
  { src: news4 },
  { src: news5 },
  { src: news6 },
  { src: news7 },
  { src: news8 },
  { src: news9 },
];

function Media() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const currentImage = images[index]?.src;

  const zoomIn = () => {
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "+" }));
  };

  const zoomOut = () => {
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "-" }));
  };

  const makeFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <div
        className="relative h-[250px] sm:h-[300px] md:h-[350px] w-full bg-cover bg-center"
        style={{ backgroundImage: `url(${doctorConfig.images.BgImg})`}}
      >
        <div className="absolute inset-0 bg-black/75"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 md:px-16 pt-20 sm:pt-24 md:pt-28">
          <div className="flex items-center text-orange-700 text-base sm:text-lg">
            <span>Home</span>
            <span className="mx-3 text-3xl sm:text-4xl text-[#3f4d63] leading-none">›</span>
            <span>Media</span>
          </div>
          <h1 className="mt-4 sm:mt-6 text-3xl sm:text-4xl font-bold text-white">
            Media
          </h1>
        </div>
      </div>

      {/* Gallery */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-10 text-center">
          Latest News
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {images.map((image, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8, y: 60 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="relative aspect-square overflow-hidden rounded-xl shadow-lg cursor-pointer group"
              onClick={() => {
                setIndex(i);
                setOpen(true);
              }}
            >
              <img
                src={image.src}
                alt=""
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition duration-300"></div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <Lightbox
        open={open}
        close={() => setOpen(false)}
        slides={images}
        index={index}
        plugins={[Zoom, Fullscreen]}
        zoom={{ maxZoomPixelRatio: 3 }}
        styles={{
          container: { backgroundColor: "rgba(0,0,0,0.95)" },
        }}
      />

      {/* Custom Controls */}
      {open && (
        <div className="fixed top-5 right-8 flex items-center gap-6 z-[9999] text-white text-xl">

          {/* Zoom Out */}
          <FaSearchMinus
            className="cursor-pointer hover:text-gray-300"
            onClick={zoomOut}
          />

          {/* Zoom In */}
          <FaSearchPlus
            className="cursor-pointer hover:text-gray-300"
            onClick={zoomIn}
          />

          {/* Fullscreen */}
          <FaExpand
            className="cursor-pointer hover:text-gray-300"
            onClick={makeFullscreen}
          />

          {/* Download */}
          <a href={currentImage} download>
            <FaDownload className="cursor-pointer hover:text-green-400" />
          </a>

          {/* Share Dropdown */}
          <div className="relative group">
            <span className="cursor-pointer hover:text-blue-400">🔗</span>

            <div className="absolute hidden group-hover:flex flex-col bg-black p-3 rounded-md top-8 right-0 gap-3 text-lg">
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${currentImage}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebookF />
              </a>
              <a
                href={`https://twitter.com/intent/tweet?url=${currentImage}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaTwitter />
              </a>
              <a
                href={`https://pinterest.com/pin/create/button/?url=${currentImage}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaPinterestP />
              </a>
            </div>
          </div>

          {/* Close */}
          <FaTimes
            className="cursor-pointer hover:text-red-500"
            onClick={() => setOpen(false)}
          />
        </div>
      )}
    </div>
  );
}

export default Media;