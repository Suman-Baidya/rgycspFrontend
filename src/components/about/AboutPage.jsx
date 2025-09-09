import Button from "../button/Button";
import siteData from "/siteData.json";

const AboutPage = () => {
  const { images } = siteData;
  const aboutImageUrl = images.aboutImage || "";
  return (
    <section className="flex flex-col gap-5 items-center justify-between py-2 px-5 sm:px-10 lg:px-20 mt-20 mb-20">
      <h2 className="text-3xl md:text-5xl text-center font-bold leading-tight">
        About Us
      </h2>
      <div className="aboutContent flex flex-col lg:flex-row items-center gap-10">
        <div className="aboutImg w-[100%] lg:w-[50%]">
          <img src={aboutImageUrl} alt="About Image Banner" />
        </div>
        <div className="aboutContent flex flex-col gap-5 w-[100%] lg:w-[50%]">
          <h2 className="text-3xl font-sans font-semibold">
            Welcome to{" "}
            <span className="text-blue-900 font-bold text-4xl">
              Rajeev Gandhi Youth Computer Shiksha Parishad.🖥️
            </span>
          </h2>
          <p className="leading-tight">
            We are passionate about preparing students for successful careers in
            the ever evolving IT industry. We offer a comprehensive range of
            computer courses, from beginner-friendly programs to advanced
            certifications, catering to the diverse needs of our students.
          </p>
          <h3 className="text-2xl font-bold">Why Choose RGYCSP?</h3>

          <ul class="space-y-4">
            <li class="flex items-start">
              <svg
                class="w-4 h-4 mt-1 shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <circle cx="10" cy="10" r="5" />
              </svg>
              <span class="ms-2 text-gray-700">
                <b>Expert Faculty:</b> Our experienced and qualified instructors
                are committed to providing personalized guidance and ensuring a
                strong foundation in computer fundamentals.
              </span>
            </li>
            <li class="flex items-start">
              <svg
                class="w-4 h-4 mt-1 shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <circle cx="10" cy="10" r="5" />
              </svg>
              <span class="ms-2 text-gray-700 leading-tight">
                <b>Flexible Learning:</b> We offer a variety of learning
                formats, including classroom instruction, online courses, and
                blended learning options, to suit individual learning styles and
                schedules.
              </span>
            </li>
            <li class="flex items-start">
              <svg
                class="w-4 h-4 mt-1 shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <circle cx="10" cy="10" r="5" />
              </svg>
              <span class="ms-2 text-gray-700 leading-tight">
                <b>Career Support:</b> We go beyond academics by providing
                career counseling and placement assistance to help students land
                their dream jobs.
              </span>
            </li>
          </ul>

          <Button btnText="Learn More" btnLink="/about" />
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
