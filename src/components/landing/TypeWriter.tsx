import React, { useEffect, useState } from 'react'

export default function TypeWriter({ texts = [], typingSpeed = 120, deletingSpeed = 60, pauseTime = 1500, className = "" }:any) {
    const [textIndex, setTextIndex] = useState(0);
    const [displayed, setDisplayed] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const current:string = texts[textIndex];

        const timeout = setTimeout(
            () => {
                if (!isDeleting) {
                    const nextText = current.slice(0, displayed.length + 1);
                    setDisplayed(nextText);

                    if (nextText === current) {
                        setTimeout(() => setIsDeleting(true), pauseTime);
                    }
                } else {
                    const nextText = current.slice(0, displayed.length - 1);
                    setDisplayed(nextText);

                    if (!nextText) {
                        setIsDeleting(false);
                        setTextIndex((prev) => (prev + 1) % texts.length);
                    }
                }
            },
            isDeleting ? deletingSpeed : typingSpeed,
        );

        return () => clearTimeout(timeout);
    }, [displayed, isDeleting, textIndex, texts, typingSpeed, deletingSpeed, pauseTime]);

    return (
        <span>
            <span className="font-normal">{displayed}</span>
            <span className="mr-1 border-r-1 border-solid border-[#6e6e6e] animate-pulse" />
        </span>
    );
}
