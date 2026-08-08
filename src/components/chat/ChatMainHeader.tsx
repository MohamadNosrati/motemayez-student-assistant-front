import UserDropdown from "./UserDropDown";

export default function ChatMainHeader({ setShowModal } : any) {
    const handleClear = async (e:any) => {
        e.preventDefault();
        e.stopPropagation();


        // TODO
        // await $self.get({ url: '/signout' });
        // TODO
        // window.location.href = 'https://' + DC.service.id;
    }

    return (
        <div className="absolute top-[-1px] left-[-1px] right-[-1px] flex justify-between">
            <div className="relative ms-auto bg-[#F6F7FF] pt-0 pl-[8px] ps-[9px] pb-[8px] rounded-br-[24px]  border-b border-r border-solid border-[#FFFFFF]">
                <span>
                    <div className="bg-[#F6F7FF] w-[42px] h-[42px] absolute top-0 right-[-42px] overflow-hidden">
                        <div className="border-t border-l border-solid border-[#FFFFFF] w-full h-full rounded-tl-[26px] bg-[#FFFFFFB2]"></div>
                    </div>
                    <div className="bg-[#F6F7FF] w-[35px] h-[35px] absolute bottom-[-35px] left-0 overflow-hidden">
                        <div className="border-t border-l border-solid border-[#FFFFFF] w-full h-full rounded-tl-[24px] bg-[#FFFFFFB2]"></div>
                    </div>
                </span>
                <div className="flex gap-[8px]">
                    <UserDropdown setShowModal={setShowModal} />

                    <button className="rounded-full cursor-pointer w-[56px] h-[56px] min-w-[56px] border border-solid border-[#FFFFFF] bg-[#FFFFFFB2] flex items-center justify-center hover:bg-red-50 transition-colors duration-200"
                        onClick={e => handleClear(e)}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6.56055 14.62L4.00055 12.06L6.56055 9.5" stroke="#A93131" stroke-width="1.9875" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                            <path d="M14.2402 12.0601H4.07023" stroke="#A93131" stroke-width="1.9875" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                            <path d="M12.2402 20C16.6602 20 20.2402 17 20.2402 12C20.2402 7 16.6602 4 12.2402 4" stroke="#A93131" stroke-width="1.9875" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    )
}