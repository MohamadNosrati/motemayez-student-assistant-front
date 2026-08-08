import { CIcons } from "../../lib/config/chatIcons";
import CMarkdownViewer from "./MarkDownViewer";

export default function AssistantMessage({ text, isLoading }:any) {
    return (
        <div className="flex items-end gap-[12px]">
            <div className="w-[48px] h-[48px] min-w-[48px] rounded-full flex items-center justify-center border border-solid border-[#E2D8F9] sticky bottom-0 right-0">
                <CIcons.BotMessageCircle />
            </div>

            <div className="text-[15px] font-normal leading-loose text-[#404040] pb-[2px] grow">
                <CMarkdownViewer text={text} />

                {isLoading && text.length === 0 && (
                    <div className="flex items-start pb-[8px]">
                        <div className="flex items-center gap-[6px]">
                            <div className="w-[9px] h-[9px] bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: "0s" }} />
                            <div className="w-[9px] h-[9px] bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "0.15s" }} />
                            <div className="w-[9px] h-[9px] bg-purple-300 rounded-full animate-bounce" style={{ animationDelay: "0.3s" }} />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}


