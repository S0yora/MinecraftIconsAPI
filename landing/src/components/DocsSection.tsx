"use client";

import { useLang } from "@/lang";

interface DocsSectionProps {
    apiBase: string;
}

export default function DocsSection({ apiBase }: DocsSectionProps) {
    const { t } = useLang();

    return (
        <>
            <div className="section">
                <h2>{t.docs.howTitle}</h2>
                <p>{t.docs.howDesc}</p>
                <pre>
                    <code>
                        {"\n"}
                        <span className="comment">
                            {t.docs.commentDefault}
                        </span>
                        {"\nGET /icon/diamond_sword\n\n"}
                        <span className="comment">
                            {t.docs.commentSize}
                        </span>
                        {"\nGET /icon/diamond_sword?size=256"}
                    </code>
                </pre>
                <p>{t.docs.howHtml}</p>
                <pre>
                    <code>{`<img src="${apiBase}/icon/diamond_sword?size=64">`}</code>
                </pre>
            </div>

            <div className="section">
                <h2>{t.docs.endpointsTitle}</h2>
                <div className="card">
                    {t.endpoints.map((ep, i) => (
                        <div key={i} className="row">
                            <span className="tag">GET</span>
                            <div>
                                <div className="row-path">{ep.path}</div>
                                <div className="row-desc">{ep.desc}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="section">
                <h2>{t.docs.sizeTitle}</h2>
                <p>{t.docs.sizeDesc}</p>
            </div>
        </>
    );
}
