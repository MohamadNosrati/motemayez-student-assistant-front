import { useEffect, useMemo, useRef, useState } from "react";

export default function MyDropdown({ placeholder, items = [], value, onChange, className = "", disabled = false, }:any) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    const selectedLabel = useMemo(() => {
        const item = items.find((o:any) => (typeof o === "string" ? o : o.value) === value);
        return item ? (typeof item === "string" ? item : item.label) : "";
    }, [items, value]);

    useEffect(() => {
        const handler = (e:any) => { if (ref.current && !ref.current.contains(e.target)) { setOpen(false); } };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    useEffect(() => { if (disabled) { setOpen(false); } }, [disabled]);
    const select = (item:any) => {
        if (disabled) return;
        const val = typeof item === "string" ? item : item.value;
        onChange?.(val);
        setOpen(false);
    };

    return (
        <div className={`w-full ${className} ${disabled ? "opacity-60 cursor-not-allowed" : ""}`} ref={ref}>
            <div className="relative">
                <button type="button" disabled={disabled} onClick={() => !disabled && setOpen((p) => !p)}
                    className={`w-full h-[44px] rounded-[8px] px-4 border text-right flex items-center justify-between transition-all duration-300
                        ${disabled ? "bg-[#F8F8F8] border-[#EDEDED] cursor-not-allowed"
                            : open ? "bg-white border-[#7C7BE2] ring-2 ring-indigo-100 text-[12px]" : "bg-white border-[#EDEDED] hover:border-gray-400 hover:shadow-sm"}`}>
                    <span className={`text-[12px] ${value ? "text-[#666666]" : "text-transparent"}`}>
                        {selectedLabel || "‌"}
                    </span>

                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}>
                        <path d="M7 10l5 5 5-5" stroke={disabled ? "#CFCFCF" : open ? "#4F46E5" : "#9E9E9E"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>

                <label
                    className={`absolute right-4 px-1.5 bg-white pointer-events-none transition-all duration-300 rounded-sm 
                        ${value || open ? "top-0 -translate-y-1/2 text-[11px] font-medium" : "top-1/2 -translate-y-1/2 text-[12px]"}
                        ${disabled ? "text-[#BDBDBD] bg-[#F8F8F8]" : "text-[#666666]"}`}>
                    {placeholder}
                </label>

                <div className={`absolute z-50 w-full mt-1.5 bg-white border border-gray-100 rounded-xl overflow-hidden shadow-lg transition-all duration-300 origin-top
                        ${open && !disabled ? "opacity-100 scale-y-100" : "opacity-0 scale-y-95 pointer-events-none"}`}>
                    <div className="max-h-[220px] overflow-auto p-1.5">
                        {items.map((item:any) => {
                            const val = typeof item === "string" ? item : item.value;
                            const text = typeof item === "string" ? item : item.label;
                            const active = value === val;

                            return (
                                <div
                                    key={val}
                                    onMouseDown={() => select(item)}
                                    className={`flex items-center justify-between px-4 py-3 mx-0.5 rounded-xl text-[12px] cursor-pointer transition-all duration-200
                                        ${active
                                            ? "bg-indigo-50 text-indigo-600 font-medium"
                                            : "text-gray-600 hover:bg-gray-50"
                                        }`}
                                >
                                    <span>{text}</span>

                                    {active && (
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                            <path
                                                d="M5 13l4 4L19 7"
                                                stroke="#6362B5"
                                                strokeWidth="2.5"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}