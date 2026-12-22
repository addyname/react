import { RiPokerHeartsFill } from "@remixicon/react";

const Team = () => {
  return (
    <div className="team bg-gray-300 px-[15px] py-[50px] md:py-[80px] w-full flex justify-center">
      <div className=" w-full max-w-[1280px] flex justify-center gap-[10px] flex-wrap sm:flex-nowrap">
        <div className="h-screen bg-amber-900 w-[390px] md:w-1/3 relative">
          <div className="absolute top-[10px] right-[10px]">
            <RiPokerHeartsFill color="#fff" />
          </div>
          <div className=""></div>
          <div className=""></div>
          <div className=""></div>
          <div className=""></div>
        </div>
      </div>
    </div>
  );
};

export default Team;
