
import IconsElem from '../../lib/config/icons'
import TypeWriter from './TypeWriter'

export default function MainHeader({ myTheme, toggleTheme }:any) {
    return (
        <div className="w-[89%] max-w-[1200px] mx-auto">
            <div className={`w-full rounded-full p-[1px] overflow-hidden rounded-full border ${myTheme === "light" ? "border-solid border-[#4250DB]" : "border-transparent shadow-[0px_4px_6px_-1px_#12121714] bg-[linear-gradient(#01030F,#01030F),linear-gradient(180deg,rgba(66,80,219,0.5)_0%,rgba(66,80,219,0)_100%)] [background-origin:border-box] [background-clip:padding-box,border-box]"}`}>
                <div className={`relative z-[41] flex items-center justify-between gap-[9px] w-full h-[54px] overflow-hidden rounded-full py-[15px] px-[16px] md:px-[35px] ${myTheme === "light" ? "text-[#404040]" : "text-[#FFFFFF]"} font-medium leading-none text-[14px] md:text-[16px]`}>
                    <div className="flex items-center gap-[4px]">
                        <span className="flex items-center justify-center shrink-0 min-w-[15px]">{IconsElem.s9}</span>
                        <TypeWriter texts={["دستیار دانش‌آموز", "دستیار هوش مصنوعی"]} typingSpeed={100} deletingSpeed={50} pauseTime={2000} className="text-primary" />
                    </div>
                    <div>
                        <button onClick={toggleTheme}
                            className={`outline-0 group ${myTheme === "light" ? "bg-[#7475E10D]" : "bg-[#7475E136]"} border border-solid border-[#7475E136] hover:bg-[#7475E156] hover:border-[#7475E156] rounded-full flex items-center justify-center w-[40px] h-[40px] rounded-full cursor-pointer transition-all duration-300 ease-in-out`}>
                            <span className="flex items-center justify-center transition-transform duration-500 group-hover:rotate-[360deg]">{myTheme === "light" ? IconsElem.s12 : IconsElem.s13}</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
