
import map from "../assets/map.png";
import { FiCalendar, FiMapPin, FiMail, FiPhone } from "react-icons/fi";
import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";

import doctorConfig from "../config/doctorConfig";

const fromLeft = {
    hidden: { opacity: 0, x: -120 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const fromBottom = {
    hidden: { opacity: 0, y: 60 },
    visible: (i = 0) => ({
        opacity: 1, y: 0,
        transition: { duration: 0.6, ease: "easeOut", delay: i * 0.12 },
    }),
};

function AnimateWhenVisible({ children, variants, custom, className }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });
    return (
        <motion.div
            ref={ref}
            variants={variants}
            custom={custom}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className={className}
        >
            {children}
        </motion.div>
    );
}

function Contact() {
    return (
        <div>

            {/* ===== HERO BANNER ===== */}
            <div className="relative w-full overflow-hidden h-[200px] sm:h-[260px] md:h-[320px]">
                <img
                    src={doctorConfig.images.ContactBgImg}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover object-right"
                />
                <div className="absolute inset-0 bg-[#cbb79e]/70" />
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-10 md:px-16
                    flex flex-col justify-center h-full pt-4">
                    <div className="flex items-center text-[#3f4d63] text-sm sm:text-base font-medium">
                        <span>Home</span>
                        <span className="mx-2 sm:mx-3 text-2xl sm:text-3xl text-gray-500 leading-none">›</span>
                        <span>Contact</span>
                    </div>
                    <h1 className="mt-3 sm:mt-5 text-2xl sm:text-3xl md:text-4xl font-bold text-[#102a56] leading-tight">
                        Contact
                    </h1>
                </div>
            </div>

            {/* ===== CONTACT INFO + BOOKING CARD ===== */}
            <div className="relative">
                {/* Map background as <img> */}
                <img
                    src={map}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
                />
                <div className="absolute inset-0 bg-white/95" />

                <div className="relative z-10 pt-10 sm:pt-14 md:pt-20 pb-12 sm:pb-16 md:pb-24">
                    <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10
                                    grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14">

                        {/* LEFT — Contact details */}
                        <div>
                            <AnimateWhenVisible variants={fromLeft}>
                                <h2 className="text-2xl sm:text-3xl md:text-[42px] font-bold text-[#0f2b5b] mb-6 sm:mb-8">
                                    Contact
                                </h2>
                            </AnimateWhenVisible>

                            <AnimateWhenVisible variants={fromBottom} custom={0}>
                                <div className="flex items-start gap-3 sm:gap-4 mb-5 sm:mb-7">
                                    <FiMapPin className="text-orange-500 text-[22px] sm:text-[26px] mt-1 shrink-0" />
                                    <div>
                                        <h4 className="text-base sm:text-lg md:text-xl font-semibold text-[#0f2b5b]">Address</h4>
                                        <p className="text-gray-600 mt-1 sm:mt-2 leading-relaxed text-sm sm:text-base">
                                            {doctorConfig.address}
                                        </p>
                                    </div>
                                </div>
                            </AnimateWhenVisible>

                            <AnimateWhenVisible variants={fromBottom} custom={1}>
                                <div className="flex items-start gap-3 sm:gap-4 mb-5 sm:mb-7">
                                    <FiMail className="text-orange-500 text-[22px] sm:text-[26px] mt-1 shrink-0" />
                                    <div>
                                        <h4 className="text-base sm:text-lg md:text-xl font-semibold text-[#0f2b5b]">Email Us</h4>
                                        <p className="text-gray-600 mt-1 sm:mt-2 text-sm sm:text-base">{doctorConfig.email}</p>
                                    </div>
                                </div>
                            </AnimateWhenVisible>

                            <AnimateWhenVisible variants={fromBottom} custom={2}>
                                <div className="flex items-start gap-3 sm:gap-4 mb-5 sm:mb-7">
                                    <FiPhone className="text-orange-500 text-[22px] sm:text-[26px] mt-1 shrink-0" />
                                    <div>
                                        <h4 className="text-base sm:text-lg md:text-xl font-semibold text-[#0f2b5b]">
                                            Appointment For Balewadi
                                        </h4>
                                        <p className="text-gray-600 mt-1 sm:mt-2 text-sm sm:text-base">{doctorConfig.phoneBadevadi}</p>
                                    </div>
                                </div>
                            </AnimateWhenVisible>

                            <AnimateWhenVisible variants={fromBottom} custom={3}>
                                <div className="flex items-start gap-3 sm:gap-4">
                                    <FiPhone className="text-orange-500 text-[22px] sm:text-[26px] mt-1 shrink-0" />
                                    <div>
                                        <h4 className="text-base sm:text-lg md:text-xl font-semibold text-[#0f2b5b]">
                                            Appointment For Somatne
                                        </h4>
                                        <p className="text-gray-600 mt-1 sm:mt-2 text-sm sm:text-base">{doctorConfig.phoneSomatne}</p>
                                    </div>
                                </div>
                            </AnimateWhenVisible>
                        </div>

                        {/* RIGHT — Booking card */}
                        <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 md:p-12 text-center
                                        mt-2 md:mt-0">
                            <AnimateWhenVisible variants={fromLeft}>
                                <h3 className="text-xl sm:text-2xl md:text-[32px] font-bold text-[#0f2b5b]
                                               leading-snug mb-6 sm:mb-8">
                                    Book Appointment <br /> Near You
                                </h3>
                            </AnimateWhenVisible>

                            <AnimateWhenVisible variants={fromBottom} custom={0}>
                                <button className="w-full bg-orange-500 hover:bg-orange-600 text-white
                                                   font-semibold py-3 sm:py-4 rounded-lg mb-4 sm:mb-6
                                                   transition text-sm sm:text-base">
                                    APPOINTMENT ( BALEWADI )
                                </button>
                            </AnimateWhenVisible>

                            <AnimateWhenVisible variants={fromBottom} custom={1}>
                                <button className="w-full bg-orange-500 hover:bg-orange-600 text-white
                                                   font-semibold py-3 sm:py-4 rounded-lg transition
                                                   text-sm sm:text-base">
                                    APPOINTMENT ( SOMATNE PHATA )
                                </button>
                            </AnimateWhenVisible>
                        </div>

                    </div>
                </div>
            </div>

            {/* ===== PRACTICE LOCATIONS ===== */}
            <div className="py-12 sm:py-16 md:py-24">
                <div className="mx-auto">

                    <AnimateWhenVisible variants={fromLeft}>
                        <h2 className="text-center text-2xl sm:text-3xl md:text-[42px] font-bold
                                       text-[#102a56] mb-8 sm:mb-12 md:mb-16 px-4">
                            Our Practice Locations
                        </h2>
                    </AnimateWhenVisible>

                    {/* Row 1 — 2 cols */}
                    <div className="grid grid-cols-1 sm:grid-cols-2
                                    gap-6 sm:gap-10 md:gap-16
                                    py-8 sm:py-10 md:py-12
                                    bg-slate-50 px-6 sm:px-10 md:px-16">

                        <AnimateWhenVisible variants={fromBottom} custom={0}>
                            <div className="flex items-start sm:items-center gap-4">
                                <FiCalendar className="text-orange-500 text-[28px] sm:text-[34px] shrink-0 mt-0.5 sm:mt-0" />
                                <div>
                                    <h4 className="text-lg sm:text-[20px] md:text-[22px] font-semibold text-[#102a56]">
                                        Balewadi
                                    </h4>
                                    <p className="text-sm sm:text-base text-[#5f6c7b] mt-1 sm:mt-2">
                                        {doctorConfig.timings.balewadi}
                                    </p>
                                </div>
                            </div>
                        </AnimateWhenVisible>

                        <AnimateWhenVisible variants={fromBottom} custom={1}>
                            <div className="flex items-start sm:items-center gap-4">
                                <FiCalendar className="text-orange-500 text-[28px] sm:text-[34px] shrink-0 mt-0.5 sm:mt-0" />
                                <div>
                                    <h4 className="text-lg sm:text-[20px] md:text-[22px] font-semibold text-[#102a56]">
                                        Somatne
                                    </h4>
                                    <p className="text-sm sm:text-base text-[#5f6c7b] mt-1 sm:mt-2">
                                        {doctorConfig.timings.somatne}
                                    </p>
                                </div>
                            </div>
                        </AnimateWhenVisible>

                    </div>

                    {/* Title 2 */}
                    <AnimateWhenVisible variants={fromLeft}>
                        <h2 className="text-center text-2xl sm:text-3xl md:text-[42px] font-bold
                                       text-[#102a56] mb-8 sm:mb-12 md:mb-16
                                       mt-10 sm:mt-12 md:mt-16 px-4">
                            Our Practice Locations
                        </h2>
                    </AnimateWhenVisible>

                    {/* Row 2 — 3 cols */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3
                                    gap-6 sm:gap-10 md:gap-8
                                    bg-slate-50 py-8 sm:py-10 md:py-12
                                    px-6 sm:px-10 md:px-16">

                        <AnimateWhenVisible variants={fromBottom} custom={0}>
                            <div className="flex items-start gap-4">
                                <FiCalendar className="text-orange-500 text-[28px] sm:text-[34px] shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="text-lg sm:text-[20px] md:text-[22px] font-semibold text-[#102a56]">
                                        {doctorConfig.practiceLocations[0].name}
                                    </h4>
                                    <p className="text-sm sm:text-base text-[#5f6c7b] mt-1 sm:mt-2 leading-relaxed">
                                        {doctorConfig.practiceLocations[0].time}
                                    </p>
                                </div>
                            </div>
                        </AnimateWhenVisible>

                        <AnimateWhenVisible variants={fromBottom} custom={1}>
                            <div className="flex items-start gap-4">
                                <FiCalendar className="text-orange-500 text-[28px] sm:text-[34px] shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="text-lg sm:text-[20px] md:text-[22px] font-semibold text-[#102a56]">
                                        {doctorConfig.practiceLocations[1].name}
                                    </h4>
                                    <p className="text-sm sm:text-base text-[#5f6c7b] mt-1 sm:mt-2">
                                        {doctorConfig.practiceLocations[1].time}
                                    </p>
                                </div>
                            </div>
                        </AnimateWhenVisible>

                        <AnimateWhenVisible variants={fromBottom} custom={2}>
                            <div className="flex items-start gap-4">
                                <FiCalendar className="text-orange-500 text-[28px] sm:text-[34px] shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="text-lg sm:text-[20px] md:text-[22px] font-semibold text-[#102a56]">
                                        {doctorConfig.practiceLocations[2].name}
                                    </h4>
                                    <p className="text-sm sm:text-base text-[#5f6c7b] mt-1 sm:mt-2">
                                        {doctorConfig.practiceLocations[2].time}
                                    </p>
                                </div>
                            </div>
                        </AnimateWhenVisible>

                    </div>

                </div>
            </div>

            {/* ===== GOOGLE MAP EMBED ===== */}
            <div className="w-full h-[250px] sm:h-[350px] md:h-[430px]">
                <iframe
                    title="Kunal Group Canary Location"
                    src={doctorConfig.googleMap}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                />
            </div>

        </div>
    );
}

export default Contact;