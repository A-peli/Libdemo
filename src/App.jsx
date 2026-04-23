import React, { useState } from "react";
import { Tabs } from "./ui/molecules/Tabs";
import { DocsPage } from "./pages/DocsPage";
import { GalleryPage } from "./pages/GalleryPage";
import { MiniAppPage } from "./pages/MiniAppPage";

const tabItems = [
  { key: "docs", label: "Docs" },
  { key: "gallery", label: "Gallery" },
  { key: "mini", label: "Mini-app" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("docs");

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: 16, fontFamily: "system-ui, Arial" }}>
      <header style={{ display: "grid", gap: 12, marginBottom: 12 }}>
        <div>
          <div style={{ fontWeight: 800, fontSize: 18 }}>UI Demo Wiki</div>
          <div style={{ color: "#666" }}>Atomic Design + Docs + Component Gallery</div>
        </div>
        <Tabs items={tabItems} activeKey={activeTab} onChange={setActiveTab} />
      </header>

      {activeTab === "docs" && <DocsPage />}
      {activeTab === "gallery" && <GalleryPage />}
      {activeTab === "mini" && <MiniAppPage />}
    </div>
  );
}