import React from "react";

export function Tabs({ items, activeKey, onChange }) {
  return (
    <div style={{ display: "flex", gap: 8, borderBottom: "1px solid #ddd", paddingBottom: 8 }}>
      {items.map((it) => {
        const active = it.key === activeKey;
        return (
          <button
            key={it.key}
            type="button"
            onClick={() => onChange(it.key)}
            style={{
              padding: "8px 10px",
              borderRadius: 8,
              border: "1px solid",
              borderColor: active ? "#111" : "#ddd",
              background: active ? "#111" : "white",
              color: active ? "white" : "#111",
              cursor: "pointer",
            }}
          >
            {it.label}
          </button>
        );
      })}
    </div>
  );
}