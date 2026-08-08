import { getBotName } from "../../lib/config/chatHelpers";
import { CIcons } from "../../lib/config/chatIcons";
import AssistantMessage from "./AssistantMessage";
import { HumanMessage } from "./HumanMessage";

export default function ChatMessages({ currentMessages, currentBot, containerRef, inputValue, setInputValue, sendMessage, isLoading, inputRef, setShowCourseBotSelectionModal } :any) {
    return (
        <div className="w-full h-full py-[16px] flex flex-col mx-auto">
            <div className="flex items-center mb-[32px] ps-[24px]">
                <div className="flex items-center gap-[6px] cursor-pointer" onClick={() => { setShowCourseBotSelectionModal(true) }}>
                    <p className="relative z-[10] text-start text-[24px] font-bold leading-normal bg-gradient-to-r from-[#AE8BF3] to-[#7C7BE2] bg-clip-text text-transparent">
                        {getBotName(currentBot.name)}
                    </p>
                    <sapn className="relative top-[1px] z-[10] border-0 outline-0 bg-transparent flex items-center justify-center">
                        <CIcons.ChevronDown />
                    </sapn>
                </div>
            </div>


            <div className="flex-1 overflow-y-auto relative px-[24px]" ref={containerRef}>
                <div className="flex flex-col gap-[24px] max-w-[1440px] mx-auto pb-[24px]">
                    {currentMessages?.map((msg:any, idx:number) => (
                        <div key={idx}>
                            {msg.message.type === "human" ?
                                (<HumanMessage text={msg?.message?.data?.content} />) : (
                                    <AssistantMessage text={msg?.message?.data?.content} isLoading={isLoading} />)}
                        </div>
                    ))}
                </div>
            </div>


            <div className="w-full max-w-[860px] mx-auto px-[24px] pt-[8px]">
                <div className="bg-[#F6F7FF] border border-solid border-[#FFFFFF] rounded-[24px] p-[16px]">
                    <div className="relative rounded-[16px] p-[1px] bg-[linear-gradient(180deg,rgba(66,80,219,0)_0%,rgba(66,80,219,0.38)_100%)]">
                        <div className="bg-[#FFFFFFB2] rounded-[16px] overflow-hidden relative">
                            <textarea
                                className="w-full h-full resize-none !focus:border-none !focus:outline-none !focus:ring-0 !focus-visible:outline-none !focus-visible:ring-0 !bg-[#FFFFFFB2] !ps-[48px] !pe-[60px] !pb-[8px] !pt-[14px] !ring-0 !border-0 !outline-0 !border-none !outline-none min-h-[58px] max-h-[58px] flex items-start justify-start placeholder:text-[#939393] placeholder:text-[16px] placeholder:font-normal text-[#404040] font-normal !text-[16px] leading-loose"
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

                            <div>
                                <button className="flex items-center justify-center rounded-full w-[32px] min-w-[32px] h-[32px] absolute top-0 bottom-0 my-auto right-[8px] cursor-not-allowed">
                                    <CIcons.AddIcon />
                                </button>
                                <button className="flex items-center justify-center rounded-full absolute top-0 bottom-0 my-auto left-[16px] w-[42px] min-w-[42px] h-[42px] bg-[#7C7BE2] transition-colors duration-200 hover:bg-[#706FCB] disabled:bg-[#4250DB4D] disabled:cursor-not-allowed disabled:hover:bg-[#4250DB4D]"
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
