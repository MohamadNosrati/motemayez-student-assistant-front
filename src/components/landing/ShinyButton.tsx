import IconsElem from "../../lib/config/icons";


const isLogin = false;
const serviceId =  "1233254353";

export default function ShinyButton({ myTheme, txt = 'شــروع کنید' }:any) {
    const handleLogin = () => {
        // href="https://chatbot.edus.ir/core-api/v1/data-provider/g/medu-chat-bot--sso--goto--myedus/chatbot.edus.ir"
        // window.location.href = `https://${DC.service.id}/core-api/v1/data-provider/g/student-assistant--sso--goto--myedus/${DC.service.id}`
        window.location.href = `https://${serviceId}/core-api/v1/data-provider/g/student-assistant--sso--goto--myedus/${serviceId}`
    }

    // if (DC?.user?.isLogin) {
      if (isLogin) {
        return myTheme === "light" ? (
            <></>
            // <Link to="/chat" className={`flex justify-center items-center relative outline-0 overflow-hidden cursor-pointer outline-offset-4 w-[181px] mx-auto md:ms-0 h-[44px] md:h-[52px] border border-solid border-[#7475E1] rounded-full text-white active:translate-y-[1px] group bg-[#7475E10D] hover:bg-[#7475e12b] transition-colors duration-300`}>
            //     <span className={`relative z-10 text-[14px] ${myTheme === "light" ? "text-[#7475E1]" : "text-[#FFFFFF]"}  font-semibold leading-[28px] flex items-center justify-center gap-[12px]`}>
            //         داشبورد
            //     {IconsElem.s14}
            //     </span>
            // </Link>
        ) : (
                  <></>
                // <Link to="/chat" className={`flex justify-center items-center shiny-cta isolate relative outline-0 overflow-hidden cursor-pointer outline-offset-4 w-[181px] mx-auto md:ms-0 h-[44px] md:h-[52px] border border-solid border-transparent rounded-full text-white active:translate-y-[1px] group ${myTheme === "light" ? "shiny-cta-light !border-[#7475e146]" : ""}`}>
                //     <div className={`absolute z-[9] top-[-1px] left-[-1px] right-[-1px] bottom-[-1px] group-hover:bg-[#7475E146] w-full h-full transition-all duration-300 ease-in-out`}></div>
                //     <div className={`absolute z-[8] top-0 left-0 right-0 bottom-0 w-full h-full border border-solid border-[#7475E130]`}></div>
                //     <span className={`relative z-10 text-[14px] ${myTheme === "light" ? "text-[#7475E1]" : "text-[#FFFFFF]"}  font-semibold leading-[28px] flex items-center justify-center gap-[12px]`}>
                //         داشبورد
                // {IconsElem.s14}
                //     </span>
                // </Link>
            );
    } else {
        return myTheme === "light" ? (
            <button onClick={handleLogin} className={`flex justify-center items-center relative outline-0 overflow-hidden cursor-pointer outline-offset-4 w-[181px] mx-auto md:ms-0 h-[44px] md:h-[52px] border border-solid border-[#7475E1] rounded-full text-white active:translate-y-[1px] group bg-[#7475E10D] hover:bg-[#7475e12b] transition-colors duration-300`}>
                <span className={`relative z-10 text-[14px] ${myTheme === "light" ? "text-[#7475E1]" : "text-[#FFFFFF]"}  font-semibold leading-[28px] flex items-center justify-center gap-[12px]`}>
                    {txt}
                    {IconsElem.s14}
                </span>
            </button>
        ) : (
                <button onClick={handleLogin} className={`flex justify-center items-center shiny-cta isolate relative outline-0 overflow-hidden cursor-pointer outline-offset-4 w-[181px] mx-auto md:ms-0 h-[44px] md:h-[52px] border border-solid border-transparent rounded-full text-white active:translate-y-[1px] group ${myTheme === "light" ? "shiny-cta-light !border-[#7475e146]" : ""}`}>
                    <div className={`absolute z-[9] top-[-1px] left-[-1px] right-[-1px] bottom-[-1px] group-hover:bg-[#7475E146] w-full h-full transition-all duration-300 ease-in-out`}></div>
                    <div className={`absolute z-[8] top-0 left-0 right-0 bottom-0 w-full h-full border border-solid border-[#7475E130]`}></div>
                    <span className={`relative z-10 text-[14px] ${myTheme === "light" ? "text-[#7475E1]" : "text-[#FFFFFF]"}  font-semibold leading-[28px] flex items-center justify-center gap-[12px]`}>
                        {txt}
                        {IconsElem?.s14}
                    </span>
                </button>
            );
    }
}
