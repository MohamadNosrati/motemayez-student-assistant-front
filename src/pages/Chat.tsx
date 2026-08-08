import React, { useEffect, useRef, useState } from 'react'
import ChatMainHeader from '../components/chat/ChatMainHeader';
import ChatMainInput from '../components/chat/ChatMainInput';
import MainSidebar from '../components/chat/MainSidebar';
import { chatsAPI } from '../lib/api';
import { lessonBots } from '../lib/constants/prompt';
import { handleSendMessage, historyGroups, sendMessage } from '../lib/config/chatHelpers';
import ChatMessages from '../components/chat/ChatMessages';
import ChatCourses from '../components/chat/ChatCourses';
import CourseBotSelectionModal from '../components/chat/CourseBotSelectionModal';
import ProfileSetupModal from '../components/chat/ProfileSetupModal';

export default function Chat() {
    const [showProfileSetupModal, setShowProfileSetupModal] = useState(false);
    const [showCourseBotSelectionModal, setShowCourseBotSelectionModal] = useState(false);
    const [showSidebar, setShowSidebar] = useState(true);
    // ***********************
    const [isLoading, setIsLoading] = useState(false);
    const [inputValue, setInputValue] = useState("");
    const [currentMessages, setCurrentMessages] = useState([])
    const [currentBot, setCurrentBot] = useState(lessonBots[0]);
    const [currentChatIndex, setCurrentChatIndex] = useState(null);
    const [chats, setChats] = useState([]);

    const containerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const handleKeyDown = (e:any) => {
            const active = document.activeElement;
                        if (active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA")) { return; }
                        // TODO
            // if (active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA" || active?.isContentEditable)) { return; }
            if (e.ctrlKey || e.metaKey || e.altKey) return;
            if (e.key.length !== 1) return;
            inputRef.current?.focus();
            requestAnimationFrame(() => { document.execCommand("insertText", false, e.key); });
            e.preventDefault();
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => { window.removeEventListener("keydown", handleKeyDown); };
    }, []);
    useEffect(() => { inputRef.current?.focus(); }, []);

    useEffect(() => {
        if (containerRef.current) { containerRef.current.scrollTo({ top: containerRef.current.scrollHeight, behavior: "smooth", }); }
    }, [currentMessages]);

    const fetchData = async () => {
        try {
            setIsLoading(true);
            const response = await chatsAPI.getChats({ bot_rand_id: currentBot.rand_id, });
            setChats(response?.data?.Result.List || []);
        } catch (err) { }
        finally { setIsLoading(false) }
    };
    useEffect(() => { fetchData(); }, [currentBot]);

    //   *************************
    const handleSendMessageWrapper = (messageText:string, sessionId:string) => handleSendMessage({ messageText, sessionId, currentBot, setIsLoading, setCurrentMessages });
    const sendMessageWrapper = () => sendMessage({ inputValue, isLoading, currentBot, currentChatIndex, setInputValue, setCurrentMessages, initChat, handleSendMessage: handleSendMessageWrapper, setShowProfileSetupModal });
    //   *************************
    const initChat = async () => {
        if (inputValue.trim() === "") return;
        const response = await chatsAPI.initChat({ collection_name: currentBot.rand_id, title: inputValue, });
        if (response?.data?.Result?.sessionId) {
            setChats([...chats, { session_id: response?.data?.Result?.sessionId, title: inputValue }] as any);
            setCurrentChatIndex(response.data.Result.sessionId);
            return response.data.Result.sessionId;
        }
    }
    const handleBotChange = (bot:any) => {
        setCurrentBot(bot);
        setCurrentChatIndex(null);
        // setCurrentMessages([]);
        // setInputValue("");
    };

    const newChat = () => {
        setCurrentChatIndex(null);
        setCurrentMessages([]);
        setInputValue("");
    };

    return (
        <>
            <div className="h-screen bg-[#F6F7FF] p-[16px] flex gap-[16px] overflow-hidden">
                <MainSidebar historyGroups={historyGroups} showSidebar={showSidebar} setShowSidebar={setShowSidebar} newChat={newChat} chats={chats} />

                {/* Chat Section */}
                <div className="relative flex-1 min-w-0 flex flex-col border border-solid border-[#FFFFFF] bg-[#FFFFFFB2] rounded-[24px] justify-center items-center">
                    <ChatMainHeader setShowModal={setShowProfileSetupModal} />

                    <div className="overflow-y-auto h-full w-full">
                        {!currentMessages.length ?
                            <div className="min-h-full flex items-center flex-col justify-center p-[16px]">
                                <ChatMainInput currentBot={currentBot} sendMessage={sendMessageWrapper} inputValue={inputValue} setInputValue={setInputValue} inputRef={inputRef} />
                                <ChatCourses currentBot={currentBot} handleBotChange={handleBotChange} />
                            </div> :
                            (<ChatMessages currentMessages={currentMessages} currentBot={currentBot} containerRef={containerRef} inputValue={inputValue} setInputValue={setInputValue} sendMessage={sendMessageWrapper} isLoading={isLoading} inputRef={inputRef} setShowCourseBotSelectionModal={setShowCourseBotSelectionModal} />)
                        }
                    </div>
                </div>
            </div>

            <ProfileSetupModal showModal={showProfileSetupModal} setShowModal={setShowProfileSetupModal} />
            <CourseBotSelectionModal showModal={showCourseBotSelectionModal} setShowModal={setShowCourseBotSelectionModal} handleBotChange={handleBotChange} currentBot={currentBot} setCurrentMessages={setCurrentMessages} />
        </>
    );
}
