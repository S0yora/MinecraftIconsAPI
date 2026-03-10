"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useLang } from "@/lang";
import type { TextureItem } from "@/types";
import LangSwitch from "@/components/LangSwitch";
import Hero from "@/components/Hero";
import SearchBar from "@/components/SearchBar";
import IconGrid from "@/components/IconGrid";
import DocsSection from "@/components/DocsSection";
import Footer from "@/components/Footer";
import ItemModal from "@/components/ItemModal";

const API = process.env.NEXT_PUBLIC_API_URL || "";
const PREVIEW_COUNT = 120;

interface ApiInfo {
    version: string;
    total: number;
}

export default function Home() {
    const { t } = useLang();
    const [info, setInfo] = useState<ApiInfo | null>(null);
    const [allItems, setAllItems] = useState<TextureItem[]>([]);
    const [query, setQuery] = useState("");
    const [searchResults, setSearchResults] = useState<TextureItem[]>([]);
    const [searchTotal, setSearchTotal] = useState<number | null>(null);
    const [searching, setSearching] = useState(false);
    const [expanded, setExpanded] = useState(false);
    const [modal, setModal] = useState<TextureItem | null>(null);
    const [origin, setOrigin] = useState("");
    const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

    useEffect(() => {
        setOrigin(window.location.origin);
        fetch(`${API}/api`)
            .then((r) => r.json())
            .then(setInfo)
            .catch(() => {});
        fetch(`${API}/icons`)
            .then((r) => r.json())
            .then((d) => setAllItems(d.textures))
            .catch(() => {});
    }, []);

    const isSearching = query.trim().length > 0;

    const infoText = isSearching
        ? searchTotal !== null
            ? t.search.found(searchTotal, query)
            : ""
        : allItems.length > 0
          ? t.search.showing(
                Math.min(PREVIEW_COUNT, allItems.length),
                allItems.length,
            )
          : "";

    const handleSearch = useCallback((value: string) => {
        setQuery(value);
        clearTimeout(timerRef.current);
        if (!value.trim()) {
            setSearchResults([]);
            setSearchTotal(null);
            setSearching(false);
            return;
        }
        setSearching(true);
        timerRef.current = setTimeout(() => {
            const params = new URLSearchParams({ search: value.trim() });
            fetch(`${API}/icons?${params}`)
                .then((r) => r.json())
                .then((d) => {
                    setSearchResults(d.textures);
                    setSearchTotal(d.count);
                })
                .catch(() => {})
                .finally(() => setSearching(false));
        }, 180);
    }, []);

    const handleExpand = useCallback(() => setExpanded(true), []);

    const handleCollapse = useCallback(() => {
        setExpanded(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, []);

    const displayItems = isSearching
        ? searchResults
        : expanded
          ? allItems
          : allItems.slice(0, PREVIEW_COUNT);

    const canExpand =
        !isSearching && !expanded && allItems.length > PREVIEW_COUNT;
    const canCollapse = !isSearching && expanded;

    return (
        <>
            <LangSwitch />

            <div className="wrap">
                <Hero info={info} />

                <div className="search-area">
                    <div className="search-row">
                        <SearchBar
                            value={query}
                            onChange={handleSearch}
                            placeholder={t.search.placeholder}
                            loading={searching}
                        />
                    </div>
                    <div className="results-info">{infoText}</div>
                    <IconGrid
                        items={displayItems}
                        onItemClick={setModal}
                        canExpand={canExpand}
                        canCollapse={canCollapse}
                        totalCount={allItems.length}
                        onExpand={handleExpand}
                        onCollapse={handleCollapse}
                    />
                </div>

                <DocsSection
                    apiBase={
                        origin
                            ? API.startsWith("http")
                                ? API
                                : `${origin}${API}`
                            : origin
                    }
                />
            </div>

            <Footer />

            {modal && <ItemModal item={modal} onClose={() => setModal(null)} />}
        </>
    );
}
