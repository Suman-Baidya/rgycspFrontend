import * as FaIcons from "react-icons/fa";
import Button from "../button/Button";
import OnlineEduCard from "./OnlineEduCard";
import siteData from "/siteData.json";

const OnlineEducation = () => {
  const { images } = siteData;
  const onlineEducationImage = images.onlineEducationImage || "";
  return (
    <section className="flex flex-col gap-5 items-center justify-between py-2 px-5 sm:px-10 lg:px-20 mt-20 mb-20">
      <h2 className="text-3xl md:text-5xl text-center font-bold leading-tight">
        Online Education
      </h2>

      <div className="onlineEduContent flex flex-col lg:flex-row items-center gap-10 justify-between">
        <div className="desctiption flex flex-col gap-5 w-[100%] lg:w-[50%] px-2 md:px-8">
          <OnlineEduCard
            icon={<FaIcons.FaBookReader size={60} color="#fff" />}
            title={"Convenience:"}
            desctiption={
              "Access course materials, assignments, and lectures from any device with an internet connection."
            }
          />

          <OnlineEduCard
            icon={<FaIcons.FaGraduationCap size={60} color="#fff" />}
            title={"Quality Education:"}
            desctiption={
              "Benefit from the same high-quality curriculum and experienced instructors RGYCSP."
            }
          />

          <OnlineEduCard
            icon={<FaIcons.FaBook size={60} color="#fff" />}
            title={"Interactive Learning:"}
            desctiption={
              "Participate in online discussions, forums, and live Q&A sessions to connect with instructors."
            }
          />

          <OnlineEduCard
            icon={<FaIcons.FaSuperpowers size={60} color="#fff" />}
            title={"Multiple Courses:"}
            desctiption={
              "Choose from a variety of courses covering essential computer applications and relevant certifications."
            }
          />
        </div>
        <div className="image w-[100%] lg:w-[50%] md:p-10">
          <img
            className="w-full"
            src={onlineEducationImage}
            alt="Online Education Image"
          />
        </div>
      </div>
      <div className="buttons flex items-center justify-center gap-5">
        <Button btnText={"Read More"} btnLink={"#"} />
        <Button btnText={"Enroll Now"} btnLink={"#"} />
      </div>
    </section>
  );
};

export default OnlineEducation;
