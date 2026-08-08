import { useEffect, useLayoutEffect, useRef, useState } from "react";

export default function CTooltip({ children, content, placement = "bottom", offset = 10, disabled = false }:any) {
    const triggerRef = useRef<HTMLDivElement>(null);
    const timerRef = useRef<number>(undefined);
    const SHOW_DELAY = 166;
    const [open, setOpen] = useState(false);
    const [ready, setReady] = useState(false);
    const [position, setPosition] = useState({ top: 0, left: 0, transform: "", });
    const isTouch = typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;

    const updatePosition = () => {
        if (!triggerRef.current) return;
        const rect = triggerRef.current?.getBoundingClientRect();
        let top = 0;
        let left = 0;
        let transform = "";
        switch (placement) {
            case "top":
                top = rect.top - offset;
                left = rect.left + rect.width / 2;
                transform = "translate(-50%,-100%)";
                break;

            case "bottom":
                top = rect.bottom + offset;
                left = rect.left + rect.width / 2;
                transform = "translate(-50%,0)";
                break;

            case "right":
                top = rect.top + rect.height / 2;
                left = rect.right + offset;
                transform = "translate(0,-50%)";
                break;

            default:
                top = rect.top + rect.height / 2;
                left = rect.left - offset;
                transform = "translate(-100%,-50%)";
        }

        setPosition({ top, left, transform, });
        setReady(true);
    };

    useLayoutEffect(() => {
        if (!open) return;
        updatePosition();
        window.addEventListener("resize", updatePosition);
        window.addEventListener("scroll", updatePosition, true);
        return () => {
            window.removeEventListener("resize", updatePosition);
            window.removeEventListener("scroll", updatePosition, true);
        };
    }, [open, placement]);

    useEffect(() => { if (!open) setReady(false); return () => clearTimeout(timerRef.current); }, [open]);

    const handleMouseEnter = () => {
        if (isTouch) return;
        timerRef.current = setTimeout(() => { setOpen(true); }, SHOW_DELAY);
    };
    const handleMouseLeave = () => { clearTimeout(timerRef.current); setOpen(false); };

    if (disabled) { return children; }
    return (
        <>
            <span ref={triggerRef} className="inline-flex"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                onFocus={() => setOpen(true)}
                onBlur={() => setOpen(false)}>
                {children}
            </span>

            {ready && (
                <div className={`fixed z-[9999] pointer-events-none select-none transition-[opacity,transform] duration-150 ease-out ${open ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
                    style={{
                        top: position.top,
                        left: position.left,
                        transform: position.transform,
                    }}>
                    <div className="relative rounded-[6px] border border-solid border-[#EBEBFB] bg-[#F6F7FF] p-[7px] text-[12px] text-[#666666] whitespace-nowrap">
                        {content}
                        <span className={`absolute w-[8px] h-[8px] bg-[#F6F7FF] border-[#EBEBFB] rotate-45
                                ${placement === "left" ? "top-1/2 -right-[5px] -translate-y-1/2 border-r border-t"
                                : placement === "right" ? "top-1/2 -left-[5px] -translate-y-1/2 border-l border-b"
                                    : placement === "top" ? "left-1/2 -bottom-[5px] -translate-x-1/2 border-r border-b" : "left-1/2 -top-[5px] -translate-x-1/2 border-l border-t"}`} />
                    </div>
                </div>
            )}
        </>
    );
}