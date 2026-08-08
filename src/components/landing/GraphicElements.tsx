import IconsElem from "../../lib/config/icons";


export default function GraphicElements({ myTheme, handleToggleScroll, isSecondSection, scrollProgress }:any) {
  return (
        <div>
            <span className="absolute left-0 top-[94px] flex items-center justify-center z-0 opacity-[0.33]">{IconsElem.s1}</span>
            <span className="absolute  right-[44px] top-[0px] flex items-center justify-center z-[2] opacity-[0.33]">{IconsElem.s2}</span>
            <span className="absolute bottom-0 left-0 top-[-175px] m-auto flex items-center justify-center z-[5] -scale-x-100">{myTheme === "light" ? IconsElem.sl3 : IconsElem.s3}</span>
            <span className="absolute bottom-0 right-0 top-[-175px] m-auto flex items-center justify-center z-[5]">{myTheme === "light" ? IconsElem.sl4 : IconsElem.s4}</span>
            <span className="absolute left-0 right-[159px] top-[18px] m-auto flex items-center justify-center z-[5] animate-[blink3_6.5s_ease-in-out_infinite]">{IconsElem.s5}</span>
            <span className="absolute left-0 right-[94px] top-[13px] m-auto flex items-center justify-center z-[5] animate-[blink_4s_ease-in-out_infinite]">{IconsElem.s6}</span>
            <span className="absolute left-0 right-0 top-0 m-auto flex items-center justify-center z-[1]">{myTheme === "light" ? IconsElem.sl7 : IconsElem.s7}</span>
            <span className="absolute left-0 right-0 bottom-[26px] text-center m-auto flex items-center justify-center z-[60] animate-[floatDown_2.8s_cubic-bezier(0.4,0,0.2,1)_infinite]">
                <div onClick={handleToggleScroll} className={`transition-all duration-500 ${isSecondSection ? "rotate-180" : "rotate-0"} cursor-pointer`}>{myTheme === "light" ? IconsElem.sl8 : IconsElem.s8}</div>
            </span>
            <span className="absolute bottom-[-880px] right-0 left-0 m-auto flex items-center justify-center z-0 text-center overflow-hidden"
                style={{
                    transform: `translateY(${scrollProgress * 200}px)`,
                    opacity: 1 - scrollProgress,
                    transition: "transform .08s linear",
                }}
            >
                {myTheme === "light" ? <img src="https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mq3m7p70-g1.png" className="w-[3536px] h-[1374px] object-cover mx-auto" alt="" /> : <img src="https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mq1x93rk-3nt.png" className="w-[2014px] h-[1635px] object-contain mx-auto relative top-[-110px] md:top-0" alt="" />}
            </span>
            <span className="absolute bottom-0 right-0 left-0 m-auto flex items-center justify-center z-0 text-center overflow-hidden"
                style={{
                    opacity: Math.max(0, (scrollProgress - 0.7) / 0.3),
                    transition: "all .3s ease",
                }}
            >
                {myTheme === "light" ? <img src="https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mq3m7p6r-1a9.png" className="w-[1825px] h-[537px] object-cover mx-auto" alt="" /> : <img src="https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mq3m7p6a-2e7.png" className="w-full h-[562px] object-cover mx-auto opacity-[0.66]" alt="" />}
            </span>
        </div>
  )
}
