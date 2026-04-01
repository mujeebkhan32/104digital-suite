import { useState, useEffect, useCallback, useRef } from "react";

// ─── PERSISTENT STORAGE HELPERS (localStorage for standalone deployment) ───
const S = {
  async get(k) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch { return null; } },
  async set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch(e) { console.error(e); } },
};

// ─── DEFAULT DATA ───
const DEFAULT_LEADS = [
  { id: "l1", name: "TechStartup Inc", source: "Upwork", stage: "new", value: 2500, assignee: "Shahid", notes: "WordPress + WooCommerce store", date: "2026-03-18", priority: "high", lastContact: "2026-03-18" },
  { id: "l2", name: "GreenLeaf Marketing", source: "LinkedIn", stage: "proposal", value: 4000, assignee: "Khawar", notes: "Full website redesign, Figma to WP", date: "2026-03-15", priority: "high", lastContact: "2026-03-17" },
  { id: "l3", name: "PureEssence Skincare", source: "Upwork", stage: "negotiation", value: 6000, assignee: "Shahid", notes: "E-commerce store, 200+ products", date: "2026-03-10", priority: "medium", lastContact: "2026-03-16" },
  { id: "l4", name: "Dr. Smith Clinic", source: "Cold Email", stage: "won", value: 3500, assignee: "Saima", notes: "Healthcare website, 10 pages", date: "2026-03-01", priority: "medium", lastContact: "2026-03-14" },
  { id: "l5", name: "Adventure Travel Co", source: "Upwork", stage: "new", value: 1800, assignee: "Muhammad", notes: "Travel agency site with booking API", date: "2026-03-19", priority: "low", lastContact: "2026-03-19" },
];

const DEFAULT_TICKETS = [
  { id: "t1", title: "Upload 12 portfolio items to agency", assignee: "Shahid", status: "in_progress", priority: "critical", due: "2026-03-22", category: "agency" },
  { id: "t2", title: "Fix response time - enable notifications", assignee: "Saima", status: "todo", priority: "critical", due: "2026-03-19", category: "profile" },
  { id: "t3", title: "Create 3 Project Catalog listings", assignee: "Khawar", status: "todo", priority: "high", due: "2026-03-25", category: "profile" },
  { id: "t4", title: "Rewrite profile title + overview", assignee: "Muhammad", status: "todo", priority: "high", due: "2026-03-21", category: "profile" },
  { id: "t5", title: "Close 10 stale contracts", assignee: "Shahid", status: "in_progress", priority: "critical", due: "2026-03-23", category: "profile" },
  { id: "t6", title: "Raise hourly rate to $25/hr", assignee: "Shahid", status: "todo", priority: "high", due: "2026-03-20", category: "pricing" },
  { id: "t7", title: "Record agency video introduction", assignee: "Shahid", status: "todo", priority: "medium", due: "2026-03-28", category: "agency" },
  { id: "t8", title: "Deliver Samurai Website project perfectly", assignee: "Saima", status: "in_progress", priority: "critical", due: "2026-03-30", category: "delivery" },
  { id: "t9", title: "Add WordPress portfolio items", assignee: "Muhammad", status: "todo", priority: "high", due: "2026-03-24", category: "profile" },
  { id: "t10", title: "Request reviews from 20 past clients", assignee: "Shahid", status: "todo", priority: "high", due: "2026-03-26", category: "reviews" },
  { id: "t11", title: "Create Project Catalog listings", assignee: "Muhammad", status: "todo", priority: "medium", due: "2026-03-27", category: "profile" },
  { id: "t12", title: "Set up ConvertKit email sequences", assignee: "Shahid", status: "todo", priority: "medium", due: "2026-04-01", category: "marketing" },
];

const DEFAULT_PROPOSALS = [
  { id: "p1", title: "WooCommerce Store for Pet Supplies", client: "PetWorld", budget: "$3,000", status: "sent", date: "2026-03-19", bidder: "Shahid" },
  { id: "p2", title: "Elementor Website Redesign", client: "BlueWave Media", budget: "$1,200", status: "viewed", date: "2026-03-18", bidder: "Khawar" },
  { id: "p3", title: "Custom WordPress Theme", client: "ArchStudio", budget: "$2,500", status: "interview", date: "2026-03-17", bidder: "Shahid" },
  { id: "p4", title: "Figma to WordPress Conversion", client: "StartupXYZ", budget: "$800", status: "sent", date: "2026-03-19", bidder: "Muhammad" },
  { id: "p5", title: "WordPress Plugin Development", client: "EduPlatform", budget: "$1,500", status: "won", date: "2026-03-15", bidder: "Shahid" },
];

const DEFAULT_DAILY = [
  { id: "d1", time: "08:00", task: "Review new Upwork job postings & filter best matches", done: false },
  { id: "d2", time: "08:30", task: "Write & submit 5-6 personalized proposals (batch 1)", done: false },
  { id: "d3", time: "10:30", task: "Follow up on active conversations & client messages", done: false },
  { id: "d4", time: "11:00", task: "Check team progress on task tickets", done: false },
  { id: "d5", time: "12:00", task: "Write & submit 3-4 proposals (batch 2)", done: false },
  { id: "d6", time: "14:00", task: "Respond to Upwork invitations & direct messages", done: false },
  { id: "d7", time: "15:00", task: "LinkedIn outreach: 15-20 connections + 10 comments", done: false },
  { id: "d8", time: "16:00", task: "Review proposal analytics & adjust strategy", done: false },
  { id: "d9", time: "17:00", task: "Team standup: 15 min check-in on all active projects", done: false },
  { id: "d10", time: "19:00", task: "Final check for high-value late-posted jobs (1-2 bids)", done: false },
];

const TEAM = [
  { name: "Shahid", role: "Owner / Lead", color: "#6C63FF", earned: "$100K+", jss: "90%", jobs: 242, badge: "Top Rated", rate: "$15→$25" },
  { name: "Khawar", role: "Sr. Developer", color: "#00C853", earned: "$3K+", jss: "92%", jobs: 9, badge: "Rising", rate: "$15→$20" },
  { name: "Saima", role: "WP Developer", color: "#FF6D00", earned: "$2K+", jss: "75%", jobs: 9, badge: "Fix JSS!", rate: "$14" },
  { name: "Muhammad", role: "Backend + AI", color: "#2979FF", earned: "$100+", jss: "100%", jobs: 2, badge: "New", rate: "$15" },
];

const FUNNEL_STAGES = [
  { id: "new", label: "New Leads", color: "#6C63FF", icon: "🆕" },
  { id: "proposal", label: "Proposal Sent", color: "#2979FF", icon: "📨" },
  { id: "negotiation", label: "Negotiation", color: "#FF6D00", icon: "🤝" },
  { id: "won", label: "Won", color: "#00C853", icon: "🏆" },
  { id: "lost", label: "Lost", color: "#D50000", icon: "❌" },
];

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

// ─── MAIN APP ───
export default function App() {
  const [tab, setTab] = useState("dashboard");
  const [leads, setLeads] = useState(DEFAULT_LEADS);
  const [tickets, setTickets] = useState(DEFAULT_TICKETS);
  const [proposals, setProposals] = useState(DEFAULT_PROPOSALS);
  const [daily, setDaily] = useState(DEFAULT_DAILY);
  const [loaded, setLoaded] = useState(false);
  const [showModal, setShowModal] = useState(null);

  // Load from storage
  useEffect(() => {
    (async () => {
      const [l, t, pr, d] = await Promise.all([
        S.get("104d-leads"), S.get("104d-tickets"), S.get("104d-proposals"), S.get("104d-daily"),
      ]);
      if (l) setLeads(l);
      if (t) setTickets(t);
      if (pr) setProposals(pr);
      if (d) setDaily(d);
      setLoaded(true);
    })();
  }, []);

  // Save on change
  useEffect(() => { if (loaded) S.set("104d-leads", leads); }, [leads, loaded]);
  useEffect(() => { if (loaded) S.set("104d-tickets", tickets); }, [tickets, loaded]);
  useEffect(() => { if (loaded) S.set("104d-proposals", proposals); }, [proposals, loaded]);
  useEffect(() => { if (loaded) S.set("104d-daily", daily); }, [daily, loaded]);

  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "crm", label: "CRM Pipeline", icon: "🧲" },
    { id: "proposals", label: "Proposals", icon: "📋" },
    { id: "tickets", label: "Task Tickets", icon: "🎫" },
    { id: "daily", label: "Daily Planner", icon: "📅" },
    { id: "team", label: "Team Hub", icon: "👥" },
    { id: "funnel", label: "Sales Funnel", icon: "⬇️" },
    { id: "tools", label: "Toolkit", icon: "🛠️" },
  ];

  return (
    <div style={{ fontFamily: "'Outfit', 'DM Sans', sans-serif", background: "#0b0e17", minHeight: "100vh", color: "#e2e8f0" }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet" />

      {/* Header */}
      <div style={{ padding: "20px 16px 12px", background: "linear-gradient(135deg, rgba(108,99,255,0.06), rgba(0,200,83,0.04))" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ fontFamily: "'JetBrains Mono'", fontSize: 11, letterSpacing: 3, color: "#6C63FF", fontWeight: 700 }}>104DIGITAL</div>
            <div style={{ width: 1, height: 16, background: "#2d3748" }} />
            <div style={{ fontSize: 13, color: "#64748b" }}>Upwork Command Center</div>
          </div>
          <div style={{ fontSize: 11, color: "#475569", fontFamily: "'JetBrains Mono'" }}>
            {new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric", year: "numeric" })}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, padding: "8px 12px", overflowX: "auto", borderBottom: "1px solid #1e293b" }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            padding: "8px 14px", borderRadius: 8, border: "none", cursor: "pointer", whiteSpace: "nowrap",
            background: tab === t.id ? "rgba(108,99,255,0.15)" : "transparent",
            color: tab === t.id ? "#a5b4fc" : "#64748b", fontSize: 12, fontWeight: 600,
            fontFamily: "'Outfit'", transition: "all 0.2s",
          }}><span style={{ marginRight: 5 }}>{t.icon}</span>{t.label}</button>
        ))}
      </div>

      <div style={{ padding: "16px 14px 40px", maxWidth: 1100, margin: "0 auto" }}>
        {tab === "dashboard" && <Dashboard leads={leads} tickets={tickets} proposals={proposals} daily={daily} />}
        {tab === "crm" && <CRM leads={leads} setLeads={setLeads} showModal={showModal} setShowModal={setShowModal} />}
        {tab === "proposals" && <Proposals proposals={proposals} setProposals={setProposals} />}
        {tab === "tickets" && <Tickets tickets={tickets} setTickets={setTickets} />}
        {tab === "daily" && <DailyPlanner daily={daily} setDaily={setDaily} />}
        {tab === "team" && <TeamHub />}
        {tab === "funnel" && <SalesFunnel leads={leads} />}
        {tab === "tools" && <Toolkit />}
      </div>

      <style>{`
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 5px; height: 5px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #2d3748; border-radius: 3px; }
        input, textarea, select { font-family: 'Outfit', sans-serif; }
      `}</style>
    </div>
  );
}

// ─── SHARED COMPONENTS ───
const Card = ({ children, style = {} }) => (
  <div style={{ background: "#111827", border: "1px solid #1e293b", borderRadius: 14, padding: 18, ...style }}>{children}</div>
);
const Badge = ({ text, color }) => (
  <span style={{ fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 5, background: `${color}18`, color, letterSpacing: 0.5, fontFamily: "'JetBrains Mono'" }}>{text}</span>
);
const Stat = ({ label, value, sub, color = "#6C63FF" }) => (
  <div style={{ flex: "1 1 120px", padding: "14px 12px", borderRadius: 12, background: `${color}08`, border: `1px solid ${color}20`, textAlign: "center" }}>
    <div style={{ fontSize: 10, color: "#64748b", letterSpacing: 0.8, marginBottom: 4 }}>{label}</div>
    <div style={{ fontSize: 22, fontWeight: 700, color, fontFamily: "'JetBrains Mono'" }}>{value}</div>
    {sub && <div style={{ fontSize: 10, color: "#475569", marginTop: 2 }}>{sub}</div>}
  </div>
);
const SectionTitle = ({ icon, title }) => (
  <div style={{ fontSize: 11, fontWeight: 700, color: "#6C63FF", letterSpacing: 2, marginBottom: 14, display: "flex", alignItems: "center", gap: 6 }}>
    <span>{icon}</span>{title}
  </div>
);
const Btn = ({ children, onClick, color = "#6C63FF", small = false, style = {} }) => (
  <button onClick={onClick} style={{
    padding: small ? "5px 10px" : "8px 16px", borderRadius: 8, border: `1px solid ${color}40`,
    background: `${color}15`, color, fontSize: small ? 11 : 12, fontWeight: 600, cursor: "pointer",
    fontFamily: "'Outfit'", transition: "all 0.2s", ...style,
  }}>{children}</button>
);

// ─── DASHBOARD ───
function Dashboard({ leads, tickets, proposals, daily }) {
  const wonRevenue = leads.filter(l => l.stage === "won").reduce((s, l) => s + l.value, 0);
  const pipeline = leads.filter(l => !["won", "lost"].includes(l.stage)).reduce((s, l) => s + l.value, 0);
  const openTickets = tickets.filter(t => t.status !== "done").length;
  const criticalTickets = tickets.filter(t => t.priority === "critical" && t.status !== "done").length;
  const dailyDone = daily.filter(d => d.done).length;
  const proposalsSent = proposals.filter(p => ["sent", "viewed"].includes(p.status)).length;
  const interviews = proposals.filter(p => p.status === "interview").length;

  return (
    <>
      <SectionTitle icon="📊" title="TODAY'S OVERVIEW" />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 20 }}>
        <Stat label="PIPELINE VALUE" value={`$${pipeline.toLocaleString()}`} color="#6C63FF" />
        <Stat label="REVENUE WON" value={`$${wonRevenue.toLocaleString()}`} color="#00C853" />
        <Stat label="ACTIVE LEADS" value={leads.filter(l => !["won", "lost"].includes(l.stage)).length} sub="in pipeline" color="#2979FF" />
        <Stat label="PROPOSALS ACTIVE" value={proposalsSent} sub={`${interviews} in interview`} color="#FF6D00" />
        <Stat label="OPEN TASKS" value={openTickets} sub={`${criticalTickets} critical`} color={criticalTickets > 0 ? "#D50000" : "#00BFA5"} />
        <Stat label="DAILY PROGRESS" value={`${dailyDone}/${daily.length}`} sub="tasks done" color="#00BFA5" />
      </div>

      {/* Critical Alerts */}
      {criticalTickets > 0 && (
        <Card style={{ border: "1px solid #D5000040", background: "#D5000008", marginBottom: 16 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#D50000", marginBottom: 8 }}>🚨 CRITICAL TASKS PENDING</div>
          {tickets.filter(t => t.priority === "critical" && t.status !== "done").map(t => (
            <div key={t.id} style={{ fontSize: 12, color: "#e2e8f0", padding: "4px 0", display: "flex", justifyContent: "space-between" }}>
              <span>{t.title}</span>
              <Badge text={t.assignee} color={TEAM.find(m => m.name === t.assignee)?.color || "#666"} />
            </div>
          ))}
        </Card>
      )}

      {/* Team Quick Stats */}
      <SectionTitle icon="👥" title="TEAM PERFORMANCE SNAPSHOT" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 10, marginBottom: 20 }}>
        {TEAM.map(m => (
          <Card key={m.name} style={{ borderLeft: `3px solid ${m.color}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: m.color }}>{m.name}</div>
              <Badge text={m.badge} color={m.badge === "Fix JSS!" ? "#D50000" : m.color} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
              <div><div style={{ fontSize: 9, color: "#64748b" }}>JSS</div><div style={{ fontSize: 13, fontWeight: 700, color: "#e2e8f0", fontFamily: "'JetBrains Mono'" }}>{m.jss}</div></div>
              <div><div style={{ fontSize: 9, color: "#64748b" }}>JOBS</div><div style={{ fontSize: 13, fontWeight: 700, color: "#e2e8f0", fontFamily: "'JetBrains Mono'" }}>{m.jobs}</div></div>
              <div><div style={{ fontSize: 9, color: "#64748b" }}>EARNED</div><div style={{ fontSize: 13, fontWeight: 700, color: "#e2e8f0", fontFamily: "'JetBrains Mono'" }}>{m.earned}</div></div>
              <div><div style={{ fontSize: 9, color: "#64748b" }}>RATE</div><div style={{ fontSize: 13, fontWeight: 700, color: "#e2e8f0", fontFamily: "'JetBrains Mono'" }}>{m.rate}</div></div>
            </div>
            <div style={{ marginTop: 8, fontSize: 10, color: "#64748b" }}>
              Tasks: {tickets.filter(t => t.assignee === m.name && t.status !== "done").length} open | Leads: {leads.filter(l => l.assignee === m.name && !["won", "lost"].includes(l.stage)).length} active
            </div>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <SectionTitle icon="⚡" title="QUICK ACTIONS" />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {["Add New Lead", "Create Proposal", "New Task Ticket", "Log Daily Win"].map((a, i) => (
          <Btn key={i} color={["#6C63FF", "#2979FF", "#FF6D00", "#00C853"][i]}>{a}</Btn>
        ))}
      </div>
    </>
  );
}

// ─── CRM PIPELINE ───
function CRM({ leads, setLeads }) {
  const [form, setForm] = useState(null);

  const moveStage = (id, newStage) => setLeads(leads.map(l => l.id === id ? { ...l, stage: newStage } : l));

  const addLead = () => {
    setForm({ id: uid(), name: "", source: "Upwork", stage: "new", value: 0, assignee: "Shahid", notes: "", date: new Date().toISOString().slice(0, 10), priority: "medium", lastContact: new Date().toISOString().slice(0, 10) });
  };

  const saveLead = () => {
    if (!form.name) return;
    setLeads(prev => {
      const exists = prev.find(l => l.id === form.id);
      return exists ? prev.map(l => l.id === form.id ? form : l) : [...prev, form];
    });
    setForm(null);
  };

  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <SectionTitle icon="🧲" title="CRM PIPELINE" />
        <Btn onClick={addLead} color="#00C853">+ New Lead</Btn>
      </div>

      {form && (
        <Card style={{ marginBottom: 16, border: "1px solid #6C63FF30" }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#6C63FF", marginBottom: 12 }}>
            {leads.find(l => l.id === form.id) ? "Edit" : "Add"} Lead
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 10 }}>
            {[
              { k: "name", label: "Client Name", type: "text" },
              { k: "value", label: "Deal Value ($)", type: "number" },
              { k: "source", label: "Source", type: "select", opts: ["Upwork", "LinkedIn", "Cold Email", "Referral", "Website", "Clutch", "Other"] },
              { k: "assignee", label: "Assignee", type: "select", opts: TEAM.map(t => t.name) },
              { k: "priority", label: "Priority", type: "select", opts: ["low", "medium", "high"] },
              { k: "stage", label: "Stage", type: "select", opts: FUNNEL_STAGES.map(s => s.id) },
            ].map(f => (
              <div key={f.k}>
                <div style={{ fontSize: 10, color: "#64748b", marginBottom: 4 }}>{f.label}</div>
                {f.type === "select" ? (
                  <select value={form[f.k]} onChange={e => setForm({ ...form, [f.k]: e.target.value })}
                    style={{ width: "100%", padding: "7px 10px", borderRadius: 8, border: "1px solid #2d3748", background: "#0f172a", color: "#e2e8f0", fontSize: 12 }}>
                    {f.opts.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                ) : (
                  <input type={f.type} value={form[f.k]} onChange={e => setForm({ ...form, [f.k]: f.type === "number" ? +e.target.value : e.target.value })}
                    style={{ width: "100%", padding: "7px 10px", borderRadius: 8, border: "1px solid #2d3748", background: "#0f172a", color: "#e2e8f0", fontSize: 12 }} />
                )}
              </div>
            ))}
          </div>
          <textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })}
            placeholder="Notes about this lead..."
            style={{ width: "100%", padding: "7px 10px", borderRadius: 8, border: "1px solid #2d3748", background: "#0f172a", color: "#e2e8f0", fontSize: 12, marginTop: 10, minHeight: 50, resize: "vertical" }} />
          <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
            <Btn onClick={saveLead} color="#00C853">Save</Btn>
            <Btn onClick={() => setForm(null)} color="#64748b">Cancel</Btn>
          </div>
        </Card>
      )}

      {/* Pipeline Columns */}
      <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 8 }}>
        {FUNNEL_STAGES.map(stage => {
          const stageLeads = leads.filter(l => l.stage === stage.id);
          const total = stageLeads.reduce((s, l) => s + l.value, 0);
          return (
            <div key={stage.id} style={{ minWidth: 220, flex: "1 1 220px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 10px", borderRadius: "10px 10px 0 0", background: `${stage.color}15`, borderBottom: `2px solid ${stage.color}` }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: stage.color }}>{stage.icon} {stage.label}</div>
                <div style={{ fontSize: 10, fontFamily: "'JetBrains Mono'", color: "#64748b" }}>${total.toLocaleString()}</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6, padding: "8px 0", minHeight: 100 }}>
                {stageLeads.map(lead => (
                  <Card key={lead.id} style={{ padding: 12, cursor: "pointer", borderLeft: `3px solid ${stage.color}` }}
                    onClick={() => setForm({ ...lead })}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0", marginBottom: 4 }}>{lead.name}</div>
                    <div style={{ fontSize: 11, color: "#64748b", marginBottom: 6 }}>{lead.notes}</div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 14, fontWeight: 700, color: stage.color, fontFamily: "'JetBrains Mono'" }}>${lead.value.toLocaleString()}</span>
                      <Badge text={lead.assignee} color={TEAM.find(t => t.name === lead.assignee)?.color || "#666"} />
                    </div>
                    <div style={{ display: "flex", gap: 4, marginTop: 8, flexWrap: "wrap" }}>
                      {FUNNEL_STAGES.filter(s => s.id !== lead.stage).map(s => (
                        <button key={s.id} onClick={e => { e.stopPropagation(); moveStage(lead.id, s.id); }}
                          style={{ fontSize: 9, padding: "2px 6px", borderRadius: 4, border: `1px solid ${s.color}30`, background: `${s.color}10`, color: s.color, cursor: "pointer" }}>
                          → {s.label}
                        </button>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

// ─── PROPOSALS ───
function Proposals({ proposals, setProposals }) {
  const [form, setForm] = useState(null);
  const statusColors = { sent: "#2979FF", viewed: "#FF6D00", interview: "#6C63FF", won: "#00C853", rejected: "#D50000" };

  const addProposal = () => setForm({ id: uid(), title: "", client: "", budget: "", status: "sent", date: new Date().toISOString().slice(0, 10), bidder: "Shahid" });
  const save = () => {
    if (!form.title) return;
    setProposals(prev => prev.find(p => p.id === form.id) ? prev.map(p => p.id === form.id ? form : p) : [...prev, form]);
    setForm(null);
  };

  const stats = {
    total: proposals.length,
    sent: proposals.filter(p => p.status === "sent").length,
    interview: proposals.filter(p => p.status === "interview").length,
    won: proposals.filter(p => p.status === "won").length,
    rate: proposals.length > 0 ? Math.round((proposals.filter(p => p.status === "won").length / proposals.length) * 100) : 0,
  };

  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <SectionTitle icon="📋" title="PROPOSAL TRACKER" />
        <Btn onClick={addProposal} color="#00C853">+ New Proposal</Btn>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 16 }}>
        <Stat label="TOTAL SENT" value={stats.total} color="#2979FF" />
        <Stat label="PENDING" value={stats.sent} color="#FF6D00" />
        <Stat label="IN INTERVIEW" value={stats.interview} color="#6C63FF" />
        <Stat label="WON" value={stats.won} color="#00C853" />
        <Stat label="WIN RATE" value={`${stats.rate}%`} color={stats.rate >= 20 ? "#00C853" : "#FF6D00"} />
      </div>

      {form && (
        <Card style={{ marginBottom: 16, border: "1px solid #2979FF30" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 10 }}>
            {[
              { k: "title", l: "Job Title" }, { k: "client", l: "Client" }, { k: "budget", l: "Budget" },
            ].map(f => (
              <div key={f.k}>
                <div style={{ fontSize: 10, color: "#64748b", marginBottom: 4 }}>{f.l}</div>
                <input value={form[f.k]} onChange={e => setForm({ ...form, [f.k]: e.target.value })}
                  style={{ width: "100%", padding: "7px 10px", borderRadius: 8, border: "1px solid #2d3748", background: "#0f172a", color: "#e2e8f0", fontSize: 12 }} />
              </div>
            ))}
            <div>
              <div style={{ fontSize: 10, color: "#64748b", marginBottom: 4 }}>Status</div>
              <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}
                style={{ width: "100%", padding: "7px 10px", borderRadius: 8, border: "1px solid #2d3748", background: "#0f172a", color: "#e2e8f0", fontSize: 12 }}>
                {Object.keys(statusColors).map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <div style={{ fontSize: 10, color: "#64748b", marginBottom: 4 }}>Bidder</div>
              <select value={form.bidder} onChange={e => setForm({ ...form, bidder: e.target.value })}
                style={{ width: "100%", padding: "7px 10px", borderRadius: 8, border: "1px solid #2d3748", background: "#0f172a", color: "#e2e8f0", fontSize: 12 }}>
                {TEAM.map(t => <option key={t.name}>{t.name}</option>)}
              </select>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
            <Btn onClick={save} color="#00C853">Save</Btn>
            <Btn onClick={() => setForm(null)} color="#64748b">Cancel</Btn>
          </div>
        </Card>
      )}

      {proposals.map(p => (
        <Card key={p.id} style={{ marginBottom: 8, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8, padding: 14, cursor: "pointer" }}
          onClick={() => setForm({ ...p })}>
          <div style={{ flex: "1 1 200px" }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0" }}>{p.title}</div>
            <div style={{ fontSize: 11, color: "#64748b" }}>{p.client} • {p.date}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: "#a5b4fc", fontFamily: "'JetBrains Mono'" }}>{p.budget}</span>
            <Badge text={p.status.toUpperCase()} color={statusColors[p.status] || "#666"} />
            <Badge text={p.bidder} color={TEAM.find(t => t.name === p.bidder)?.color || "#666"} />
            <select value={p.status} onClick={e => e.stopPropagation()}
              onChange={e => setProposals(proposals.map(x => x.id === p.id ? { ...x, status: e.target.value } : x))}
              style={{ padding: "3px 6px", borderRadius: 6, border: "1px solid #2d3748", background: "#0f172a", color: "#e2e8f0", fontSize: 10 }}>
              {Object.keys(statusColors).map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        </Card>
      ))}
    </>
  );
}

// ─── TASK TICKETS ───
function Tickets({ tickets, setTickets }) {
  const [filter, setFilter] = useState("all");
  const [form, setForm] = useState(null);
  const catColors = { agency: "#6C63FF", profile: "#2979FF", pricing: "#FF6D00", delivery: "#00C853", reviews: "#00BFA5", marketing: "#AA00FF" };
  const prioColors = { critical: "#D50000", high: "#FF6D00", medium: "#FFD600", low: "#00BFA5" };
  const statusIcons = { todo: "⬜", in_progress: "🔵", done: "✅" };

  const toggleStatus = (id) => setTickets(tickets.map(t => {
    if (t.id !== id) return t;
    const next = { todo: "in_progress", in_progress: "done", done: "todo" };
    return { ...t, status: next[t.status] };
  }));

  const addTicket = () => setForm({ id: uid(), title: "", assignee: "Shahid", status: "todo", priority: "medium", due: "", category: "agency" });
  const save = () => {
    if (!form.title) return;
    setTickets(prev => prev.find(t => t.id === form.id) ? prev.map(t => t.id === form.id ? form : t) : [...prev, form]);
    setForm(null);
  };

  const filtered = filter === "all" ? tickets : tickets.filter(t => t.assignee === filter);

  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
        <SectionTitle icon="🎫" title="TASK TICKETS" />
        <Btn onClick={addTicket} color="#00C853">+ New Ticket</Btn>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 6, marginBottom: 14, flexWrap: "wrap" }}>
        {["all", ...TEAM.map(t => t.name)].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding: "5px 12px", borderRadius: 6, border: "none", cursor: "pointer",
            background: filter === f ? "rgba(108,99,255,0.2)" : "#1e293b", color: filter === f ? "#a5b4fc" : "#64748b",
            fontSize: 11, fontWeight: 600,
          }}>{f === "all" ? "All" : f}</button>
        ))}
      </div>

      {form && (
        <Card style={{ marginBottom: 14, border: "1px solid #FF6D0030" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 10 }}>
            <div style={{ gridColumn: "1 / -1" }}>
              <div style={{ fontSize: 10, color: "#64748b", marginBottom: 4 }}>Task Title</div>
              <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
                style={{ width: "100%", padding: "7px 10px", borderRadius: 8, border: "1px solid #2d3748", background: "#0f172a", color: "#e2e8f0", fontSize: 12 }} />
            </div>
            {[
              { k: "assignee", l: "Assignee", opts: TEAM.map(t => t.name) },
              { k: "priority", l: "Priority", opts: Object.keys(prioColors) },
              { k: "category", l: "Category", opts: Object.keys(catColors) },
            ].map(f => (
              <div key={f.k}>
                <div style={{ fontSize: 10, color: "#64748b", marginBottom: 4 }}>{f.l}</div>
                <select value={form[f.k]} onChange={e => setForm({ ...form, [f.k]: e.target.value })}
                  style={{ width: "100%", padding: "7px 10px", borderRadius: 8, border: "1px solid #2d3748", background: "#0f172a", color: "#e2e8f0", fontSize: 12 }}>
                  {f.opts.map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
            ))}
            <div>
              <div style={{ fontSize: 10, color: "#64748b", marginBottom: 4 }}>Due Date</div>
              <input type="date" value={form.due} onChange={e => setForm({ ...form, due: e.target.value })}
                style={{ width: "100%", padding: "7px 10px", borderRadius: 8, border: "1px solid #2d3748", background: "#0f172a", color: "#e2e8f0", fontSize: 12 }} />
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
            <Btn onClick={save} color="#00C853">Save</Btn>
            <Btn onClick={() => setForm(null)} color="#64748b">Cancel</Btn>
          </div>
        </Card>
      )}

      {["critical", "high", "medium", "low"].map(prio => {
        const items = filtered.filter(t => t.priority === prio);
        if (items.length === 0) return null;
        return (
          <div key={prio} style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: prioColors[prio], letterSpacing: 1.5, marginBottom: 6, textTransform: "uppercase" }}>
              {prio} PRIORITY ({items.filter(t => t.status !== "done").length} open)
            </div>
            {items.map(t => (
              <div key={t.id} style={{
                display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", marginBottom: 4,
                borderRadius: 10, background: t.status === "done" ? "#0f172a" : "#111827",
                border: `1px solid ${t.status === "done" ? "#1e293b" : prioColors[prio] + "30"}`,
                opacity: t.status === "done" ? 0.5 : 1, cursor: "pointer",
              }} onClick={() => setForm({ ...t })}>
                <span style={{ fontSize: 16, cursor: "pointer" }} onClick={e => { e.stopPropagation(); toggleStatus(t.id); }}>
                  {statusIcons[t.status]}
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 500, color: t.status === "done" ? "#475569" : "#e2e8f0", textDecoration: t.status === "done" ? "line-through" : "none" }}>{t.title}</div>
                  <div style={{ fontSize: 10, color: "#475569", marginTop: 2 }}>Due: {t.due}</div>
                </div>
                <Badge text={t.category} color={catColors[t.category] || "#666"} />
                <Badge text={t.assignee} color={TEAM.find(m => m.name === t.assignee)?.color || "#666"} />
              </div>
            ))}
          </div>
        );
      })}
    </>
  );
}

// ─── DAILY PLANNER ───
function DailyPlanner({ daily, setDaily }) {
  const toggle = (id) => setDaily(daily.map(d => d.id === id ? { ...d, done: !d.done } : d));
  const done = daily.filter(d => d.done).length;
  const pct = Math.round((done / daily.length) * 100);
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (!newTask.trim()) return;
    setDaily([...daily, { id: uid(), time: "--:--", task: newTask, done: false }]);
    setNewTask("");
  };

  return (
    <>
      <SectionTitle icon="📅" title="DAILY BIDDER WORKFLOW" />
      {/* Progress */}
      <Card style={{ marginBottom: 16, background: `linear-gradient(135deg, #6C63FF08, #00C85308)` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0" }}>Today's Progress</div>
          <div style={{ fontSize: 18, fontWeight: 800, color: pct === 100 ? "#00C853" : "#6C63FF", fontFamily: "'JetBrains Mono'" }}>{pct}%</div>
        </div>
        <div style={{ height: 8, borderRadius: 4, background: "#1e293b", overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${pct}%`, borderRadius: 4, background: pct === 100 ? "#00C853" : "linear-gradient(90deg, #6C63FF, #2979FF)", transition: "width 0.5s ease" }} />
        </div>
        <div style={{ fontSize: 11, color: "#64748b", marginTop: 6 }}>{done} of {daily.length} tasks completed</div>
      </Card>

      {daily.map(d => (
        <div key={d.id} onClick={() => toggle(d.id)} style={{
          display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", marginBottom: 4,
          borderRadius: 10, background: d.done ? "#0f172a" : "#111827", border: "1px solid #1e293b",
          cursor: "pointer", opacity: d.done ? 0.5 : 1, transition: "all 0.2s",
        }}>
          <div style={{ fontSize: 18 }}>{d.done ? "✅" : "⬜"}</div>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#6C63FF", fontFamily: "'JetBrains Mono'", minWidth: 48 }}>{d.time}</div>
          <div style={{ fontSize: 13, color: d.done ? "#475569" : "#e2e8f0", textDecoration: d.done ? "line-through" : "none", flex: 1 }}>{d.task}</div>
        </div>
      ))}

      {/* Add task */}
      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <input value={newTask} onChange={e => setNewTask(e.target.value)} placeholder="Add a task..."
          onKeyDown={e => e.key === "Enter" && addTask()}
          style={{ flex: 1, padding: "8px 12px", borderRadius: 8, border: "1px solid #2d3748", background: "#0f172a", color: "#e2e8f0", fontSize: 12 }} />
        <Btn onClick={addTask} color="#00C853">Add</Btn>
      </div>

      {/* Reset */}
      <div style={{ marginTop: 12, textAlign: "center" }}>
        <Btn onClick={() => setDaily(daily.map(d => ({ ...d, done: false })))} color="#64748b" small>Reset All Tasks</Btn>
      </div>
    </>
  );
}

// ─── TEAM HUB ───
function TeamHub() {
  return (
    <>
      <SectionTitle icon="👥" title="TEAM PROFILES & GROWTH TARGETS" />
      {TEAM.map(m => (
        <Card key={m.name} style={{ marginBottom: 12, borderLeft: `4px solid ${m.color}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
            <div>
              <div style={{ fontSize: 18, fontWeight: 700, color: m.color }}>{m.name}</div>
              <div style={{ fontSize: 12, color: "#64748b" }}>{m.role}</div>
            </div>
            <Badge text={m.badge} color={m.badge === "Fix JSS!" ? "#D50000" : m.color} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))", gap: 8 }}>
            {[
              { l: "Earned", v: m.earned },
              { l: "JSS", v: m.jss },
              { l: "Jobs", v: m.jobs },
              { l: "Rate Change", v: m.rate },
            ].map((s, i) => (
              <div key={i} style={{ padding: "8px 10px", borderRadius: 8, background: "#0f172a", textAlign: "center" }}>
                <div style={{ fontSize: 9, color: "#64748b", letterSpacing: 0.5 }}>{s.l}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#e2e8f0", fontFamily: "'JetBrains Mono'" }}>{s.v}</div>
              </div>
            ))}
          </div>
          {/* Action items */}
          <div style={{ marginTop: 12, fontSize: 11 }}>
            <div style={{ fontWeight: 700, color: m.color, marginBottom: 4 }}>Priority Actions:</div>
            {({
              Shahid: ["Raise rate to $25/hr NOW", "Close 10+ stale contracts", "Route $500+ jobs to agency", "Request 20 reviews", "Focus on $1K+ projects only"],
              Khawar: ["Create 3 Project Catalog listings", "Bid 5-8 jobs/day ($300+)", "Complete WIX project for big review", "Add portfolio items", "Target Rising Talent badge"],
              Saima: ["FIX RESPONSE TIME TODAY", "Deliver 5 active jobs perfectly", "No new jobs until JSS >85%", "Request reviews from every delivery", "Only take WP/Elementor projects"],
              Muhammad: ["Rewrite title & overview", "Add WordPress portfolio items", "Bid 8-10/day (use 622 connects)", "Respond within 4 hours", "Build to 10 jobs in 60 days"],
            }[m.name] || []).map((a, i) => (
              <div key={i} style={{ padding: "4px 0", color: "#94a3b8", display: "flex", gap: 6, alignItems: "flex-start" }}>
                <span style={{ color: m.color }}>•</span>{a}
              </div>
            ))}
          </div>
        </Card>
      ))}
    </>
  );
}

// ─── SALES FUNNEL ───
function SalesFunnel({ leads }) {
  const stages = FUNNEL_STAGES.filter(s => s.id !== "lost");
  return (
    <>
      <SectionTitle icon="⬇️" title="SALES FUNNEL VISUALIZATION" />
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0, marginBottom: 24 }}>
        {stages.map((s, i) => {
          const count = leads.filter(l => l.stage === s.id).length;
          const value = leads.filter(l => l.stage === s.id).reduce((sum, l) => sum + l.value, 0);
          const w = 100 - i * 17;
          return (
            <div key={s.id} style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
              {i > 0 && <div style={{ width: 2, height: 12, background: `${s.color}40` }} />}
              <div style={{
                width: `${w}%`, minWidth: 200, padding: "16px 20px", borderRadius: 12,
                background: `${s.color}12`, border: `1.5px solid ${s.color}35`,
                display: "flex", justifyContent: "space-between", alignItems: "center",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 20 }}>{s.icon}</span>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: s.color }}>{s.label}</div>
                    <div style={{ fontSize: 11, color: "#64748b" }}>{count} lead{count !== 1 ? "s" : ""}</div>
                  </div>
                </div>
                <div style={{ fontSize: 18, fontWeight: 700, color: s.color, fontFamily: "'JetBrains Mono'" }}>
                  ${value.toLocaleString()}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Conversion Rates */}
      <Card>
        <div style={{ fontSize: 11, fontWeight: 700, color: "#6C63FF", letterSpacing: 1.5, marginBottom: 12 }}>UPWORK CONVERSION BENCHMARKS</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 10 }}>
          {[
            { l: "Proposals → Response", v: "20-30%", t: "Target", c: "#6C63FF" },
            { l: "Response → Interview", v: "50-60%", t: "Target", c: "#2979FF" },
            { l: "Interview → Close", v: "25-35%", t: "Target", c: "#FF6D00" },
            { l: "Client → Repeat", v: "40-50%", t: "Target", c: "#00C853" },
          ].map((b, i) => (
            <div key={i} style={{ padding: 12, borderRadius: 10, background: `${b.c}08`, border: `1px solid ${b.c}20`, textAlign: "center" }}>
              <div style={{ fontSize: 9, color: "#64748b", letterSpacing: 0.5 }}>{b.l}</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: b.c, fontFamily: "'JetBrains Mono'" }}>{b.v}</div>
              <div style={{ fontSize: 9, color: "#475569" }}>{b.t}</div>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}

// ─── TOOLKIT ───
function Toolkit() {
  const tools = [
    { cat: "PROPOSAL TEMPLATES", icon: "📝", color: "#6C63FF", items: [
      { name: "5-Part Proposal Formula", desc: "Hook → Experience → Solution → Differentiator → CTA. Copy and customize for every bid." },
      { name: "Quick Fix Proposal", desc: "For $100-$500 jobs: 'I've done this exact thing X times. Here's how I'll fix it in [timeline]. Let's chat.'" },
      { name: "Premium Project Proposal", desc: "For $1K+ jobs: Detailed approach, timeline, milestones, portfolio links, Calendly CTA." },
      { name: "Follow-Up Message", desc: "Send 48hrs after proposal: 'Hi [name], wanted to check if you had questions about my approach. Happy to hop on a quick call.'" },
    ]},
    { cat: "EMAIL SEQUENCES", icon: "✉️", color: "#2979FF", items: [
      { name: "Welcome Sequence (5 emails)", desc: "Day 0: Lead magnet delivery → Day 2: Case study → Day 5: Value tip → Day 8: Testimonial → Day 12: Soft CTA" },
      { name: "Cold Outreach (3 emails)", desc: "Day 1: Loom video audit → Day 4: Case study follow-up → Day 8: Final offer with urgency" },
      { name: "Post-Project (5 emails)", desc: "Day 0: Thank you + review request → Day 7: Check-in → Day 30: Health check → Day 60: Upsell → Day 90: Referral ask" },
      { name: "Re-engagement", desc: "For cold leads: 'Hey [name], we just finished a project similar to yours. Here's the result: [link]. Still interested?'" },
    ]},
    { cat: "RESPONSE TEMPLATES", icon: "💬", color: "#00BFA5", items: [
      { name: "Review Request", desc: "'Thank you for the great project! Would you mind leaving a quick review? It helps us serve more clients like you. Here's the link: [link]'" },
      { name: "Price Objection", desc: "'I understand budget is a concern. Let me show you the ROI: our last similar project generated [X result]. The investment pays for itself in [timeframe].'" },
      { name: "Scope Creep Response", desc: "'Happy to add that! It falls outside our original scope. I can do it for an additional $[X] or we can plan it as Phase 2.'" },
      { name: "Delay Communication", desc: "'Quick update: [feature] is taking a bit longer due to [reason]. New ETA is [date]. Everything else is on track. Thanks for your patience!'" },
    ]},
    { cat: "WEEKLY CHECKLISTS", icon: "✅", color: "#FF6D00", items: [
      { name: "Monday", desc: "Review pipeline, plan weekly bids, check team tickets, send 10+ proposals" },
      { name: "Tuesday-Thursday", desc: "8-12 proposals/day, follow up on interviews, deliver active projects, LinkedIn outreach" },
      { name: "Friday", desc: "Weekly metrics review, request reviews, update portfolio, plan next week" },
      { name: "Weekend", desc: "2-4 proposals on high-value late posts, content creation, strategy review" },
    ]},
    { cat: "KPI TRACKING", icon: "📊", color: "#00C853", items: [
      { name: "Daily KPIs", desc: "Proposals sent (target: 8-12), Response rate, Messages answered (<4hr), Revenue booked" },
      { name: "Weekly KPIs", desc: "Interviews (target: 5-8), Projects won (target: 2-3), Reviews received, Pipeline value" },
      { name: "Monthly KPIs", desc: "Revenue ($10K-20K target), New clients (6-8), JSS scores, Agency vs personal split" },
      { name: "Quarterly Review", desc: "Total revenue, top performing channels, rate increases, team growth, next quarter plan" },
    ]},
    { cat: "GROWTH HACKS", icon: "🚀", color: "#AA00FF", items: [
      { name: "Boosted Proposals", desc: "Spend $5-10 boosting your top 3 proposals/week. Boosted proposals appear first and win 2x more." },
      { name: "Video Proposals", desc: "Record a 60-sec Loom for $2K+ projects showing your relevant work. 3x higher response rate." },
      { name: "Project Catalog SEO", desc: "Use exact client search terms in catalog titles: 'WordPress Website Development' not 'Web Dev Services'" },
      { name: "Strategic Connects", desc: "Don't bid on everything. 6 connects on a $5K job > 2 connects on a $200 job. Invest connects wisely." },
      { name: "Agency Cross-Sell", desc: "When winning WordPress jobs, mention: 'We also have a backend/AI team.' Plant seeds for bigger projects." },
      { name: "Review Stacking", desc: "After every good delivery, ask: Upwork review + Google review + Clutch review. Triple the impact of one happy client." },
    ]},
  ];

  return (
    <>
      <SectionTitle icon="🛠️" title="BUSINESS DEVELOPMENT TOOLKIT" />
      <div style={{ fontSize: 12, color: "#64748b", marginBottom: 16 }}>Templates, checklists, and growth tactics — everything you need at your fingertips.</div>

      {tools.map(cat => (
        <Card key={cat.cat} style={{ marginBottom: 12, borderTop: `3px solid ${cat.color}` }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: cat.color, letterSpacing: 1.5, marginBottom: 12, display: "flex", alignItems: "center", gap: 6 }}>
            <span>{cat.icon}</span>{cat.cat}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 8 }}>
            {cat.items.map((item, i) => (
              <div key={i} style={{ padding: "12px 14px", borderRadius: 10, background: `${cat.color}06`, border: `1px solid ${cat.color}15` }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#e2e8f0", marginBottom: 4 }}>{item.name}</div>
                <div style={{ fontSize: 11, color: "#8892b0", lineHeight: 1.5 }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </Card>
      ))}

      {/* Recommended Tools */}
      <Card style={{ marginTop: 16, borderTop: "3px solid #FFD600" }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#FFD600", letterSpacing: 1.5, marginBottom: 12 }}>⭐ RECOMMENDED TOOL STACK</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 8 }}>
          {[
            { n: "HubSpot CRM", d: "Free lead & deal tracking", c: "#FF7A59" },
            { n: "ConvertKit", d: "Email automation sequences", c: "#FB6970" },
            { n: "Loom", d: "Video proposals & audits", c: "#625DF5" },
            { n: "Calendly", d: "Meeting scheduling", c: "#006BFF" },
            { n: "PandaDoc", d: "Proposals with e-signatures", c: "#65C68A" },
            { n: "Canva Pro", d: "Social media & presentations", c: "#00C4CC" },
            { n: "Ahrefs", d: "SEO research & tracking", c: "#FF8C00" },
            { n: "Buffer", d: "Social media scheduling", c: "#168EEA" },
            { n: "Notion", d: "Team wiki & SOPs", c: "#e2e8f0" },
            { n: "Slack", d: "Team communication", c: "#4A154B" },
            { n: "Toggl Track", d: "Time tracking for hourly", c: "#E57CD8" },
            { n: "Zapier", d: "Automate everything", c: "#FF4A00" },
          ].map((t, i) => (
            <div key={i} style={{ padding: "10px 12px", borderRadius: 8, background: `${t.c}08`, border: `1px solid ${t.c}20` }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: t.c }}>{t.n}</div>
              <div style={{ fontSize: 10, color: "#64748b", marginTop: 2 }}>{t.d}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Reset */}
      <div style={{ marginTop: 20, textAlign: "center" }}>
        <Btn onClick={async () => {
          if (confirm("Reset all data to defaults? This cannot be undone.")) {
            await Promise.all([S.set("104d-leads", DEFAULT_LEADS), S.set("104d-tickets", DEFAULT_TICKETS), S.set("104d-proposals", DEFAULT_PROPOSALS), S.set("104d-daily", DEFAULT_DAILY)]);
            window.location.reload();
          }
        }} color="#D50000" small>🔄 Reset All Data to Defaults</Btn>
      </div>
    </>
  );
}
