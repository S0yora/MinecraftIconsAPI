"use client";

import {
    createContext,
    useContext,
    useState,
    useCallback,
    type ReactNode,
} from "react";
import en from "./en";
import ru from "./ru";

export type Lang = "en" | "ru";

export interface Translations {
    hero: {
        title: string;
        accent: string;
        desc: string;
        textures: string;
        loading: string;
    };
    search: {
        placeholder: string;
        showing: (n: number, total: number) => string;
        found: (count: number, q: string) => string;
        browseAll: (count: number) => string;
        collapse: string;
    };
    docs: {
        howTitle: string;
        howDesc: string;
        howHtml: string;
        commentDefault: string;
        commentSize: string;
        endpointsTitle: string;
        sizeTitle: string;
        sizeDesc: string;
    };
    endpoints: Array<{ path: string; desc: string }>;
    modal: { clickToCopy: string; copied: string };
    footer: { copyright: string; madeBy: string; github: string };
}

const translations: Record<Lang, Translations> = { en, ru };

export const languages: Record<Lang, { flag: string; label: string }> = {
    en: { flag: "🇬🇧", label: "English" },
    ru: { flag: "🇷🇺", label: "Русский" },
};

interface LangContextValue {
    lang: Lang;
    setLang: (l: Lang) => void;
    t: Translations;
}

const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
    const [lang, setLangRaw] = useState<Lang>(() => {
        if (typeof window !== "undefined") {
            return (localStorage.getItem("lang") as Lang) || "en";
        }
        return "en";
    });

    const setLang = useCallback((l: Lang) => {
        setLangRaw(l);
        localStorage.setItem("lang", l);
    }, []);

    return (
        <LangContext.Provider value={{ lang, setLang, t: translations[lang] }}>
            {children}
        </LangContext.Provider>
    );
}

export function useLang() {
    const ctx = useContext(LangContext);
    if (!ctx) throw new Error("useLang must be used within LangProvider");
    return ctx;
}
