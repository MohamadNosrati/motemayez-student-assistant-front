import { getBotName } from "../../lib/config/chatHelpers";
import { lessonBots } from "../../lib/constants/prompt";

export default function ChatCourses({ currentBot, handleBotChange }: any) {
  return (
    <div className="w-full max-w-[815px] mx-auto">
      <p className="text-[#404040] font-normal text-[16px] leading-loose mb-[8px]">
        دروس
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        {lessonBots.map((val, i) => (
          <button
            key={val.rand_id}
            onClick={() => handleBotChange(val)}
            className={`flex items-center justify-between min-w-[150px] h-[70px] overflow-hidden border border-solid p-[8px] rounded-[16px] bg-[linear-gradient(270deg,rgba(174,139,243,0)_59.67%,rgba(174,139,243,0.11)_100%)] cursor-pointer hover:border-[#706FCB] transition-colors duration-300 ease-in-out ${currentBot.rand_id === val.rand_id ? "border-[#706FCB]" : "border-[#AE8BF31A]"}`}
          >
            <span className="grow text-[#404040] text-[12px] font-normal leading-normal text-start">
              {getBotName(val.name)}
            </span>
            <img
              src={val.imgSrc}
              className={`${val.imageStyle} object-contain`}
              alt=""
            />
          </button>
        ))}
      </div>
    </div>
  );
}
