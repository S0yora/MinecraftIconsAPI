"use client";

import { useLang } from "@/lang";
import type { TextureItem } from "@/types";

const API = process.env.NEXT_PUBLIC_API_URL || "";

interface IconGridProps {
    items: TextureItem[];
    onItemClick: (item: TextureItem) => void;
    canExpand: boolean;
    canCollapse: boolean;
    totalCount: number;
    onExpand: () => void;
    onCollapse: () => void;
}

export default function IconGrid({
    items,
    onItemClick,
    canExpand,
    canCollapse,
    totalCount,
    onExpand,
    onCollapse,
}: IconGridProps) {
    const { t } = useLang();

    return (
        <>
            {canCollapse && (
                <button
                    className="browse-all-btn collapse-top"
                    onClick={onCollapse}
                >
                    {t.search.collapse}
                </button>
            )}

            <div className="grid">
                {items.map((item) => (
                    <div
                        key={item.id}
                        className="grid-item"
                        onClick={() => onItemClick(item)}
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={`${API}/icon/${item.id}?size=64`}
                            alt={item.name}
                            loading="lazy"
                        />
                        <span>
                            {item.name
                                .split("/")
                                .pop()
                                ?.replace(/_/g, " ")}
                        </span>
                    </div>
                ))}
            </div>

            {canExpand && (
                <button className="browse-all-btn" onClick={onExpand}>
                    {t.search.browseAll(totalCount)}
                </button>
            )}

            {canCollapse && (
                <button className="browse-all-btn" onClick={onCollapse}>
                    {t.search.collapse}
                </button>
            )}
        </>
    );
}
