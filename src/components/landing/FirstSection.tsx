import { getOrbitGallery } from "../../lib/config/helpers";
import IconsElem from "../../lib/config/icons";
import ShinyButton from "./ShinyButton";


export default function FirstSection({ containerRef, scrollProgress, myTheme, mousePos, setMousePos }:any) {
    return (
        <div className="w-full flex items-center grow relative z-[30]"
            style={{
                opacity: scrollProgress < 0.7 ? 1 : 0,
                pointerEvents: scrollProgress < 0.7 ? "auto" : "none",
            }}
        >
            <div className="w-[89%] max-w-[1200px] mx-auto grid grid-cols-12 items-center gap-[27px] md:gap-[32px]" ref={containerRef}
                onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = (e.clientX - rect.left - rect.width / 2) / 25;
                    const y = (e.clientY - rect.top - rect.height / 2) / 25;
                    setMousePos({ x, y });
                }}
            >
                <div className="col-span-12 md:col-span-9 mb-[32px] md:mb-0" style={{ transform: `translateX(${scrollProgress * 500}px)`, opacity: 1 - scrollProgress, transition: "transform .08s linear", willChange: "transform, opacity" }}>
                    <div className="relative">
                        <span className="flex items-center justify-center absolute top-[-33px] right-[88px] animate-[blink_4s_ease-in-out_infinite]">{IconsElem.s10}</span>
                        <span className="flex items-center justify-center absolute bottom-[40px] left-[108px] animate-[blink2_5.5s_ease-in-out_infinite]">{IconsElem.s11}</span>
                        <p className="mb-[5px] flex flex-wrap gap-[4px] text-[24px] justify-center md:justify-start md:text-[48px] font-bold leading-normal bg-gradient-to-r from-[#4250DB] to-[#7C7BE2] bg-clip-text text-transparent">
                            دستیــــار
                            <span className={`${myTheme === "light" ? "text-[#404040]" : "text-[#FFFFFF]"}`}> هــوشــمند </span>
                             دانــش‌آمــوز
                        </p>
                        <p className={`mb-[33px] text-[16px] md:text-[20px] text-center md:text-start font-normal ${myTheme === "light" ? "text-[#404040]" : "text-[#FFFFFF]"} leading-normal`}>ســوالات درســی خود را در لحـظه از هـوش مصـنوعی بپـرســید!</p>

                        <ShinyButton myTheme={myTheme} />
                    </div>
                </div>

                <div
                    className="col-span-12 md:col-span-3 relative flex items-center justify-center md:justify-end"
                    style={{
                        transform: `translateX(-${scrollProgress * 400}px)`,
                        opacity: 1 - scrollProgress,
                        transition: "transform .08s linear",
                        willChange: "transform, opacity",
                    }}
                >
                    <div className="relative">
                        <div>
                            {getOrbitGallery(myTheme).map((box) => (
                                <div
                                    key={box.id}
                                    className={`absolute ${box.position} ${box.styles} transition-all duration-700 ease-out group`}
                                    style={{
                                        transform: `translate(${mousePos.x * box.parallax}px, ${mousePos.y * box.parallax}px) rotateX(${mousePos.y * 0.1}deg) rotateY(${mousePos.x * -0.1}deg)`,
                                        animationDelay: box.delay,
                                    }}
                                >
                                    <img src={box.src} className={`absolute ${box.animation} object-contain w-full h-full`} alt="" />
                                </div>
                            ))}
                        </div>

                        {myTheme === "light" ? <img src="https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mq1x93s6-4w6.png" alt="" className="relative left-0 md:left-[-21px] z-[10] w-full h-auto max-h-[215px] md:md:max-h-[initial]" /> : <img src="https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mq1x93s5-714.png" alt="" className="relative left-0 md:left-[-21px] z-[10] w-full h-auto max-h-[215px] md:md:max-h-[initial]" />}
                    </div>
                </div>
            </div>
        </div>
    )
}
