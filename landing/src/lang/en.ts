import type { Translations } from ".";

const en: Translations = {
    hero: {
        title: "Minecraft",
        accent: "Icons API",
        desc: "Free API that returns any Minecraft item or block texture as a crisp PNG icon, scaled up to 256×256 pixels",
        textures: "textures",
        loading: "Loading...",
    },
    search: {
        placeholder: "Search items, blocks... (diamond, stone, sword)",
        showing: (n, total) =>
            `Showing ${n} of ${total} icons`,
        found: (count, q) =>
            `Found ${count} result${count !== 1 ? "s" : ""} for "${q}"`,
        browseAll: (count) => `Browse all ${count.toLocaleString()} icons`,
        collapse: "Show less",
    },
    docs: {
        howTitle: "How to use",
        howDesc:
            "Make a GET request with the item name. The API returns a PNG image upscaled with nearest-neighbor interpolation to keep the pixel-art look sharp.",
        howHtml: "Use directly in HTML:",
        commentDefault: "# Get an icon at default size (128px)",
        commentSize: "# Specify a custom size (16-256)",
        endpointsTitle: "Endpoints",
        sizeTitle: "Size parameter",
        sizeDesc:
            "All original textures are 16×16. The size query parameter scales them from 16 to 256 pixels (default 128). Nearest-neighbor interpolation preserves the blocky pixel-art aesthetic.",
    },
    endpoints: [
        {
            path: "/icon/{name}?size=128",
            desc: "Get icon by name. Returns PNG.",
        },
        { path: "/icons", desc: "List all available icons. Returns JSON." },
        {
            path: "/icons?search=diamond",
            desc: "Search icons by name substring.",
        },
        {
            path: "/api",
            desc: "API info — version, icon count. JSON.",
        },
    ],
    modal: { clickToCopy: "click URL to copy", copied: "Copied!" },
    footer: {
        copyright:
            "Textures © Mojang Studios / Microsoft. This API is unofficial and not affiliated with Mojang.",
        madeBy: "Made by",
        github: "GitHub",
    },
};

export default en;
