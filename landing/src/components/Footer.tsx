"use client";

import { useLang } from "@/lang";

export default function Footer() {
    const { t } = useLang();

    return (
        <div className="footer">
            <div className="wrap">
                <div className="footer-author">
                    {t.footer.madeBy}{" "}
                    <a
                        href="https://github.com/s0yora"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            className="footer-avatar"
                            src="https://github.com/s0yora.png?size=64"
                            alt=""
                        />
                        S0yora
                    </a>
                    <span className="footer-sep">·</span>
                    <a
                        href="https://github.com/S0yora/MinecraftIconsAPI"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {t.footer.github}
                    </a>
                </div>
                <div>{t.footer.copyright}</div>
            </div>
        </div>
    );
}
