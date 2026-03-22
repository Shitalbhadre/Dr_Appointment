import blogs from "../../data/blogs";

function BlogSection() {

    return (
        <section className=" py-20">
            <div className="w-3/4 mx-auto px-6">

                {/* Title */}
                <p className="text-orange-500 uppercase font-bold text-lg text-center mb-4">
                    Blogs
                </p>

                <h2 className="text-5xl font-semibold text-center mb-16">
                    Recent Updates & Articles
                </h2>

                {/* Blog Grid */}
                <div className="grid md:grid-cols-4 gap-10">

                    {blogs
                        .filter((blog) => blog.id < 5)
                        .map((blog) => (

                            <div
                                key={blog.id}
                                className="bg-white rounded-xl shadow-md overflow-hidden group hover:shadow-2xl transition-shadow duration-300"
                            >
                                {/* Image Section */}
                                <div className="relative">

                                    <img
                                        src={blog.image}
                                        alt={blog.title}
                                        className="w-full h-60 object-cover transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-3"
                                    />
                                    {/* Category Tag */}
                                    <span className="absolute top-4 left-4 bg-blue-600 text-white text-sm px-3 py-1 rounded">
                                        {blog.category}
                                    </span>

                                    {/* Date Badge */}
                                    <div className="absolute bottom-4 left-4 bg-red-500 text-white text-center px-4 py-2 rounded-md">
                                        <p className="text-xl font-bold">
                                            {blog.date.split(" ")[0]}
                                        </p>
                                        <p className="text-sm">
                                            {blog.date.split(" ")[1]}
                                        </p>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <h3 className="font-semibold text-lg leading-snug mb-4 hover:text-orange-500 transition">
                                        {blog.title}
                                    </h3>

                                    <button className="text-black font-medium hover:text-orange-500 transition">
                                        Learn more
                                    </button>
                                </div>
                            </div>

                        ))}

                </div>
                <h3 className="text-center text-gray-800 font-semibold text-4xl mt-28 mb-4">Frequently Searches</h3>
                <p className="text-center text-xl text-gray-700">Orthopedic Surgeon in Pune | Best Orthopedic Surgeon in Pune | Orthopedic Doctor in Pune | Best Orthopedic Doctor in Pune | Best Orthopedic Hospital in Pune | Orthopedic Hospital in Pune | Top Orthopedic Doctor in Pune | Best Orthopedic Doctor in Pune near Me | Top Orthopaedic Doctor in Pune | Orthopedic Doctor Near Me | Orthopedic Surgeon Near Me</p>
            </div>
        </section>
    );
}

export default BlogSection;