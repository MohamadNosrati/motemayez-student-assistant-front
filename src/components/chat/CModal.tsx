import { useEffect, useState } from "react";


interface IProps {
    children:React.ReactNode;
    open:boolean;
    onClose : ()=>void;
    title:string;
    maxw:string;
    className:string;
}

export function CModal({ children, open, onClose, title, maxw = "450px", className = "" } : any) {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        let timer:number;
        if (open) { setVisible(true); }
        else { timer = setTimeout(() => { setVisible(false); }, 300); }
        return () => clearTimeout(timer);
    }, [open]);

    useEffect(() => {
        if (!open) return;
        const previous = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => { document.body.style.overflow = previous; };
    }, [open]);


    if (!visible) return null;

    return (
        <div className="fixed z-[80] top-0 bottom-0 left-0 right-0 w-full h-full flex items-center justify-center p-[16px]">
            <div onClick={onClose}
                className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300
                            ${open ? "opacity-100" : "opacity-0"}
                        `} />

            <div className={`relative w-full h-auto max-h-[92vh] flex flex-col transform transition-all duration-300
                             ${open ? "scale-100 opacity-100" : "scale-95 opacity-0"} ${className}
                            `}
                style={{ maxWidth: maxw }}
                role="dialog"
                aria-modal="true"
            >
                {title ? <div className="flex items-center justify-between px-1 pt-[2px] pb-4 border-b border-[#eceef3]">
                    <p className="text-[#1f2937] text-[18px] leading-normal font-semibold text-nowrap">
                        {title}
                    </p>

                    <button className="text-white/60 hover:text-white transition flex items-center justify-between">
                        <div
                            className="material-icons text-[#6b7280] text-[25px] tra hover:text-red-400 transition duration-300"
                            onClick={onClose}
                        >
                            close
                        </div>
                    </button>
                </div> : null}

                {children}

            </div>
        </div>
    )
};