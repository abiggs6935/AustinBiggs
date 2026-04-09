import React, { useState } from "https://esm.sh/react@18.3.1";
import { createRoot } from "https://esm.sh/react-dom@18.3.1/client";

const C = {
  bg: "#09090b",
  card: "#111113",
  cardBorder: "rgba(255,255,255,0.06)",
  wall: "#d4cdc2",
  wallStroke: "#b8b0a4",
  floor: "#8B7355",
  floorLight: "#a08b6d",
  accent: "#c9a44e",
  text: "#e4ddd4",
  muted: "#6e6960",
  added: "#3cb97a",
  structural: "#d4526e",
  blue: "#5494c7",
  teal: "#3ebdb5",
  warm: "#e08840",
};

const rooms = [
  { id: "primary", label: "PRIMARY\nSUITE", x: 20, y: 40, w: 200, h: 180, type: "bedroom" },
  { id: "ensuite", label: "ENSUITE\nBATH", x: 220, y: 40, w: 80, h: 100, type: "bath", isNew: true },
  { id: "kitchen", label: "KITCHEN", x: 300, y: 40, w: 160, h: 120, type: "kitchen", modified: true },
  { id: "living", label: "OPEN CONCEPT\nLIVING + DINING", x: 460, y: 40, w: 160, h: 300, type: "living", modified: true },
  { id: "bath1", label: "HALL\nBATH", x: 220, y: 140, w: 100, h: 100, type: "bath" },
  { id: "laundry", label: "W/D", x: 320, y: 140, w: 50, h: 100, type: "laundry", isNew: true },
  { id: "hall", label: "HALLWAY", x: 220, y: 240, w: 240, h: 50, type: "hall" },
  { id: "bed2", label: "BEDROOM 2", x: 20, y: 290, w: 200, h: 180, type: "bedroom" },
  { id: "bed3", label: "BEDROOM 3", x: 220, y: 290, w: 180, h: 180, type: "bedroom" },
];

function Planks({ x, y, w, h, id }) {
  const els = [];
  for (let r = 0; r < Math.ceil(h / 7); r++) {
    const off = (r % 2) * 14;
    for (let c = -1; c < Math.ceil(w / 28) + 1; c++) {
      const px = c * 28 + off;
      const py = r * 7;
      if (px < w && py < h && px + 28 > 0) {
        els.push(
          <rect
            key={`${id}-${r}-${c}`}
            x={x + Math.max(0, px)}
            y={y + py}
            width={Math.min(27.5, w - Math.max(0, px))}
            height={6.5}
            fill={r % 3 === 0 ? C.floor : C.floorLight}
            opacity={0.07}
            rx={0.5}
          />,
        );
      }
    }
  }
  return els;
}

function Plan({ active, setActive, layer }) {
  const showLoad = layer === "structural" || layer === "all";
  const showDesign = layer === "design" || layer === "all";

  return (
    <svg viewBox="-15 -15 690 530" style={{ width: "100%", height: "auto" }}>
      <defs>
        <filter id="g">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="s">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect x={-15} y={-15} width={690} height={530} fill={C.bg} />
      <rect x={18} y={38} width={604} height={434} fill="none" stroke={C.wallStroke} strokeWidth={0.5} opacity={0.15} />

      {rooms.map((rm) => {
        const on = active === rm.id;
        const op = active && !on ? 0.25 : 1;
        let fill = "#14130e";
        if (rm.type === "bath") fill = "#0c161e";
        if (rm.type === "kitchen") fill = "#17140e";
        if (rm.type === "living") fill = "#15150c";
        if (rm.type === "hall") fill = "#0e0d0a";
        if (rm.type === "laundry") fill = "#0e1216";

        return (
          <g key={rm.id} opacity={op} style={{ cursor: "pointer", transition: "all 0.35s ease" }} onClick={() => setActive(on ? null : rm.id)}>
            <rect x={rm.x} y={rm.y} width={rm.w} height={rm.h} fill={fill} />
            <Planks x={rm.x} y={rm.y} w={rm.w} h={rm.h} id={rm.id} />
            {rm.isNew && <rect x={rm.x} y={rm.y} width={rm.w} height={rm.h} fill={C.added} opacity={0.04} />}
            {rm.modified && <rect x={rm.x} y={rm.y} width={rm.w} height={rm.h} fill={C.accent} opacity={0.03} />}

            <rect
              x={rm.x}
              y={rm.y}
              width={rm.w}
              height={rm.h}
              fill="none"
              stroke={rm.isNew ? C.added : rm.modified ? C.accent : C.wallStroke}
              strokeWidth={2}
              strokeDasharray={rm.isNew ? "5 3" : "none"}
              opacity={0.8}
            />

            {rm.label.split("\n").map((line, i, a) => (
              <text
                key={i}
                x={rm.x + rm.w / 2}
                y={rm.y + rm.h / 2 + (i - (a.length - 1) / 2) * 13}
                textAnchor="middle"
                dominantBaseline="middle"
                fill={rm.isNew ? C.added : rm.modified ? C.accent : C.text}
                fontSize={rm.type === "hall" || rm.type === "laundry" ? 8 : 10}
                fontFamily="'DM Sans', sans-serif"
                fontWeight="600"
                letterSpacing="1.8"
                opacity={0.85}
              >
                {line}
              </text>
            ))}

            {on && (
              <>
                <rect x={rm.x} y={rm.y} width={rm.w} height={rm.h} fill="none" stroke={C.accent} strokeWidth={1.5} filter="url(#g)" />
                <rect x={rm.x} y={rm.y} width={rm.w} height={rm.h} fill={C.accent} opacity={0.04} />
              </>
            )}
          </g>
        );
      })}

      {showLoad && (
        <g>
          <line x1={220} y1={140} x2={460} y2={140} stroke={C.structural} strokeWidth={3} opacity={0.35} />
          <text x={340} y={153} textAnchor="middle" fill={C.structural} fontSize={5.5} fontFamily="'DM Sans', sans-serif" fontWeight="600" letterSpacing="1" opacity={0.55}>
            CENTER SPINE — VERIFY IN ATTIC
          </text>
        </g>
      )}

      {showDesign && <rect x={614} y={48} width={3} height={284} fill={C.warm} opacity={0.15} rx={1} />}

      <text x={320} y={500} textAnchor="middle" fill={C.muted} fontSize={5.5} fontFamily="'DM Sans', sans-serif" letterSpacing="2" opacity={0.4}>
        APPROXIMATE LAYOUT · STRUCTURAL ENGINEER REQUIRED · RANDOLPH COUNTY PERMITS
      </text>
    </svg>
  );
}

const info = {
  primary: {
    title: "Primary Suite",
    tags: ["BOARD & BATTEN", "POCKET DOOR TO ENSUITE", "SMART LIGHTING"],
    specs: [
      "Tone-on-tone board-and-batten accent wall behind bed headboard",
      "Pocket door into private ensuite bathroom",
      "Vinyl plank flooring — warm gray or weathered oak, continuous",
    ],
  },
  ensuite: {
    title: "Ensuite Bathroom",
    tags: ["NEW ADDITION", "FLOOR-TO-CEILING TILE", "LINEAR DRAIN", "LED MIRROR"],
    specs: [
      "Walk-in shower with floor-to-ceiling 12×24 porcelain tile, stacked vertically",
      "Linear drain along shower wall for clean sightline",
      "⚠️ LVL beam required where wall was removed to create this room",
    ],
  },
  kitchen: {
    title: "Kitchen",
    tags: ["RECONFIGURED", "WATERFALL PENINSULA", "PENDANT LIGHTS"],
    specs: [
      "Waterfall-edge quartz peninsula — countertop wraps down the side",
      "Three matte black pendant lights over peninsula",
      "Continuous vinyl plank flowing into open living/dining area",
    ],
  },
};

const layers = [
  { id: "all", label: "ALL LAYERS" },
  { id: "layout", label: "LAYOUT ONLY" },
  { id: "design", label: "DESIGN DETAILS" },
  { id: "structural", label: "STRUCTURAL" },
];

function FloorPlanFinal() {
  const [active, setActive] = useState(null);
  const [layer, setLayer] = useState("all");
  const d = active ? info[active] : null;

  const share = async () => {
    const msg = "Check out and tap through the renovation plan:";
    try {
      if (navigator.share) {
        await navigator.share({ title: "Finch Farm Renovation Plan", text: msg, url: window.location.href });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert("Link copied. Paste it into iMessage.");
      }
    } catch {
      // ignore canceled share
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: "'DM Sans', sans-serif", color: C.text }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Cormorant+Garamond:wght@600;700&display=swap" rel="stylesheet" />
      <div style={{ padding: "20px", maxWidth: 760, margin: "0 auto" }}>
        <p style={{ color: C.muted, fontSize: 10, letterSpacing: "3px", margin: 0 }}>RENOVATION PLAN</p>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", color: C.accent, margin: "8px 0" }}>5406 Finch Farm Rd</h1>
        <button onClick={share} style={{ background: `${C.accent}25`, color: C.accent, border: `1px solid ${C.accent}66`, borderRadius: 8, padding: "8px 12px", cursor: "pointer", fontWeight: 700 }}>
          Share to iMessage
        </button>

        <div style={{ display: "flex", gap: 6, margin: "14px 0", flexWrap: "wrap" }}>
          {layers.map((l) => (
            <button
              key={l.id}
              onClick={() => setLayer(l.id)}
              style={{
                background: layer === l.id ? `${C.accent}18` : "transparent",
                border: `1px solid ${layer === l.id ? C.accent : C.muted}${layer === l.id ? "44" : "22"}`,
                color: layer === l.id ? C.accent : C.muted,
                padding: "5px 12px",
                borderRadius: 6,
                fontSize: 10,
                cursor: "pointer",
              }}
            >
              {l.label}
            </button>
          ))}
        </div>

        <div style={{ background: C.card, borderRadius: 14, padding: 14, border: `1px solid ${C.cardBorder}`, marginBottom: 14 }}>
          <Plan active={active} setActive={setActive} layer={layer} />
        </div>

        {d ? (
          <div style={{ background: C.card, borderRadius: 14, padding: 18, border: `1px solid ${C.accent}22` }}>
            <h2 style={{ marginTop: 0, color: C.accent }}>{d.title}</h2>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
              {d.tags.map((t) => (
                <span key={t} style={{ border: `1px solid ${C.cardBorder}`, borderRadius: 999, padding: "3px 8px", fontSize: 10, color: C.muted }}>
                  {t}
                </span>
              ))}
            </div>
            {d.specs.map((s) => (
              <p key={s} style={{ margin: "6px 0", color: s.startsWith("⚠️") ? C.structural : C.text }}>{s}</p>
            ))}
          </div>
        ) : (
          <div style={{ background: C.card, borderRadius: 14, padding: 18, border: `1px solid ${C.cardBorder}` }}>Tap a room to view details.</div>
        )}
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<FloorPlanFinal />);
