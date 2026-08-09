import { useState } from "react";
import { CIcons } from "../../lib/config/chatIcons";
import CTooltip from "./CTooltip";

export default function MainSidebar({
  historyGroups,
  showSidebar,
  setShowSidebar,
  newChat,
  chats,
}: any) {
  const [historyOpen, setHistoryOpen] = useState(true);

  const sidebarItems = [
    {
      href: "",
      title: "گفتگوی جدید",
      icon: CIcons.NewChat,
      onClick: () => {
        newChat();
      },
    },
    {
      href: "",
      title: "جستجو در چت",
      icon: CIcons.Search,
    },
    {
      href: "",
      title: "تاریخچه اخیر",
      icon: CIcons.RecentHistory,
      iconL: CIcons.SidebarChevronDown,
      onClick: () => setHistoryOpen((prev) => !prev),
    },
    // {
    //     href: "",
    //     title: "s",
    //     icon: CIcons.BotSidebarIcon,
    //     onlyCollapsed: true,
    // },
    // {
    //     href: "",
    //     title: "ss",
    //     icon: CIcons.History,
    //     onlyCollapsed: true,
    // },
  ];

  return (
    <div
      className={`${showSidebar ? "w-[230px]" : "w-[80px]"} rounded-[24px] flex flex-col overflow-hidden shrink-0 bg-[#FFFFFFB2] border border-solid border-[#FFFFFF] px-[12px] gap-[16px] transition-all duration-200 ease-in-out`}
    >
      <div
        className={`pt-[16px] px-[4px] ${showSidebar ? "pb-[24px]" : "!border-0"} flex items-center border-b border-solid border-[#EDEDED] ${showSidebar ? "justify-between" : "justify-center"}`}
      >
        <button
          className={`flex items-center justify-center cursor-pointer`}
          onClick={() => {
            setShowSidebar(true);
          }}
        >
          {showSidebar ? (
            <CIcons.SmallLogo />
          ) : (
            <span className="flex items-center justify-center bg-[#F6F7FF] w-[52px] min-w-[52px] h-[52px] rounded-[16px]">
              <CIcons.LargeLogo />
            </span>
          )}
        </button>

        {showSidebar && (
          <button
            className={`flex items-center justify-center cursor-pointer text-[#404040] hover:bg-[#F6F7FF] p-[6px] rounded-[8px] relative left-[-6px] transition-colors duration-200`}
            onClick={() => {
              setShowSidebar(false);
            }}
          >
            <CIcons.SidebarCollapse />
          </button>
        )}
      </div>

      <div className="flex flex-col gap-[16px]">
        {sidebarItems
          .filter((item) => !item.onlyCollapsed || !showSidebar)
          .map(({ href, title, icon: Icon, iconL: IconL, onClick }) => (
            <CTooltip
              key={title}
              content={title}
              placement="left"
              disabled={showSidebar}
            >
              <a
                href={href}
                onClick={(e) => {
                  e.preventDefault();
                  onClick?.();
                }}
                className={`w-full flex items-center gap-1 transition-colors duration-200 text-[#404040] hover:bg-[#F2F2FC] px-[4px] py-[8px] rounded-[8px] ${showSidebar ? "justify-start" : "justify-center"}`}
              >
                <span className="flex items-center justify-center">
                  <Icon className="w-[24px] h-[24px]" />
                </span>
                {title && (
                  <span
                    className={`text-[14px] grow text-nowrap ${showSidebar ? "inline opacity-100" : "hidden opacity-0 pointer-events-none"}`}
                  >
                    {title}
                  </span>
                )}
                {IconL && showSidebar && (
                  <IconL
                    className={`w-[24px] h-[24px] transition-transform duration-300 ${historyOpen ? "rotate-180" : ""}`}
                  />
                )}
              </a>
            </CTooltip>
          ))}
      </div>

      <div
        className={`overflow-y-auto !overflow-x-hidden transition-all duration-300 ease-in-out px-[4px] pb-[8px] mt-[6px] mb-[4px] grow ${showSidebar && historyOpen ? "opacity-100" : "opacity-0"}`}
      >
        <div
          className={`${showSidebar ? "flex opacity-100" : "flex opacity-0 pointer-events-none"} flex-1 flex-col gap-[24px] transition-all duration-200`}
        >
          <div className="flex flex-col gap-[24px]">
            {historyGroups.map((group: any) => (
              <div key={group.title} className="flex flex-col gap-[16px]">
                <p
                  className="text-[12px] font-bold leading-normal text-nowrap"
                  style={{ color: group.color }}
                >
                  {group.title}
                </p>

                {group.items.map((item: any, index: number) => (
                  <p
                    key={`${group.title}-${index}`}
                    className="text-[12px] font-normal leading-normal text-nowrap cursor-pointer hover:!text-[#000000] transition-colors duration-200"
                    style={{ color: group.color }}
                  >
                    {item}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
