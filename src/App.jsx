import { useState } from "react";
import SalesFunnel from "./SalesFunnel";
import CommandCenter from "./CommandCenter";
import GrandSlamOffers from "./GrandSlamOffers";
import AdsCampaigns from "./AdsCampaigns";

const APPS = [
  { id: "home", label: "Home", icon: "🏠" },
  { id: "command", label: "Command Center", icon: "📊" },
  { id: "funnel", label: "Sales Funnel", icon: "⬇️" },
  { id: "offers", label: "Grand Slam Offers", icon: "💰" },
  { id: "ads", label: "Ads & Campaigns", icon: "📢" },
];

function Home({ setApp }) {
  return (
    <div style={{ fontFamily: "'Outfit', sans-serif", background: "#08080f", minHeight: "100vh", color: "#e2e8f0" }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;600;700&display=swap" rel="stylesheet" />
      
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "60px 20px" }}>
        {/* Hero */}
        <div style={{ textAlign: "center", marginBottom: 50 }}>
          <div style={{ fontFamily: "'JetBrains Mono'", fontSize: 11, letterSpacing: 5, color: "#6C63FF", marginBottom: 8 }}>POWERED BY</div>
          <h1 style={{ fontSize: "clamp(36px, 8vw, 56px)", fontWeight: 900, margin: "0 0 12px", lineHeight: 1.05 }}>
            <span style={{ color: "#6C63FF" }}>104</span>
            <span style={{ color: "#fff" }}>DIGITAL</span>
          </h1>
          <p style={{ fontSize: 18, color: "#8892b0", maxWidth: 500, margin: "0 auto 8px", lineHeight: 1.5 }}>
            Complete Business Operations Suite
          </p>
          <p style={{ fontSize: 13, color: "#475569" }}>
            CRM • Sales Funnels • Grand Slam Offers • Ad Campaigns • Team Management
          </p>
        </div>

        {/* App Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
          {[
            { 
              id: "command", icon: "📊", title: "Upwork Command Center", 
              desc: "CRM pipeline, proposal tracker, task tickets, daily planner, team hub — all in one dashboard.",
              color: "#6C63FF", features: ["Lead Management", "Task Tickets", "Daily Workflow", "Team KPIs", "Sales Funnel View"]
            },
            { 
              id: "funnel", icon: "⬇️", title: "Sales Funnel System", 
              desc: "5-stage sales funnel with automations, email sequences, and interactive revenue calculator.",
              color: "#00C853", features: ["5-Stage Funnel", "8 Automations", "Email Sequences", "Revenue Calculator"]
            },
            { 
              id: "offers", icon: "💰", title: "Grand Slam Offers", 
              desc: "Alex Hormozi $100M framework — irresistible offers with value stacking, guarantees, and closing scripts.",
              color: "#D4A017", features: ["3 Premium Offers", "Value Equation", "Lead Magnets", "Sales Scripts"]
            },
            { 
              id: "ads", icon: "📢", title: "Ads, Funnels & Campaigns", 
              desc: "Complete advertising system across Google, Facebook, Instagram, LinkedIn with budget & ROI tracking.",
              color: "#4285F4", features: ["5 Ad Campaigns", "4 Funnel Flows", "Budget Planner", "90-Day Calendar"]
            },
          ].map(app => (
            <div key={app.id} onClick={() => setApp(app.id)}
              style={{
                padding: 28, borderRadius: 20, cursor: "pointer",
                background: `linear-gradient(135deg, ${app.color}08, #0f172a)`,
                border: `1.5px solid ${app.color}25`,
                transition: "all 0.3s ease",
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = `${app.color}60`; e.currentTarget.style.transform = "translateY(-4px)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = `${app.color}25`; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <div style={{ fontSize: 36, marginBottom: 12 }}>{app.icon}</div>
              <h3 style={{ fontSize: 20, fontWeight: 800, color: app.color, margin: "0 0 8px" }}>{app.title}</h3>
              <p style={{ fontSize: 13, color: "#8892b0", lineHeight: 1.6, margin: "0 0 14px" }}>{app.desc}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                {app.features.map((f, i) => (
                  <span key={i} style={{ fontSize: 10, padding: "3px 8px", borderRadius: 4, background: `${app.color}12`, color: app.color, fontWeight: 600 }}>{f}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{ textAlign: "center", marginTop: 50, padding: "20px 0", borderTop: "1px solid #1e293b" }}>
          <p style={{ fontSize: 12, color: "#475569" }}>
            Built for <span style={{ color: "#6C63FF", fontWeight: 700 }}>104Digital</span> — Melbourne Web Design & Development Agency
          </p>
          <p style={{ fontSize: 11, color: "#334155" }}>© 2026 104Digital. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [app, setApp] = useState("home");

  return (
    <div>
      {/* Top Navigation */}
      {app !== "home" && (
        <div style={{
          display: "flex", alignItems: "center", gap: 6, padding: "8px 12px",
          background: "#0b0e17", borderBottom: "1px solid #1e293b",
          position: "sticky", top: 0, zIndex: 100, overflowX: "auto",
          fontFamily: "'Outfit', sans-serif",
        }}>
          {APPS.map(a => (
            <button key={a.id} onClick={() => setApp(a.id)} style={{
              padding: "6px 12px", borderRadius: 7, border: "none", cursor: "pointer", whiteSpace: "nowrap",
              background: app === a.id ? "rgba(108,99,255,0.15)" : "transparent",
              color: app === a.id ? "#a5b4fc" : "#64748b", fontSize: 11, fontWeight: 600,
              fontFamily: "'Outfit', sans-serif",
            }}>{a.icon} {a.label}</button>
          ))}
        </div>
      )}

      {app === "home" && <Home setApp={setApp} />}
      {app === "command" && <CommandCenter />}
      {app === "funnel" && <SalesFunnel />}
      {app === "offers" && <GrandSlamOffers />}
      {app === "ads" && <AdsCampaigns />}
    </div>
  );
}
