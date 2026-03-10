"use client";

import { useState, useEffect, useCallback } from "react";
import { useLang } from "@/lang";
import type { TextureItem } from "@/types";

const API = process.env.NEXT_PUBLIC_API_URL || "";

interface Props {
    item: TextureItem;
    onClose: () => void;
}

export default function ItemModal({ item, onClose }: Props) {
    const { t } = useLang();
    const [copied, setCopied] = useState(false);
    const [origin, setOrigin] = useState("");

    useEffect(() => setOrigin(window.location.origin), []);

    const escHandler = useCallback(
        (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        },
        [onClose],
    );

    useEffect(() => {
        window.addEventListener("keydown", escHandler);
        return () => window.removeEventListener("keydown", escHandler);
    }, [escHandler]);

    const apiBase = API.startsWith("http") ? API : `${origin}${API}`;
    const url = `${apiBase}/icon/${item.id}?size=256`;

    const copy = () => {
        navigator.clipboard.writeText(url).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1200);
        });
    };

    return (
        <div
            className="overlay open"
            onClick={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div className="modal">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${API}/icon/${item.id}?size=256`} alt={item.name} />
                <h3>{item.name.replace(/_/g, " ")}</h3>
                <code className="url-box" onClick={copy}>
                    {copied ? t.modal.copied : url}
                </code>
                <div className="hint">{t.modal.clickToCopy}</div>
            </div>
        </div>
    );
}
