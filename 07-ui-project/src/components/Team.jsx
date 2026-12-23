import {
  RiPokerHeartsFill,
  RiYoutubeFill,
  RiLinkedinFill,
  RiInstagramFill,
} from "@remixicon/react";
import {teamData} from "../data/TeamData";

const Team = () => {
  return (
    <div className="team bg-gray-100 px-[15px] py-[50px] md:py-[80px] w-full flex justify-center">
      <div className=" w-full max-w-[1280px] flex justify-center gap-[10px] flex-wrap md:flex-nowrap">
    
  {teamData.map(function(props, idx){
    
    return (
        
         <div key={idx} className="bg-white shadow-md rounded-[6px] w-[390px] md:w-1/3 relative px-[20px] md:px-[30px] py-[40px] flex flex-col gap-[30px] items-center">
          
            <RiPokerHeartsFill className="absolute top-[10px] right-[10px]" color="#000" size={18} />
          

          <div className="text-center">
            <img
              className="m-auto rounded-full w-[100px] h-[100px] object-cover"
              src={props.image}
              alt="cat"
            ></img>
            <h4>{props.name}</h4>
            <p>{props.position}</p>
          </div>

          <div className="text-center">
            <p>{props.info}</p>
          </div>

          <div className="text-center">
            <a className={`bg-green-600 shadow-lg hover:bg-linear-to-t from-green-600 to-green-400 ${props.btncolor} px-[25px] py-[6px] rounded-[20px]`}
              href="#">
              {props.button}
            </a>
          </div>

          <div className="flex gap-[10px] justify-between w-full">
            <div className="flex flex-col items-center gap-[6px]">
              <a href="#" target="_blank">
                <RiYoutubeFill
                  size={35}
                  color="#fff"
                  className="bg-linear-to-t from-[#489ddf] to-[#4176c7] rounded-full p-[6px]"
                />
              </a>
              <p>{props.youtubefollow}</p>
              <p>Followers</p>
            </div>

            <div className="flex flex-col items-center gap-[6px]">
              <a href="#" target="_blank">
                <RiLinkedinFill
                  size={35}
                  color="#fff"
                  className="bg-linear-to-t from-[#489ddf] to-[#4176c7] rounded-full p-[6px]"
                />
              </a>
              <p>{props.linkedinfollow}</p>
              <p>Followers</p>
            </div>

            <div className="flex flex-col items-center gap-[6px]">
              <a href="#" target="_blank">
                <RiInstagramFill
                  size={35}
                  color="#fff"
                  className="bg-linear-to-t from-[#489ddf] to-[#4176c7] rounded-full p-[6px]"
                />
              </a>
              <p>{props.instafollow}</p>
              <p>Followers</p>
            </div>
            
          </div>
        </div>

        
    )
  })}

       

  
        

      </div>
    </div>
  );
};

export default Team;
