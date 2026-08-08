export const profileSetupGrades = [
    { value: 1, label: "اول ابتدایی" },
    { value: 2, label: "دوم ابتدایی" },
    { value: 3, label: "سوم ابتدایی" },
    { value: 4, label: "چهارم ابتدایی" },
    { value: 5, label: "پنجم ابتدایی" },
    { value: 6, label: "ششم ابتدایی" },

    { value: 7, label: "هفتم" },
    { value: 8, label: "هشتم" },
    { value: 9, label: "نهم" },

    { value: 10, label: "دهم" },
    { value: 11, label: "یازدهم" },
    { value: 12, label: "دوازدهم" },
];

export const profileSetuproles = [
    { value: 1, label: "ریاضی فیزیک" },
    { value: 2, label: "علوم تجربی" },
    { value: 3, label: "علوم انسانی" },
    { value: 4, label: "علوم و معارف اسلامی" },
    { value: 5, label: "فنی و حرفه‌ای" },
    { value: 6, label: "کاردانش" },
];

export const profileSetupAvatars = {
    girl: {
        primary: "https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mqywd92f-685.png",
        middle: "https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mqywdy38-73e.png",
        high: "https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mqywkcmk-539.png",
    },
    boy: {
        primary: "https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mqyweesy-1mi.png",
        middle: "https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mqywey91-nq.png",
        high: "https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mqywfu0k-2wv.png",
    },
};

export const getGradeLabel = (value:number) => {
    return profileSetupGrades.find(item => item.value === value)?.label ?? "";
};

export const getRoleLabel = (value:number) => {
    return profileSetuproles.find(item => item.value === value)?.label ?? "";
};

// **********************************
export const historyGroups = [
    {
        title: "امـــــروز",
        color: "#404040",
        items: ["چیزی که اخیراً یاد گرفته‌ای چیست؟", "چیزی که اخیراً یاد گرفته‌ای چیست؟", "چیزی که اخیراً یاد گرفته‌ای چیست؟"],
    },
    {
        title: "7 روز پیش",
        color: "#7B7B7B",
        items: ["چیزی که اخیراً یاد گرفته‌ای چیست؟", "چیزی که اخیراً یاد گرفته‌ای چیست؟", "چیزی که اخیراً یاد گرفته‌ای چیست؟"],
    },
    {
        title: "ماه گذشته",
        color: "#ACACAC",
        items: ["چیزی که اخیراً یاد گرفته‌ای چیست؟", "چیزی که اخیراً یاد گرفته‌ای چیست؟", "چیزی که اخیراً یاد گرفته‌ای چیست؟"],
    },
];

// **********************************
// **********************************

function c_escapeHtml(text:string) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;',
    };

    return text.replace(/[&<>"']/g, match => map[match as keyof typeof map]);
}

// function c_parseMarkdown_old(text) {
//     if (!text) return '';

//     // 1. Escape HTML
//     text = c_escapeHtml(text);

//     // 2. Block code
//     text = text.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>');

//     // 3. Headings
//     text = text.replace(/^### (.*)$/gm, '<h3>$1</h3>');
//     text = text.replace(/^## (.*)$/gm, '<h2>$1</h2>');
//     text = text.replace(/^# (.*)$/gm, '<h1>$1</h1>');

//     // 4. Blockquote
//     text = text.replace(/^> (.*)$/gm, '<blockquote>$1</blockquote>');

//     // 5. Horizontal rule
//     text = text.replace(/^---$/gm, '<hr />');

//     // 6. Inline code
//     text = text.replace(/`([^`\n]+)`/g, '<code>$1</code>');

//     // 7. Bold
//     text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

//     // 8. Italic
//     text = text.replace(/\*(.*?)\*/g, '<em>$1</em>');

//     // 9. Links
//     text = text.replace(
//         /\[(.*?)\]\((.*?)\)/g,
//         '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
//     );

//     // 10. Unordered list
//     text = text.replace(/^- (.*)$/gm, '<li>$1</li>');
//     text = text.replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>');

//     // 11. Ordered list
//     text = text.replace(/^[\d۰-۹]+\.\s+(.*)$/gm, '<li>$1</li>');
//     text = text.replace(/(<li>.*<\/li>)/gs, match =>
//         match.includes('<ul>') ? match : `<ol>${match}</ol>`
//     );

//     // 12. Paragraphs
//     text = text.replace(/\n{2,}/g, '</p><p>');
//     text = `<p>${text}</p>`;

//     // 13. Line breaks
//     text = text.replace(/\n/g, '<br />');

//     return text;
// }
export function c_parseMarkdown(text:string) {
    if (!text) return '';

    // 1. Escape HTML
    text = c_escapeHtml(text);

    // 2. Block code
    text = text.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>');

    // 3. Headings
    text = text.replace(/^(#{1,6})\s*(.+)$/gm, (match, hashes, title) => {

        title = title.trim();

        const first = title.charAt(0);

        if ("0123456789۰۱۲۳۴۵۶۷۸۹".includes(first)) {
            title = title.substring(1);
            title = title.replace(/^[\uFE0F\u20E3\s]+/, "");
            title = `<span class="md-step">${first}</span><span>${title}</span>`;
        }

        return `<h${hashes.length} class="md-heading">${title}</h${hashes.length}>`;
    });

    // 4. Blockquote
    text = text.replace(/^> (.*)$/gm, '<blockquote>$1</blockquote>');

    // 5. Horizontal rule
    text = text.replace(/^---$/gm, '<hr class="my-[8px]" />');

    // 6. Inline code
    text = text.replace(/`([^`\n]+)`/g, '<code>$1</code>');

    // 7. Bold
    text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

    // 8. Italic
    text = text.replace(/\*(.*?)\*/g, '<em>$1</em>');

    // 9. Links
    text = text.replace(
        /\[(.*?)\]\((.*?)\)/g,
        '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
    );

    // 10. Unordered list
    text = text.replace(/^- (.*)$/gm, '<li>$1</li>');
    text = text.replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>');

    // 11. Ordered list
    text = text.replace(/^[\d۰-۹]+\.\s+(.*)$/gm, '<li>$1</li>');
    text = text.replace(/(<li>.*<\/li>)/gs, match =>
        match.includes('<ul>') ? match : `<ol>${match}</ol>`
    );

    // 12. Paragraphs
    text = text.replace(/\n{2,}/g, '</p><p>');
    text = `<p>${text}</p>`;

    // 13. Line breaks
    // text = text.replace(/\n(?!<\/?(h\d|ul|ol|li|blockquote|pre|hr))/g, '<br>');

    return text;
}

// ****************************************
// ****************************************

// const sendMessage = async () => {
export async function sendMessage({ inputValue, isLoading, currentBot, currentChatIndex, setInputValue, setCurrentMessages, initChat, handleSendMessage, setShowProfileSetupModal }:any) {
    const profile = localStorage.getItem("profileSetup");
    if (!profile) {
        setShowProfileSetupModal(true);
        return;
    }

    if (inputValue.trim() === "") return;
    if (isLoading) return;

    const messageText = inputValue.trim();
    setInputValue("");

    const sendMessageHistory = {
        bot_rand_id: currentBot.rand_id,
        session_id: currentChatIndex,
        message: {
            type: "human",
            data: {
                content: messageText,
                additional_kwargs: {},
                response_metadata: {},
                type: "human",
                name: null,
                id: null,
                example: false,
            },
        },
    };

    setCurrentMessages((prev:any) => [...prev, sendMessageHistory,]);

    if (currentChatIndex === null) {
        const sessionId = await initChat();
        await handleSendMessage(messageText, sessionId);
    } else {
        await handleSendMessage(messageText, currentChatIndex);
    }
};

// const handleSendMessage = async (messageText, sessionId) => {
export async function handleSendMessage({ messageText, sessionId, currentBot, setIsLoading, setCurrentMessages }:any) {
    setIsLoading(true);
    const API_URL =
        window.location.hostname === "student-assistant.edus.ir"
            ? "/core-api/v1/data-provider/g/student-assistant--chat--send-msg-stream-app/student-assistant.edus.ir"
            : "https://cheestee.com/core-api/v1/data-provider/g/student-assistant--chat--send-msg-stream-app/cheestee.com";

    const headers = {
        "authorization": "UuVleNZft#tFAJaSi4!gFgiEMC#QCjbmbBs",
        "Content-Type": "application/json",
        "Cache-Control": "no-cache",
        "Accept": "text/event-stream, application/json"
    };

    const tempId = `run-${Date.now()}`;

    const tempAiMessage = {
        bot_rand_id: currentBot.rand_id,
        session_id: sessionId,
        message: {
            type: "AIMessageChunk",
            data: {
                content: "",
                additional_kwargs: {},
                response_metadata: {},
                type: "AIMessageChunk",
                name: null,
                id: tempId,
                example: false,
                tool_calls: [],
                invalid_tool_calls: [],
                usage_metadata: {},
                tool_call_chunks: [],
            },
        },
    };

    setCurrentMessages((prev:any) => [...prev, tempAiMessage,]);

    let accumulatedContent = "";

    try {
        const params = new URLSearchParams({
            pr_rand_id: sessionId,
            question: messageText,
            collection_name: currentBot.rand_id,
        });

        const response = await fetch(
            `${API_URL}?${params}`,
            {
                method: "GET",
                headers,
            }
        );

        if (!response.ok) {
            throw new Error(
                `Server Error: ${response.status}`
            );
        }

        const reader = response?.body?.getReader();
        const decoder = new TextDecoder();

        let isDone = false;

        while (!isDone) {
            const { done, value } =
                await reader?.read() as ReadableStreamReadResult<Uint8Array<ArrayBuffer>>;

            if (done) {
                isDone = true;
                break;
            }

            const chunk = decoder.decode(value, {
                stream: true,
            });

            const lines = chunk.split("\n");

            for (const line of lines) {
                const trimmedLine = line.trim();

                if (!trimmedLine) continue;

                if (trimmedLine.startsWith("data:")) {
                    let data = trimmedLine.replace("data:", "").trim();

                    if (data.startsWith('"') && data.endsWith('"')) {
                        data = data.slice(1, -1);
                    }

                    if (data.includes("[DONE]")) {
                        isDone = true;
                        data = data.replace(
                            "[DONE]",
                            ""
                        );
                    }

                    accumulatedContent += data;

                    setCurrentMessages((prev:any) =>
                        prev.map((msg:any) =>
                            msg.message?.data?.id === tempId
                                ? {
                                    ...msg,
                                    message: {
                                        ...msg.message,
                                        data: {
                                            ...msg.message.data,
                                            content:
                                                accumulatedContent,
                                        },
                                    },
                                }
                                : msg
                        )
                    );
                }
            }
        }

        setCurrentMessages((prev:any) =>
            prev.map((msg:any) =>
                msg.message?.data?.id === tempId
                    ? {
                        ...msg,
                        message: {
                            ...msg.message,
                            data: {
                                ...msg.message.data,
                                content:
                                    accumulatedContent ||
                                    "پاسخی از سرویس دهنده دریافت نشد",
                                response_metadata: {
                                    finish_reason: "stop",
                                },
                            },
                        },
                    }
                    : msg
            )
        );
    } catch (error) {
        console.error(error);

        setCurrentMessages((prev:any) =>
            prev.map((msg:any) =>
                msg.message?.data?.id === tempId
                    ? {
                        ...msg,
                        message: {
                            ...msg.message,
                            data: {
                                ...msg.message.data,
                                content:
                                    "عدم موفقیت در دریافت پاسخ از سرور",
                            },
                        },
                    }
                    : msg
            )
        );
    } finally {
        setIsLoading(false);
    }
};


export function getBotName(name:string) {
    const botNames = {
        Biology: "زیست",
        Chemistry: "شیمی",
        Mathematics: "ریاضی",
        Physics: "فیزیک",
        Literature: "ادبیات",
        Religious: "دین و زندگی",
        English: "زبان",
        Arabic: "عربی",
    };

    return botNames[name as keyof typeof botNames] ?? name;
}

// History Chat
// <div className="flex-1 overflow-y-scroll">
//     {chats.map((chat, index) => (
//         <button
//             key={index}
//             onClick={() => {
//                 setCurrentChatIndex(chat.session_id);
//                 fetchChat({ session_id: chat.session_id });
//             }}
//             className={`w-full group relative text-[12px] text-[#313131] font-normal text-right rounded mb-2 truncate hover:bg-[#ECEEFB] hover:p-2 hover:rounded-lg  ${currentChatIndex === chat.session_id ? "bg-[#ECEEFB] p-2 rounded-lg" : ""}`}
//         >
//             {" "}
//             {chat.title}{" "}
//             <span
//                 onClick={(e) => {
//                     e.stopPropagation();
//                     handleRemoveChat({ session_id: chat.session_id });
//                 }}
//                 className="absolute left-2 top-1/2 -translate-y-1/2 text-red-500 hover:text-red-700 hidden group-hover:flex cursor-pointer text-gray-500 hover:text-blue-600"
//             >
//                 {" "}
//                 {Icons.Trash()}{" "}
//             </span>{" "}
//         </button>
//     ))}
// </div>