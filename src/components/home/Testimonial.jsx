import siteData from '/siteData.json';


const testimonialCards = ({ profileImage, studentName, courseName, description}) => {
    return (
        <figure class="relative rounded-2xl bg-white p-6 shadow-xl shadow-slate-900/10">
          <svg
            aria-hidden="true"
            width="105"
            height="78"
            class="absolute top-6 left-6 fill-slate-100"
          >
            <path d="M25.086 77.292c-4.821 0-9.115-1.205-12.882-3.616-3.767-2.561-6.78-6.102-9.04-10.622C1.054 58.534 0 53.411 0 47.686c0-5.273.904-10.396 2.712-15.368 1.959-4.972 4.746-9.567 8.362-13.786a59.042 59.042 0 0 1 12.43-11.3C28.325 3.917 33.599 1.507 39.324 0l11.074 13.786c-6.479 2.561-11.677 5.951-15.594 10.17-3.767 4.219-5.65 7.835-5.65 10.848 0 1.356.377 2.863 1.13 4.52.904 1.507 2.637 3.089 5.198 4.746 3.767 2.41 6.328 4.972 7.684 7.684 1.507 2.561 2.26 5.5 2.26 8.814 0 5.123-1.959 9.19-5.876 12.204-3.767 3.013-8.588 4.52-14.464 4.52Zm54.24 0c-4.821 0-9.115-1.205-12.882-3.616-3.767-2.561-6.78-6.102-9.04-10.622-2.11-4.52-3.164-9.643-3.164-15.368 0-5.273.904-10.396 2.712-15.368 1.959-4.972 4.746-9.567 8.362-13.786a59.042 59.042 0 0 1 12.43-11.3C82.565 3.917 87.839 1.507 93.564 0l11.074 13.786c-6.479 2.561-11.677 5.951-15.594 10.17-3.767 4.219-5.65 7.835-5.65 10.848 0 1.356.377 2.863 1.13 4.52.904 1.507 2.637 3.089 5.198 4.746 3.767 2.41 6.328 4.972 7.684 7.684 1.507 2.561 2.26 5.5 2.26 8.814 0 5.123-1.959 9.19-5.876 12.204-3.767 3.013-8.588 4.52-14.464 4.52Z"></path>
          </svg>
          <blockquote className="relative">
            <p className="text-lg tracking-tight text-slate-900">
              {description}
            </p>
          </blockquote>
          <figcaption className="relative mt-6 flex items-center justify-between border-t border-slate-100 pt-2">
            <div>
              <div className="font-display font-bold text-xl text-slate-900">
                {studentName}
              </div>
              <div className="mt-1 text-sm text-slate-500">{courseName}</div>
            </div>
            <div className="overflow-hidden rounded-full bg-slate-50">
                <img src={profileImage} alt="profileImage" className="h-20 w-20 object-cover" />
            </div>
          </figcaption>
        </figure>
    );
}




const Testimonial = () => {
    const { images } = siteData;
    const maleAvatar = images["maleAvatar-1"] || "";
    const femaleAvatar1 = images["femaleAvatar-1"] || "";
    const femaleAvatar2 = images["femaleAvatar-2"] || "";
  return (
    <section className="flex flex-col gap-5 items-center justify-between py-2 px-5 sm:px-10 lg:px-20 mt-20 mb-20">
      <h2 className="text-3xl md:text-5xl text-center font-bold leading-tight">
        What Our Students Say
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10 w-full">
        {testimonialCards({ profileImage: femaleAvatar1, studentName: "Ankita Chatterjee", courseName: "Web Development", description: "RGYCSP gave me the perfect start. From HTML basics to advanced React, I learned everything step by step. Today, I am confident to build full websites on my own." })}
        {testimonialCards({ profileImage: maleAvatar, studentName: "Soumen Ghosh", courseName: "Accounting", description: "The accounting course was very practical. I understood GST filing, payroll, and business reports clearly. This training has already helped me in my family business." })}
        {testimonialCards({ profileImage: femaleAvatar2, studentName: "Priyanka Saha", courseName: "Digital Marketing", description: "The digital marketing course opened new opportunities for me. I can now run ad campaigns, manage social media, and help businesses grow online." })}
      </div>
    </section>
  );
};

export default Testimonial;
