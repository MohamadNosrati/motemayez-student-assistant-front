import CMarkdownViewer from "./MarkDownViewer";

export function HumanMessage({ text }:any) {

    const defaultBoyAvatar = "https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mqwe8909-6b2.png";
    const defaultGirlAvatar = "https://ta.edus.ir/core-api/v1/idm-panel/file-get/users-drive/Uk664y4z4zh/mqz1hicw-30z.png";
    const user = JSON.parse(localStorage.getItem("profileSetup") || "{}");
    const avatar = user?.gender ? (user?.gender === "girl" ? defaultGirlAvatar : defaultBoyAvatar) : defaultBoyAvatar;

    return (
        <div className="flex items-end gap-[12px]">
            <div className="w-[48px] h-[48px] min-w-[48px] rounded-full flex items-center justify-center border border-solid border-[#E2D8F9] relative overflow-hidden sticky bottom-0 right-0">
                <img src={avatar} className="absolute top-0 left-0 right-0 bottom-[-6px] max-h-[41px] m-auto object-contain" alt="" />
            </div>

            <div className="flex">
                <div className="text-[15px] font-normal leading-[1] text-[#FFFFFF] grow py-[14px] px-[34px] border border-solid border-[#7C7BE2] bg-[#7C7BE2] rounded-[20px_20px_24px_20px] relative min-h-[47px]">
                    
                    <CMarkdownViewer text={text} />

                    <span className="absolute bottom-[-4px] right-[-9px]">
                        <svg width="29" height="27" viewBox="0 0 29 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0.40332 0.402954V22.903C3.58228 22.8192 6.56924 21.9831 9.19629 20.569C12.0272 23.2161 18.5348 27.068 26.8604 25.5543C25.0496 24.7781 18.0686 20.1235 18.3271 10.8151C18.1815 11.0154 18.006 11.1935 17.8066 11.3531C18.908 8.92325 19.5304 6.23082 19.5527 3.39709L19.5762 0.402954H0.40332Z" fill="#7C7BE2" />
                            <path
                                d="M0.40332 0.402954H0.000394821V2.85804e-05H0.40332V0.402954ZM0.40332 22.903L0.413927 23.3057L0.000394821 23.3166V22.903H0.40332ZM9.19629 20.569L9.0053 20.2142L9.26011 20.077L9.47149 20.2747L9.19629 20.569ZM26.8604 25.5543L27.0191 25.184L28.2492 25.7113L26.9324 25.9507L26.8604 25.5543ZM18.3271 10.8151L18.0013 10.5781L18.766 9.52657L18.7299 10.8263L18.3271 10.8151ZM17.8066 11.3531L18.0585 11.6676L17.4397 11.1868L17.8066 11.3531ZM19.5527 3.39709L19.9556 3.40025V3.40027L19.5527 3.39709ZM19.5762 0.402954V2.85804e-05H19.9823L19.9791 0.406108L19.5762 0.402954ZM0.40332 0.402954H0.806246V22.903H0.40332H0.000394821V0.402954H0.40332ZM0.40332 22.903L0.392714 22.5002C3.50708 22.4182 6.43242 21.5992 9.0053 20.2142L9.19629 20.569L9.38727 20.9238C6.70605 22.3671 3.65748 23.2203 0.413927 23.3057L0.40332 22.903ZM9.19629 20.569L9.47149 20.2747C12.2394 22.8629 18.6238 26.6423 26.7883 25.1579L26.8604 25.5543L26.9324 25.9507C18.4458 27.4937 11.815 23.5692 8.92109 20.8633L9.19629 20.569ZM26.8604 25.5543L26.7016 25.9247C25.7345 25.5101 23.4833 24.1113 21.5031 21.636C19.5151 19.1508 17.792 15.5693 17.9244 10.8039L18.3271 10.8151L18.7299 10.8263C18.6037 15.3693 20.2419 18.7693 22.1324 21.1326C24.0308 23.5057 26.1754 24.8223 27.0191 25.184L26.8604 25.5543ZM18.3271 10.8151L18.653 11.0521C18.4835 11.2851 18.282 11.4887 18.0585 11.6676L17.8066 11.3531L17.5548 11.0387C17.73 10.8983 17.8795 10.7456 18.0013 10.5781L18.3271 10.8151ZM17.8066 11.3531L17.4397 11.1868C18.5183 8.80712 19.1279 6.17018 19.1498 3.39392L19.5527 3.39709L19.9556 3.40027C19.9328 6.29147 19.2977 9.03939 18.1736 11.5195L17.8066 11.3531ZM19.5527 3.39709L19.1498 3.39394L19.1733 0.3998L19.5762 0.402954L19.9791 0.406108L19.9556 3.40025L19.5527 3.39709ZM19.5762 0.402954V0.80588H0.40332V0.402954V2.85804e-05H19.5762V0.402954Z"
                                fill="#7C7BE2"
                            />
                        </svg>
                    </span>
                </div>
            </div>
        </div>
    )
}