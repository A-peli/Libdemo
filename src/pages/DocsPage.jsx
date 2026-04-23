import React, { useMemo, useState } from "react";
import ReactMarkdown from "react-markdown";

import intro from "../docs/intro.md?raw";
import architecture from "../docs/architecture.md?raw";
import components from "../docs/components.md?raw";

const DOCS = [
  { key: "intro", title: "Intro", body: intro },
  { key: "architecture", title: "Architecture", body: architecture },
  { key: "components", title: "Components", body: components },
];

export function DocsPage() {
  const [activeDoc, setActiveDoc] = useState("intro");

  const doc = useMemo(() => DOCS.find((d) => d.key === activeDoc), [activeDoc]);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 16 }}>
      <aside style={{ borderRight: "1px solid #eee", paddingRight: 12 }}>
        <div style={{ fontWeight: 700, marginBottom: 8 }}>Docs</div>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 6 }}>
          {DOCS.map((d) => (
            <li key={d.key}>
              <button
                type="button"
                onClick={() => setActiveDoc(d.key)}
                style={{
                  width: "100%",
                  textAlign: "left",
                  padding: "6px 8px",
                  borderRadius: 8,
                  border: "1px solid",
                  borderColor: d.key === activeDoc ? "#111" : "#ddd",
                  background: d.key === activeDoc ? "#f4f4f5" : "white",
                  cursor: "pointer",
                }}
              >
                {d.title}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <main>
        <ReactMarkdown>{doc?.body ?? ""}</ReactMarkdown>
      </main>
    </div>
  );
}