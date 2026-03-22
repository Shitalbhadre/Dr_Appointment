import HeroSection from "../components/Sections/HeroSection";
import RightAppointmentForm from "../components/Sections/RightAppointmentForm";
import KneeoTechnique from "../components/Sections/KneeoTechnique";
import StatsSection from "../components/Sections/StatsSection";
import BulletList from "../components/common/BulletList";

const InjuryLayout = ({ data }) => {
  if (!data) return null;

  return (
    <>
      {/* HERO */}
      <HeroSection
        title={data.title}
        breadcrumb={data.breadcrumb}
      />

      {/* INTRO + IMAGE + APPOINTMENT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-14">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">

          {/* LEFT CONTENT */}
          <div className="w-full lg:w-2/3 space-y-5">

            {data.mainHeading && (
              <h2 className="text-2xl sm:text-3xl font-bold text-blue-900">
                {data.mainHeading}
              </h2>
            )}

            {data.intro?.map((item, i) => {

              if (item.type === "text") {
                return typeof item.content === "string" ? (
                  <p
                    key={i}
                    className="text-gray-700 leading-7"
                    dangerouslySetInnerHTML={{ __html: item.content }}
                  />
                ) : (
                  <p key={i} className="text-gray-700 leading-7">
                    {item.content}
                  </p>
                );
              }

              if (item.type === "heading") {
                return (
                  <h3 key={i} className="text-xl sm:text-2xl font-semibold text-blue-800">
                    {item.content}
                  </h3>
                );
              }

              if (item.type === "subheading") {
                return (
                  <h4 key={i} className="text-base sm:text-lg font-semibold">
                    {item.content}
                  </h4>
                );
              }

              if (item.type === "list") {
                return <BulletList key={i} items={item.items} />;
              }

            })}

          </div>

          {/* RIGHT SIDE */}
          <div className="w-full lg:w-1/3">
            <div className="lg:sticky lg:top-24 space-y-6">

              {data.sideVideo ? (
                <div
                  className="w-full rounded-lg overflow-hidden shadow"
                  dangerouslySetInnerHTML={{ __html: data.sideVideo }}
                />
              ) : (
                <img
                  src={data.sideImage}
                  alt="knee injury"
                  className="w-full rounded-lg shadow"
                />
              )}

              <RightAppointmentForm />

            </div>
          </div>

        </div>
      </section>

      {/* KNEEO TECHNIQUE */}
      <KneeoTechnique />

      {/* ARTICLE + STATS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-14">
        <div className="flex flex-col md:flex-row gap-8 lg:gap-12">

          {/* LEFT ARTICLE */}
          <div className="w-full md:w-2/3 space-y-8 sm:space-y-10">

            {data.sections?.map((section, i) => (
              <div key={i} className="space-y-4">

                {section.heading && (
                  <h3 className="text-xl sm:text-2xl font-semibold text-blue-800">
                    {section.heading}
                  </h3>
                )}

                {section.content?.map((item, k) => {
                  if (item.type === "text") {
                    return (
                      <p key={k} className="text-gray-700 leading-7 text-sm sm:text-base">
                        {item.value}
                      </p>
                    );
                  }

                  if (item.type === "list") {
                    return <BulletList key={k} items={item.items} />;
                  }
                })}

                {section.subSections?.map((sub, j) => (
                  <div key={j} className="space-y-2">

                    <h4 className="text-base sm:text-lg font-semibold">
                      {sub.title}
                    </h4>

                    <BulletList items={sub.points} />

                  </div>
                ))}

              </div>
            ))}

          </div>

          {/* RIGHT STATS (STICKY) */}
          <div className="w-full md:w-1/3 md:sticky md:top-24 h-fit">
            <StatsSection />
          </div>

        </div>
      </section>
    </>
  );
};

export default InjuryLayout;