import siteData from "/siteData.json";
import CoursesCard from "./CoursesCard";
import Button from "../button/Button";

const CoursesHomePage = () => {
  const { allCourses } = siteData;
  return (
    <section className="flex flex-col gap-16 items-center justify-between py-2 px-5 sm:px-10 lg:px-20 mt-20 mb-20">
      <h2 className="text-3xl md:text-5xl text-center font-bold leading-tight">
        Courses
      </h2>
      <div className="cards flex flex-wrap justify-center gap-10">
        {allCourses.map((obj, index) => {
          if (index >= 4) return null;
          return (
            <CoursesCard
              key={index}
              courseBanner={obj.image}
              title={obj.title}
              duration={obj.duration}
              description={obj.description}
            />
          );
        })}
      </div>
      <Button btnText={"View All Courses"} btnLink={"/courses"} />
    </section>
     )
}

export default CoursesHomePage
