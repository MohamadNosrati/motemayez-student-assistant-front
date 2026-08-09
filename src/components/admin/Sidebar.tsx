import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Icons from "./Icons";

const Sidebar = ({
  isOpen,
  setIsOpen,
  theme,
  colors,
  setSelectedBot,
  balance,
  planMessage,
  planTitle,
}: any) => {
  //TODO
  //   const is_Admin = DC.app.getValue("userAccessRole") == "admin";
  const location = useLocation();
  const [openAddDropdown, setOpenAddDropdown] = useState(false);
  const menuItems = [
    { name: "داشبورد", path: "/panel", icon: Icons.Dashboard() },
    { name: "بات‌های من", path: "/panel/bots", icon: Icons.MyBots() },
    {
      name: "پایگاه دانش",
      path: "/panel/data-collections",
      icon: Icons.Collections(),
    },
    // { name: "تاریخچه بات‌ها", path: "/panel/history", icon: Icons.History() },
    // { name: "آمار و گزارشات", path: "/panel/Reports", icon: Icons.Data() },
    // { name: "مدیریت اشتراک", path: "/panel/subscriptions", icon: Icons.SubscriptionIcon() },
    // { name: "مدیریت پرداخت", path: "/panel/payments", icon: Icons.PaymentIcon() },
    // { name: "حساب کاربری", path: "/panel/account", icon: Icons.Account() },
    // is_Admin && { name: "مدیریت سامانه", path: "/panel/management", icon: Icons.UsersIcon() }
  ];
  const isActive = (path: string) => location.pathname === path;
  const dropdownRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function handleClickOutside(event: any) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenAddDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <>
      <div
        className={`fixed inset-y-0 right-0 w-[320px] h-screen transform
        ${isOpen ? "translate-x-0" : "translate-x-full"}
        transition-all duration-300 ease-in-out
        ${
          theme === "dark"
            ? "bg-gradient-to-b from-gray-900 to-gray-800 border-l border-gray-700"
            : "bg-white border-l border-gray-100 text-black"
        }
        z-50 lg:translate-x-0 lg:static lg:inset-0 flex flex-col justify-between px-[16px] pb-[16px]`}
      >
        <div>
          <Link
            to="/"
            className="flex items-center gap-2 text-[24px] font-normal  h-[74px] cursor-pointer"
          >
            <Icons.SmallLogo />
          </Link>
          <hr className="mb-4 " />
          <nav className="flex-1 overflow-y-auto">
            <ul className="space-y-4">
              {menuItems.map((item, i) => {
                const active = isActive(item.path);
                return (
                  <li key={i}>
                    <Link
                      to={item.path}
                      onClick={() => {
                        // setSelectedBot({});
                      }}
                      className={`flex items-center text-[12px] font-normal gap-[10px] rounded-lg text-[${colors.text[70]}] transition-all duration-200 ${
                        active
                          ? theme === "dark"
                            ? `text-[${colors.primary["green"]}] `
                            : `text-[${colors.primary["green"]}] `
                          : theme === "dark"
                            ? `text-[${colors.text[70]}] hover:text-[${colors.primary["green"]}] `
                            : `text-[${colors.text[70]}] hover:text-[${colors.primary["green"]}] `
                      }`}
                    >
                      {" "}
                      <div
                        className={`${active ? `bg-[${colors.primary["green"]}26] p-1 rounded-[8px]` : `bg-white p-1`}`}
                      >
                        {item.icon}
                      </div>
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
};

export default Sidebar;
