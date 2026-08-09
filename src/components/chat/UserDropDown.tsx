import { useEffect, useRef, useState } from "react";
import { getGradeLabel, getRoleLabel } from "../../lib/config/chatHelpers";

const firstName = "saeid";
const lastName = "karimi";

export default function UserDropdown({ setShowModal }: any) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: any) => {
      if (wrapperRef.current && !wrapperRef.current?.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setMounted(true);
  }, []);
  // ****************
  const [role, setRole] = useState(null);
  const [grade, setGrade] = useState(1);
  useEffect(() => {
    const saved = localStorage.getItem("profileSetup");
    if (!saved) return;
    const profile = JSON.parse(saved);
    setGrade(profile.grade);
    setRole(profile.role);
  }, [open]);

  return (
    <div className="relative inline-block" ref={wrapperRef}>
      <div
        onClick={() => setOpen((p) => !p)}
        className="rounded-[24px] h-[56px] min-w-[190px] max-w-[300px] border border-solid border-[#FFFFFF] bg-[#FFFFFFB2] flex items-center px-[8px] cursor-pointer transition-colors duration-200 hover:bg-[#F2F2FC]"
      >
        <span className="flex items-center justify-center me-[4px]">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z"
              stroke="#404040"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M20.5901 22C20.5901 18.13 16.7402 15 12.0002 15C7.26015 15 3.41016 18.13 3.41016 22"
              stroke="#404040"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>

        <p className="text-[#404040] text-[12px] leading-normal font-normal grow text-center flex items-center justify-center">
          //TODO
          {firstName} {lastName}
          {/* {DC?.user?.firstName} {" "} {DC?.user?.lastName} */}
        </p>

        <span
          className={`flex items-center justify-center mr-[10px] transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4.5 6.75L9 11.25L13.5 6.75"
              stroke="#404040"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>

      {/* Dropdown */}
      <div
        className={` absolute top-full left-0 mt-[8px] min-w-full bg-white rounded-[24px] p-[8px] border border-solid border-[#FFFFFF] bg-[#FFFFFFB2] overflow-hidden origin-top z-50 ${mounted ? "transition-all duration-300" : ""} ${open ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}
      >
        <div className="flex flex-col gap-[8px]">
          <div className="px-[8px] pt-[8px] pb-[16px] flex justify-between items-center text-[#404040] text-[12px] leading-normal font-normal border-b border-solid border-[#EDEDED] last:border-0">
            <span>پایه:</span>
            <span>{getGradeLabel(grade) || "-"}</span>
          </div>
          <div className="px-[8px] pt-[8px] pb-[16px] flex justify-between items-center text-[#404040] text-[12px] leading-normal font-normal border-b border-solid border-[#EDEDED] last:border-0">
            <span>رشته:</span>
            <span>{getRoleLabel(role as any) || "-"}</span>
          </div>
        </div>
        <button
          className="w-full flex items-center justify-center cursor-pointer rounded-[8px] border border-solid border-[#7C7BE2] min-h-[34px] text-[12px] font-normal leading-normal text-[#7C7BE2] hover:bg-[#706FCB] hover:text-[#FBFBFF] transition-colors duration-200"
          onClick={() => {
            setOpen(false);
            setShowModal(true);
          }}
        >
          تغییر اطلاعات تحصیلی
        </button>
      </div>
    </div>
  );
}
