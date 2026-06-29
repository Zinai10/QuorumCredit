import React, { useState } from "react";
import { SLICE_TEMPLATES, type SliceTemplate } from "./sliceTemplates";

interface Props {
  /** Called when the user clicks "Use Template" for a given template. */
  onSelect: (template: SliceTemplate) => void;
}

const TAG_COLORS: Record<string, string> = {
  starter: "#dbeafe",
  employment: "#e0e7ff",
  distributed: "#dcfce7",
  geographic: "#d1fae5",
  community: "#fef9c3",
  "peer-to-peer": "#fef08a",
  family: "#fce7f3",
  personal: "#fbcfe8",
};

const SliceTemplateLibrary: React.FC<Props> = ({ onSelect }) => {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section aria-label="Slice Template Library">
      <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4, color: "#0f172a" }}>
        Slice Templates
      </h2>
      <p style={{ fontSize: 13, color: "#64748b", marginBottom: 16 }}>
        New here? Start with a pre-built quorum slice configuration and customise it to fit your trust network.
      </p>

      <ul
        role="list"
        style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}
      >
        {SLICE_TEMPLATES.map((template) => {
          const isExpanded = expanded === template.id;
          return (
            <li
              key={template.id}
              style={{
                border: "1px solid #e2e8f0",
                borderRadius: 10,
                padding: "14px 18px",
                background: "#fff",
              }}
            >
              {/* Header row */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, flexWrap: "wrap" }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15, color: "#0f172a" }}>{template.name}</div>
                  <div style={{ fontSize: 13, color: "#475569", marginTop: 2 }}>{template.description}</div>

                  {/* Tags */}
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8 }}>
                    {template.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          fontSize: 11,
                          fontWeight: 600,
                          padding: "2px 8px",
                          borderRadius: 999,
                          background: TAG_COLORS[tag] ?? "#f1f5f9",
                          color: "#334155",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div style={{ display: "flex", gap: 8, flexShrink: 0, alignItems: "center" }}>
                  <button
                    aria-expanded={isExpanded}
                    aria-controls={`template-detail-${template.id}`}
                    onClick={() => setExpanded(isExpanded ? null : template.id)}
                    style={{
                      fontSize: 12,
                      padding: "4px 12px",
                      borderRadius: 6,
                      border: "1px solid #cbd5e1",
                      background: "#f8fafc",
                      cursor: "pointer",
                      color: "#334155",
                    }}
                  >
                    {isExpanded ? "Hide" : "Preview"}
                  </button>
                  <button
                    aria-label={`Use template ${template.name}`}
                    onClick={() => onSelect(template)}
                    style={{
                      fontSize: 12,
                      padding: "4px 12px",
                      borderRadius: 6,
                      border: "none",
                      background: "#1d4ed8",
                      color: "#fff",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    Use Template
                  </button>
                </div>
              </div>

              {/* Expanded voucher detail */}
              {isExpanded && (
                <div
                  id={`template-detail-${template.id}`}
                  style={{ marginTop: 12, borderTop: "1px solid #f1f5f9", paddingTop: 12 }}
                >
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#64748b", marginBottom: 8 }}>
                    Voucher Roles · Threshold: {template.thresholdXlm} XLM
                  </div>
                  <ul role="list" style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 6 }}>
                    {template.vouchers.map((v) => (
                      <li
                        key={v.label}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "flex-start",
                          gap: 8,
                          background: "#f8fafc",
                          borderRadius: 6,
                          padding: "8px 12px",
                        }}
                      >
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }}>{v.label}</div>
                          <div style={{ fontSize: 12, color: "#64748b" }}>{v.description}</div>
                        </div>
                        <div style={{ fontSize: 12, fontWeight: 600, color: "#1d4ed8", whiteSpace: "nowrap" }}>
                          min {v.minStakeXlm} XLM
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default SliceTemplateLibrary;
