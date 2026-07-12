import React from "react";

export default function GlobalStyle() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500;600&display=swap');

      .hms * { box-sizing: border-box; }
      .hms {
        font-family: 'Inter', system-ui, sans-serif;
        color: #241f1a;
        background: #f4eee0;
        min-height: 100vh;
        line-height: 1.5;
      }
      .hms-serif { font-family: 'Fraunces', Georgia, serif; }
      .hms-mono { font-family: 'IBM Plex Mono', monospace; }

      .hms-btn {
        font-family: 'Inter', sans-serif;
        font-weight: 600;
        font-size: 13px;
        letter-spacing: 0.03em;
        text-transform: uppercase;
        padding: 10px 18px;
        border-radius: 3px;
        border: 1px solid #1c3a2e;
        background: #1c3a2e;
        color: #f4eee0;
        cursor: pointer;
        transition: transform 0.12s ease, background 0.12s ease;
      }
      .hms-btn:hover { background: #142e23; }
      .hms-btn:active { transform: scale(0.97); }
      .hms-btn.ghost {
        background: transparent;
        color: #1c3a2e;
      }
      .hms-btn.ghost:hover { background: #e9dfc4; }
      .hms-btn.brass {
        background: #6b2020ff;
        border-color: #791a1aff;
        color: #241f1a;
      }
      .hms-btn.brass:hover { background: #a67f3d; }
      .hms-btn.wine {
        background: #1c3a2e;
        border-color: #2d7c39ff;
        color: #f4eee0;
      }
      .hms-btn:disabled { opacity: 0.4; cursor: not-allowed; }

      .hms-input, .hms-select, .hms-textarea {
        width: 100%;
        font-family: 'Inter', sans-serif;
        font-size: 14px;
        padding: 10px 12px;
        border: 1px solid #cabf9d;
        border-radius: 3px;
        background: #fffdf7;
        color: #241f1a;
      }
      .hms-input:focus, .hms-select:focus, .hms-textarea:focus {
        outline: none;
        border-color: #b9924f;
        box-shadow: 0 0 0 2px rgba(185,146,79,0.25);
      }
      .hms-label {
        display: block;
        font-size: 11px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #6b5f47;
        margin-bottom: 6px;
        font-weight: 600;
      }

      .hms-card {
        background: #fffdf7;
        border: 1px solid #ddd1ae;
        border-radius: 6px;
        padding: 18px;
      }

      .hms-tag {
        display: flex;
        flex-direction: column;
        align-items: center;
        cursor: pointer;
      }
      .hms-tag-ring {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        border: 3px solid #b9924f;
        background: #f4eee0;
        margin-bottom: -2px;
        z-index: 1;
      }
      .hms-tag-body {
        width: 108px;
        padding: 16px 8px 12px;
        border-radius: 10px 10px 14px 14px;
        text-align: center;
        border: 1.5px solid;
        transition: transform 0.15s ease;
      }
      .hms-tag:hover .hms-tag-body { transform: translateY(-3px); }

      .hms-divider {
        border: none;
        border-top: 1px dashed #cabf9d;
        margin: 14px 0;
      }

      ::-webkit-scrollbar { width: 8px; }
      ::-webkit-scrollbar-thumb { background: #cabf9d; border-radius: 4px; }
    `}</style>
  );
}
