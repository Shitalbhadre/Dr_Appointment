import { useNavigate } from "react-router-dom";

import blogs from "../data/blogs";
import doctorConfig from "../config/doctorConfig";

function Blog() {
    const navigate = useNavigate();

    return (
        <>
            {/* ── Hero Banner ── */}
            <div
                className="relative h-[200px] sm:h-[260px] md:h-[320px] w-full bg-cover bg-center"
                style={{ backgroundImage: `url(${doctorConfig.images.BgImg})` }}
            >
                <div className="absolute inset-0 bg-black/75" />
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-10 md:px-16 pt-16 sm:pt-20 md:pt-24">
                    <div className="flex items-center text-orange-700 text-sm sm:text-base">
                        <span>Home</span>
                        <span className="mx-2 sm:mx-3 text-2xl sm:text-3xl text-[#3f4d63] leading-none">›</span>
                        <span>Blog</span>
                    </div>
                    <h1 className="mt-3 sm:mt-5 text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                        Blog
                    </h1>
                </div>
            </div>

            {/* ── Blog Grid ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-10 sm:py-14 md:py-16">

                {blogs.map((blog) => (
                    <div
                        key={blog.id}
                        onClick={() => navigate(`/blogs/${blog.slug}`)}
                        className="bg-white rounded-xl shadow-md overflow-hidden group hover:shadow-2xl transition-shadow duration-300 cursor-pointer"
                    >
                        {/* Image Section */}
                        <div className="relative">
                            <img
                                src={blog.image}
                                alt={blog.title}
                                className="w-full h-52 sm:h-56 md:h-60 object-cover transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-3"
                            />
                            {/* Category Tag */}
                            <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs sm:text-sm px-2 sm:px-3 py-1 rounded">
                                {blog.category}
                            </span>

                            {/* Date Badge */}
                            <div className="absolute bottom-3 left-3 bg-red-500 text-white text-center px-3 sm:px-4 py-1.5 sm:py-2 rounded-md">
                                <p className="text-lg sm:text-xl font-bold leading-tight">
                                    {blog.date.split(" ")[0]}
                                </p>
                                <p className="text-xs sm:text-sm leading-tight">
                                    {blog.date.split(" ")[1]}
                                </p>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-4 sm:p-5 md:p-6">
                            <h3 className="font-semibold text-base sm:text-lg leading-snug mb-3 sm:mb-4 hover:text-orange-500 transition">
                                {blog.title}
                            </h3>
                            <button className="text-white bg-blue-600 font-medium hover:bg-orange-500 transition-colors duration-200 py-2 sm:py-3 px-4 sm:px-6 rounded text-sm sm:text-base">
                                Learn more
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}

export default Blog;