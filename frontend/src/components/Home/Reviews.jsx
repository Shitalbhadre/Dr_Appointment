import { FaStar } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import GoogleReview from "../../assets/Google-Reviews.png";
function Reviews() {
  const reviews = [
    {
      name: "Atharva Agraharkar",
      date: "2022-02-13",
      text: "Dr. Rahul Bade is very talented and supportive Doctor... Best Doctor in Pune District",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Bharat Pawar",
      date: "2021-02-17",
      text: "Safe Hands...Skilled Hands...awesome work. very polite in nature...treat the patients with dedication and 100% success",
      image: "https://randomuser.me/api/portraits/men/44.jpg",
    },
    {
      name: "samaira mahat",
      date: "2021-01-08",
      text: "Best Doctor",
      image: "https://randomuser.me/api/portraits/women/65.jpg",
    },
  ];

  return (
    <section className="w-full bg-white py-16">
      <div className="max-w-6xl mx-auto px-4 text-center">

        {/* Subtitle */}
        <p className="text-orange-500 text-sm font-bold tracking-widest uppercase mb-6">
          TESTIMONIAL
        </p>

        {/* Main Title */}
        <h2 className="text-5xl font-bold text-gray-800 ">
          Our Happy Patients Says
        </h2>

        <img src={GoogleReview} alt="Google Reviews" className="mx-auto my-8 h-24" />

        {/* Review Cards */}
        <div className="grid md:grid-cols-3 gap-8 text-left">

          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-gray-100 rounded-lg p-5 shadow-sm hover:shadow-md transition"
            >
              {/* Top */}
              <div className="flex justify-between items-center mb-4">
                        {/* Profile Image */}
        <div className="relative">
          <img
            src={review.image}
            alt={review.name}
            className="w-12 h-12 rounded-full object-cover"
          />

          {/* Small Google badge on profile */}
          <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1 shadow">
            <FcGoogle size={14} />
          </div>
        </div>

                <div>
                  <h4 className="font-semibold ">
                    {review.name}
                  </h4>
                  <p className="text-sm text-gray-500">
                    {review.date}
                  </p>
                </div>
                <FcGoogle size={22} />
              </div>

              {/* Stars */}
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-gray-900 text-sm leading-relaxed">
                {review.text}
              </p>
            </div>
          ))}

        </div>

        {/* Button */}
        <div className="mt-14">
          <button className="bg-orange-700 text-white px-10 py-2 rounded-full font-semibold transition">
            READ MORE REVIEWS
          </button>
        </div>

      </div>
    </section>
  );
}

export default Reviews;