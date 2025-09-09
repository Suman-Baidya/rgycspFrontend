

const OnlineEduCard = ({ icon, title, desctiption }) => {
  return (
    <div className="bg-white drop-shadow-xl hover:shadow-2xl border-b-4 border-r-4 hover:border-white p-4 flex items-center justify-start gap-4 transition duration-200 ease-in-out">
      <div className="icon bg-blue-950 p-4 rounded-2xl">{icon}</div>
      <div className="flex flex-col items-start justify-between md:gap-1">
        <h3 className="text-2xl font-bold">{title}</h3>
        <p className="leading-tight font-semibold">{desctiption}</p>
      </div>
    </div>
  );
};

export default OnlineEduCard;
