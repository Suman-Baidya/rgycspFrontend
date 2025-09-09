import Button from "../button/Button";
import siteData from "/siteData.json";

const GaleryForHomePage = () => {
  const { galeryImages } = siteData;
  return (
    <section className="flex flex-col gap-5 items-center justify-between py-2 px-5 sm:px-10 lg:px-20 mt-20 mb-20">
      <h2 className="text-3xl md:text-5xl text-center font-bold leading-tight">
        Photo Gallery
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="column-1 grid gap-4">
          <div className="overflow-hidden rounded-lg hover:shadow-lg">
            <img
              className="h-auto max-w-full rounded-lg object-cover transform hover:scale-105 transition-transform duration-300"
              src={galeryImages[0]}
              alt=""
            />
          </div>
          <div className="overflow-hidden rounded-lg hover:shadow-lg">
            <img
              className="h-auto max-w-full rounded-lg object-cover transform hover:scale-105 transition-transform duration-300"
              src={galeryImages[1]}
              alt=""
            />
          </div>
        </div>

        <div className="column-2 grid gap-4">
          <div className="overflow-hidden rounded-lg hover:shadow-lg">
            <img
              className="h-auto max-w-full rounded-lg object-cover transform hover:scale-105 transition-transform duration-300"
              src={galeryImages[3]}
              alt=""
            />
          </div>
          <div className="overflow-hidden rounded-lg hover:shadow-lg">
            <img
              className="h-auto max-w-full rounded-lg object-cover transform hover:scale-105 transition-transform duration-300"
              src={galeryImages[2]}
              alt=""
            />
          </div>
        </div>
        <div className="column-3 grid gap-4">
          <div className="overflow-hidden rounded-lg hover:shadow-lg">
            <img
              className="h-auto max-w-full rounded-lg object-cover transform hover:scale-105 transition-transform duration-300"
              src={galeryImages[4]}
              alt=""
            />
          </div>
          <div className="overflow-hidden rounded-lg hover:shadow-lg">
            <img
              className="h-auto max-w-full rounded-lg object-cover transform hover:scale-105 transition-transform duration-300"
              src={galeryImages[5]}
              alt=""
            />
          </div>
        </div>
        <div className="column-4 grid gap-4">
          <div className="overflow-hidden rounded-lg hover:shadow-lg">
            <img
              className="h-auto max-w-full rounded-lg object-cover transform hover:scale-105 transition-transform duration-300"
              src={galeryImages[7]}
              alt=""
            />
          </div>
          <div className="overflow-hidden rounded-lg hover:shadow-lg">
            <img
              className="h-auto max-w-full rounded-lg object-cover transform hover:scale-105 transition-transform duration-300"
              src={galeryImages[6]}
              alt=""
            />
          </div>
        </div>
      </div>
      <div className="mt-10">
        <Button btnText={"View All Images"} btnLink={"/gallery"} />
      </div>
    </section>
  );
};

export default GaleryForHomePage;
