import { useEffect, useState } from "react";
import { CModal } from "./CModal";
import { lessonBots } from "../../lib/constants/prompt";
import { getBotName } from "../../lib/config/chatHelpers";

export default function CourseBotSelectionModal({ showModal, setShowModal, handleBotChange, currentBot, setCurrentMessages }:any) {
    const [courseBotSelected, setCourseBotSelected] = useState<any>(null);
    useEffect(() => {
        return () => setCourseBotSelected(null);
    }, [showModal]);

    return (
        <CModal open={showModal} onClose={() => { setShowModal(false); }} maxw="768px" className="bg-[#FFFFFF] rounded-[22px] shadow-[0px_1px_3px_1px_#00000026,0px_1px_2px_0px_#0000004D] overflow-hidden">
            <div className="overflow-auto p-[32px]">
                <div className="w-full max-w-[815px]">
                    <p className="text-[#404040] font-medium text-[16px] leading-[24px] mb-[4px]">تغییر دستیار</p>
                    <p className="text-[#7F7F7F] font-normal text-[12px] leading-[16px] mb-[24px]">با تغییر دستیار، یک گفتگوی جدید برای درس انتخاب‌شده ایجاد می‌شود.</p>
                    <div className="flex flex-wrap justify-center gap-4">
                        {lessonBots.map((val, i) => (
                            <button key={val.rand_id}
                                onClick={() => setCourseBotSelected(val)}
                                className={`flex items-center justify-between w-full sm:w-auto min-w-[164px] h-[70px] overflow-hidden border border-solid p-[8px] rounded-[16px] bg-[linear-gradient(270deg,rgba(174,139,243,0)_59.67%,rgba(174,139,243,0.11)_100%)] cursor-pointer hover:border-[#706FCB] transition-colors duration-300 ease-in-out ${courseBotSelected?.rand_id === val.rand_id ? "border-[#706FCB]" : "border-[#AE8BF31A]"}`}>
                                <span className="grow text-[#404040] text-[12px] font-normal leading-normal text-start">{getBotName(val.name)}</span>
                                <img src={val.imgSrc} className={`${val.imageStyle} object-contain`} alt="" />
                            </button>
                        ))}
                    </div>

                    <button className="bg-[#7C7BE2] mt-[24px] rounded-[8px] border-0 border-none min-h-[44px] w-full flex items-center justify-center text-[#FBFBFF] font-medium text-[14px] leading-[20px] outline-none hover:bg-[#706FCB] disabled:bg-[#4250DB4D] disabled:cursor-not-allowed disabled:hover:bg-[#4250DB4D] transition-colors duration-200 cursor-pointer"
                        disabled={!courseBotSelected}
                        onClick={() => {
                            handleBotChange(courseBotSelected);
                            setCurrentMessages([
                                {
                                    "bot_rand_id": "welcome-msg",
                                    "session_id": "welcome-msg",
                                    "message": {
                                        "type": "AIMessageChunk",
                                        "data": {
                                            "content": ` من «دستیار ${getBotName(courseBotSelected.name)}» هستم؛ از کجا شروع کنیم؟`,
                                            "additional_kwargs": {},
                                            "response_metadata": {
                                                "finish_reason": "stop"
                                            },
                                            "type": "AIMessageChunk",
                                            "name": null,
                                            "id": "run-welcome-msg",
                                            "example": false,
                                            "tool_calls": [],
                                            "invalid_tool_calls": [],
                                            "usage_metadata": {},
                                            "tool_call_chunks": []
                                        }
                                    }
                                }
                            ]);
                            setShowModal(false);
                        }}>
                        شروع گفتگوی جدید
                    </button>
                </div>
            </div>
        </CModal>
    )
}


