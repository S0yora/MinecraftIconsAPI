"use client";

import { useState, useRef, useEffect } from "react";
import { useLang, languages, type Lang } from "@/lang";

export default function LangSwitch() {
    const { lang, setLang } = useLang();
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node))
                setOpen(false);
        };
        document.addEventListener("mousedown", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, []);

    const current = languages[lang];

    return (
        <div className="lang-dd" ref={ref}>
            <button className="lang-trigger" onClick={() => setOpen((o) => !o)}>
                <span className="lang-flag">{current.flag}</span>
                <span>{lang.toUpperCase()}</span>
                <svg
                    className={`lang-chevron${open ? " open" : ""}`}
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="m6 9 6 6 6-6" />
                </svg>
            </button>
            {open && (
                <div className="lang-menu">
                    {(
                        Object.entries(languages) as [Lang, typeof current][]
                    ).map(([key, { flag, label }]) => (
                        <button
                            key={key}
                            className={`lang-option${key === lang ? " active" : ""}`}
                            onClick={() => {
                                setLang(key);
                                setOpen(false);
                            }}
                        >
                            <span className="lang-flag">{flag}</span>
                            <span>{label}</span>
                            {key === lang && (
                                <svg
                                    className="lang-check"
                                    width="14"
                                    height="14"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M20 6 9 17l-5-5" />
                                </svg>
                            )}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
