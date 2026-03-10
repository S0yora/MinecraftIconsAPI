"use client";

import { useLang } from "@/lang";

const API = process.env.NEXT_PUBLIC_API_URL || "";
const HERO_ITEMS = [
    "diamond_sword",
    "golden_apple",
    "netherite_ingot",
    "ender_pearl",
    "diamond",
];

interface HeroProps {
    info: { version: string; total: number } | null;
}

export default function Hero({ info }: HeroProps) {
    const { t } = useLang();

    return (
        <div className="hero">
            <div className="hero-icons">
                {HERO_ITEMS.map((name) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        key={name}
                        src={`${API}/icon/${name}?size=64`}
                        alt={name}
                        onError={(e) => {
                            e.currentTarget.style.display = "none";
                        }}
                    />
                ))}
            </div>
            <h1>
                {t.hero.title} <em>{t.hero.accent}</em>
            </h1>
            <p>{t.hero.desc}</p>
            <div className="pill">
                <span className="dot" />
                <span>
                    {info
                        ? `Minecraft ${info.version} · ${info.total.toLocaleString()} ${t.hero.textures}`
                        : t.hero.loading}
                </span>
            </div>
        </div>
    );
}
