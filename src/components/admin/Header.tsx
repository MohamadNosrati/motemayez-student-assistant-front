import { useEffect, useRef, useState } from "react";
import Icons from "./Icons";

const firstName = "ali";
const lastName = "karimi";

const Header = ({
  toggleSidebar,
  theme,
  toggleTheme,
  colors,
  balance,
  planTitle,
  fetchData,
  loading,
}: any) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e: any) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isDark = theme === "dark";
  const logOut = async () => {
    // TODO
    // await $self.get({ url: "/signout" });
    window.location.href = "/";
  };

  return (
    <header
      className={`sticky top-0 z-30 h-[75px] w-full flex items-center ${isDark ? "bg-gray-900/95 border-b border-gray-800" : "bg-white border-b border-gray-200"} backdrop-blur-sm transition-all duration-200`}
    >
      <div className="px-4 py-3 flex items-center justify-between w-full">
        <div className="flex items-center gap-2">
          <button
            onClick={toggleSidebar}
            className={`p-2 rounded-lg lg:hidden ${isDark ? "text-gray-400 hover:bg-gray-800 hover:text-white" : "text-gray-500 hover:bg-gray-100"}`}
          >
            ☰
          </button>
        </div>
        <div className="flex gap-2 items-center">
          {/* <button className={`flex gap-11 border border-[${colors.text[20]}] p-2 rounded-lg cursor-default text-[10px] items-center`}>
            {Icons.Wallet()}
            <div className={`flex !text-[${colors.text[80]}] gap-1 font-normal`}>
              <div className={`text-[${colors.text[60]}] font-normal`}>سوال</div>
              <div className="cursor-pointer">{Icons.ReloadIcon()}</div>
            </div>
          </button> */}

          <button className={`cursor-default text-[${colors.text[70]}]`}>
            {Icons.Acc()}
          </button>

          <div className="relative inline-block" ref={menuRef}>
            <button
              className={`flex items-center gap-1 text-[12px] font-normal text-[${colors.text[70]}] cursor-pointer`}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {/* <span>{DC?.user?.firstName + " " + DC?.user?.lastName}</span> */}
              <span>{firstName + " " + lastName}</span>
              <span
                style={{
                  transform: menuOpen ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.2s ease",
                }}
                className="text-sm"
              >
                {Icons.ArrowBottom()}
              </span>
            </button>

            {/* Dropdown Menu */}
            {menuOpen && (
              <div
                className={`absolute top-full left-0 mt-1 w-48 rounded-md shadow-lg bg-white  border border-gray-200  p-2 z-50 transition-all duration-200`}
                style={{ transform: "translateY(8px)" }}
                onMouseEnter={() => setMenuOpen(true)}
                onMouseLeave={() => setMenuOpen(false)}
              >
                {/* <button
                  className="flex items-center gap-2 w-full  hover:bg-gray-100  p-2 rounded text-sm"

                  onClick={() => {
                    window.location.href = "/panel/subscriptions";
                  }}

                >
                  <div className="font-normal">اشتراک :</div>
                </button>
                <hr /> */}

                <button
                  onClick={logOut}
                  className="flex items-center gap-2 w-full  hover:bg-gray-100  p-2 rounded text-sm"
                >
                  {Icons.LogOut()}
                  <div className="font-normal">خروج</div>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};


export default  Header;