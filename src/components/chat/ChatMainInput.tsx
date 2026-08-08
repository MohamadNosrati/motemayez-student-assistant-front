import { getBotName } from "../../lib/config/chatHelpers";
import { CIcons } from "../../lib/config/chatIcons";
import CTooltip from "./CTooltip";

export default function ChatMainInput({ currentBot, sendMessage, inputValue, setInputValue, inputRef }:any) {
    const actionItems = [
        {
            title: "ایجاد عکس",
            icon: CIcons.Image,
        },
        {
            title: "ایده پردازی",
            icon: CIcons.Idea,
        },
        {
            title: "برنامه ریزی",
            icon: CIcons.Planning,
        },
    ];

    return (
        <div className="w-full max-w-[815px] mb-[8px] mx-auto">
            <div>
                <p className="mb-[12px] text-center text-[24px] font-bold leading-normal bg-gradient-to-r  from-[#AE8BF3] to-[#7C7BE2] bg-clip-text text-transparent">
                    دستیار {getBotName(currentBot?.name)}
                </p>
                <p className="text-[#888ECA] leading-normal text-[16px] font-normal mb-[12px] text-center">آموزش مفاهیم، حل تمرین و آمادگی آزمون</p>
            </div>

            <div className="bg-[#F6F7FF] border border-solid border-[#FFFFFF] rounded-[24px] p-[16px]">
                <div className="relative rounded-[16px] p-[1px] bg-[linear-gradient(180deg,rgba(66,80,219,0)_0%,rgba(66,80,219,0.38)_100%)]">
                    <div className="bg-[#FFFFFFB2] rounded-[16px] overflow-hidden relative flex flex-col">
                        <textarea
                            className="w-full h-full resize-none !focus:border-none !focus:outline-none !focus:ring-0 !focus-visible:border-none !focus-visible:outline-none !focus-visible:ring-0 !bg-[#FFFFFFB2] !px-[16px] !pt-[8px] !pb-[0px] !ring-0 !border-0 !outline-0 !border-none !outline-none min-h-[120px] flex items-start justify-start placeholder:text-[#939393] placeholder:text-[16px] placeholder:font-normal text-[#404040] font-normal !text-[16px] leading-loose"
                            placeholder="از دستیارت بپرس..."
                            value={inputValue} onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter" && !e.shiftKey) {
                                    e.preventDefault();
                                    sendMessage();
                                }
                            }}
                            ref={inputRef}
                        />

                        <div className="flex items-end justify-between px-[16px] pb-[8px] bg-[#FFFFFFB2]">
                            <div className="flex gap-[8px]">
                                {actionItems?.map(({ title, icon: Icon }) => (
                                    <CTooltip key={title} content={'به‌زودی'} placement='top'>
                                        <button className="flex items-center justify-center gap-[4px] min-h-[28px] border border-solid border-[#EDEDED] bg-[#F9F9F9] rounded-[50px] px-[6px] text-[#939393] text-[10px] font-normal leading-normal cursor-not-allowed">
                                            {title}
                                            <span className="flex items-center justify-center"><Icon /></span>
                                        </button>
                                    </CTooltip>
                                ))}
                            </div>

                            <div className="flex items-center gap-[4px]">
                                <CTooltip content={'به‌زودی'} placement='top'>
                                    <button className={`flex items-center justify-center rounded-full bg-transparent transition-colors duration-200 cursor-not-allowed`} disabled={true}>
                                        <CIcons.Attachment />
                                    </button>
                                </CTooltip>
                                <button className="flex items-center justify-center rounded-full w-[42px] min-w-[42px] h-[42px] bg-[#7C7BE2] transition-colors duration-200 hover:bg-[#706FCB] disabled:bg-[#4250DB4D] disabled:cursor-not-allowed disabled:hover:bg-[#4250DB4D]"
                                    onClick={sendMessage} disabled={!inputValue.trim()}>
                                    <CIcons.Send />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}