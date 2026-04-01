import { useState, useEffect, useRef } from "react";

const STAGES = [
  {
    id: "awareness",
    name: "AWARENESS",
    subtitle: "Attract Strangers",
    color: "#6C63FF",
    gradient: "linear-gradient(135deg, #6C63FF, #8B83FF)",
    icon: "👁",
    width: 100,
    channels: [
      { name: "Google SEO", detail: "Blog posts, service pages, local SEO targeting Melbourne keywords", metric: "5,000+ monthly visitors" },
      { name: "Google Ads", detail: "Search campaigns targeting 'web design Melbourne', 'WordPress developer'", metric: "$1,500–$2,500/mo spend" },
      { name: "LinkedIn Content", detail: "4–5 posts/week: case studies, tips, behind-the-scenes, carousels", metric: "500+ impressions/post" },
      { name: "Instagram & Facebook", detail: "Portfolio showcases, Reels, design tips, client testimonials", metric: "2,000+ reach/week" },
      { name: "Upwork Presence", detail: "Optimized agency profile, 8–12 proposals/day, Project Catalog", metric: "200+ proposals/month" },
      { name: "Clutch & Directories", detail: "Clutch, DesignRush, GoodFirms profiles with verified reviews", metric: "3–5 inbound leads/mo" },
      { name: "Cold Email Outreach", detail: "100–200 personalized emails/week with Loom video audits", metric: "5–10% response rate" },
    ],
    metrics: { visitors: "8,000–12,000/mo", touchpoints: "15,000+/mo" },
    conversionRate: "100%",
    kpi: "Monthly Touchpoints",
  },
  {
    id: "interest",
    name: "INTEREST",
    subtitle: "Convert to Leads",
    color: "#2979FF",
    gradient: "linear-gradient(135deg, #2979FF, #448AFF)",
    icon: "🧲",
    width: 82,
    channels: [
      { name: "Free Website Audit", detail: "Automated performance report + personalized Loom video walkthrough", metric: "Primary lead magnet" },
      { name: "Lead Magnets", detail: "'2026 Website Cost Guide', 'SEO Starter Kit', '10-Point Redesign Checklist'", metric: "15–20% opt-in rate" },
      { name: "Upwork Responses", detail: "Clients responding to proposals → move to interview/chat stage", metric: "20–30% response rate" },
      { name: "Website Contact Form", detail: "Get A Quote form + Calendly booking widget on every page", metric: "3–5% form fill rate" },
      { name: "Social DM Conversations", detail: "LinkedIn/Instagram DMs from engaged followers asking about services", metric: "10–15 conversations/week" },
    ],
    metrics: { leads: "80–120/mo", emails: "500+ list by Month 3" },
    conversionRate: "8–12%",
    kpi: "Leads Captured",
  },
  {
    id: "evaluation",
    name: "EVALUATION",
    subtitle: "Nurture & Educate",
    color: "#00BFA5",
    gradient: "linear-gradient(135deg, #00BFA5, #1DE9B6)",
    icon: "🔍",
    width: 64,
    channels: [
      { name: "Email Nurture Sequence", detail: "5-email series: Welcome → Case Study → Value Tip → Testimonial → Offer", metric: "35–45% open rate" },
      { name: "Retargeting Ads", detail: "Facebook/Instagram/Google retargeting with case studies & testimonials", metric: "$300–$500/mo spend" },
      { name: "Case Study Showcase", detail: "Detailed project breakdowns: client goal → solution → measurable results", metric: "3–5 published studies" },
      { name: "Upwork Chat Nurturing", detail: "Detailed responses, portfolio links, quick Loom demos of relevant work", metric: "60% interview-to-call rate" },
      { name: "Social Proof Engine", detail: "Google reviews, Clutch reviews, client video testimonials, before/after showcases", metric: "25+ total reviews" },
    ],
    metrics: { qualified: "25–40/mo", engaged: "50–60% of leads" },
    conversionRate: "30–40%",
    kpi: "Qualified Leads",
  },
  {
    id: "decision",
    name: "DECISION",
    subtitle: "Close the Deal",
    color: "#FF6D00",
    gradient: "linear-gradient(135deg, #FF6D00, #FF9100)",
    icon: "🤝",
    width: 46,
    channels: [
      { name: "Discovery Call (15 min)", detail: "Calendly-booked call: understand goals, budget, timeline, pain points", metric: "15–20 calls/month" },
      { name: "Custom Proposal (24hr)", detail: "PandaDoc proposal within 24 hours: scope, timeline, 3-tier pricing, portfolio", metric: "85% delivery rate" },
      { name: "Live Demo / Walkthrough", detail: "Screen-share showing similar projects, explain process, answer objections", metric: "For projects $5K+" },
      { name: "Objection Handling", detail: "Price: show ROI. Trust: show reviews. Timeline: show process. Competition: show quality.", metric: "Handle top 5 objections" },
      { name: "Contract & Onboarding", detail: "E-sign contract, 50% deposit, welcome pack, kickoff call within 48 hours", metric: "< 3 days to start" },
    ],
    metrics: { proposals: "12–18/mo", closed: "4–8/mo" },
    conversionRate: "25–35%",
    kpi: "Deals Closed",
  },
  {
    id: "retention",
    name: "RETENTION",
    subtitle: "Maximize Lifetime Value",
    color: "#00C853",
    gradient: "linear-gradient(135deg, #00C853, #69F0AE)",
    icon: "💎",
    width: 32,
    channels: [
      { name: "30-Day Health Check", detail: "Free website performance check 30 days post-launch → leads to maintenance pitch", metric: "70% accept rate" },
      { name: "Monthly Maintenance Plans", detail: "$150–$500/mo: updates, backups, security, speed optimization, minor edits", metric: "$3K–$8K MRR target" },
      { name: "SEO Retainer Upsell", detail: "$800–$2,500/mo ongoing SEO: content, backlinks, technical optimization, reporting", metric: "$5K–$15K MRR target" },
      { name: "Quarterly Business Reviews", detail: "Review website analytics, suggest improvements, present Phase 2/3 opportunities", metric: "40% upsell rate" },
      { name: "Referral Program", detail: "10–15% commission for referrals that convert. Quarterly referral prompt emails.", metric: "3–5 referrals/month" },
    ],
    metrics: { retained: "60–70%", mrr: "$10K–$25K by Month 12" },
    conversionRate: "60–70%",
    kpi: "Repeat & Referral Revenue",
  },
];

const AUTOMATIONS = [
  { trigger: "Visitor downloads lead magnet", action: "Auto-enroll in 5-email nurture sequence", tool: "ConvertKit", stage: "interest → evaluation" },
  { trigger: "Lead opens 3+ emails", action: "Tag as 'warm lead' → trigger personal outreach", tool: "CRM + ConvertKit", stage: "evaluation → decision" },
  { trigger: "Upwork client responds to proposal", action: "Log in CRM → send portfolio link → schedule call", tool: "HubSpot CRM", stage: "interest → decision" },
  { trigger: "Prospect visits pricing page 2+ times", action: "Trigger retargeting ads + send personalized email", tool: "GA4 + Facebook Ads", stage: "evaluation → decision" },
  { trigger: "Proposal sent but no response (3 days)", action: "Auto follow-up email with case study", tool: "PandaDoc + ConvertKit", stage: "decision" },
  { trigger: "Project delivered successfully", action: "Send review request → schedule 30-day health check → add to referral sequence", tool: "CRM + Calendar", stage: "decision → retention" },
  { trigger: "Client inactive for 60 days", action: "Trigger re-engagement email with new portfolio + special offer", tool: "ConvertKit", stage: "retention" },
  { trigger: "Referral form submitted", action: "Auto-notify BD team → send thank-you to referrer → begin outreach to referred contact", tool: "CRM + Email", stage: "retention → awareness" },
];

const EmailSequence = ({ sequence, color }) => (
  <div style={{ display: "flex", gap: 12, overflowX: "auto", padding: "8px 0" }}>
    {sequence.map((email, i) => (
      <div key={i} style={{
        minWidth: 180, padding: "14px 16px", borderRadius: 12,
        background: `${color}12`, border: `1px solid ${color}30`,
        position: "relative",
      }}>
        <div style={{ fontSize: 10, fontWeight: 700, color, letterSpacing: 1, marginBottom: 6 }}>
          {email.day}
        </div>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#1a1a2e", marginBottom: 4 }}>{email.subject}</div>
        <div style={{ fontSize: 11, color: "#666", lineHeight: 1.4 }}>{email.content}</div>
        {i < sequence.length - 1 && (
          <div style={{
            position: "absolute", right: -18, top: "50%", transform: "translateY(-50%)",
            fontSize: 16, color: color, fontWeight: 700, zIndex: 2,
          }}>→</div>
        )}
      </div>
    ))}
  </div>
);

const WELCOME_SEQUENCE = [
  { day: "DAY 0", subject: "Welcome + Free Audit", content: "Deliver lead magnet. Introduce 104Digital. Set expectations for the sequence." },
  { day: "DAY 2", subject: "Case Study Email", content: "Share your best project story. Show before/after results with real numbers." },
  { day: "DAY 5", subject: "Value Tip", content: "3 quick wins they can implement today to improve their website performance." },
  { day: "DAY 8", subject: "Social Proof", content: "Client testimonial + Google review screenshot. Build trust and credibility." },
  { day: "DAY 12", subject: "Soft Offer", content: "Invite to a free 15-min consultation. Include Calendly link. Create gentle urgency." },
];

const COLD_SEQUENCE = [
  { day: "DAY 1", subject: "Loom Video Audit", content: "60-sec personalized video reviewing their website. 3 specific improvement suggestions." },
  { day: "DAY 4", subject: "Case Study Follow-up", content: "Share a relevant case study. 'We helped [similar business] achieve [result].'" },
  { day: "DAY 8", subject: "Final Value + Offer", content: "One more tip + limited-time offer (free consultation or discounted audit)." },
];

const POST_PROJECT = [
  { day: "DAY 0", subject: "Thank You + Review", content: "Thank client. Deliver final files. Request Google/Clutch/Upwork review." },
  { day: "DAY 7", subject: "Quick Check-in", content: "How's the site performing? Any questions? Here if you need anything." },
  { day: "DAY 30", subject: "Health Check Offer", content: "Free 30-day website health check. Leads naturally to maintenance pitch." },
  { day: "DAY 60", subject: "Growth Opportunity", content: "New feature suggestion based on their site analytics. SEO retainer pitch." },
  { day: "DAY 90", subject: "Referral Ask", content: "Know anyone who needs a website? 10–15% referral bonus for you." },
];

export default function SalesFunnel() {
  const [activeStage, setActiveStage] = useState(null);
  const [activeTab, setActiveTab] = useState("funnel");
  const [hoveredChannel, setHoveredChannel] = useState(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimated(true), 100);
  }, []);

  const tabs = [
    { id: "funnel", label: "Sales Funnel", icon: "⬇" },
    { id: "automations", label: "Automations", icon: "⚡" },
    { id: "emails", label: "Email Sequences", icon: "✉" },
    { id: "metrics", label: "Revenue Calculator", icon: "📊" },
  ];

  return (
    <div style={{
      fontFamily: "'DM Sans', 'Poppins', sans-serif",
      background: "linear-gradient(180deg, #0a0a1a 0%, #0f1529 40%, #0a0a1a 100%)",
      minHeight: "100vh", color: "#e0e0e0", padding: "0",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,500;0,9..40,700;1,9..40,400&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet" />

      {/* Header */}
      <div style={{
        padding: "40px 24px 20px", textAlign: "center",
        background: "linear-gradient(180deg, rgba(108,99,255,0.08) 0%, transparent 100%)",
      }}>
        <div style={{
          fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 4,
          color: "#6C63FF", marginBottom: 8, fontWeight: 700,
        }}>104DIGITAL</div>
        <h1 style={{
          fontSize: "clamp(26px, 5vw, 38px)", fontWeight: 700, margin: "0 0 8px",
          background: "linear-gradient(135deg, #fff 0%, #a5b4fc 100%)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          lineHeight: 1.2,
        }}>Complete Sales Funnel</h1>
        <p style={{ fontSize: 14, color: "#8892b0", maxWidth: 500, margin: "0 auto", lineHeight: 1.5 }}>
          From stranger to loyal client — every touchpoint, automation, and metric mapped out
        </p>
      </div>

      {/* Tabs */}
      <div style={{
        display: "flex", gap: 6, padding: "0 16px", justifyContent: "center",
        flexWrap: "wrap", marginBottom: 24,
      }}>
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => { setActiveTab(tab.id); setActiveStage(null); }}
            style={{
              padding: "10px 18px", borderRadius: 10, border: "1px solid",
              borderColor: activeTab === tab.id ? "#6C63FF" : "#1e293b",
              background: activeTab === tab.id ? "rgba(108,99,255,0.15)" : "rgba(15,21,41,0.8)",
              color: activeTab === tab.id ? "#a5b4fc" : "#64748b",
              fontSize: 13, fontWeight: 600, cursor: "pointer",
              transition: "all 0.3s ease", fontFamily: "'DM Sans', sans-serif",
            }}>
            <span style={{ marginRight: 6 }}>{tab.icon}</span>{tab.label}
          </button>
        ))}
      </div>

      {/* FUNNEL TAB */}
      {activeTab === "funnel" && (
        <div style={{ padding: "0 16px 40px", maxWidth: 900, margin: "0 auto" }}>
          {/* Funnel Visual */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0, marginBottom: 32 }}>
            {STAGES.map((stage, i) => (
              <div key={stage.id} style={{
                opacity: animated ? 1 : 0,
                transform: animated ? "translateY(0)" : "translateY(20px)",
                transition: `all 0.5s ease ${i * 0.12}s`,
              }}>
                {/* Connector */}
                {i > 0 && (
                  <div style={{
                    width: 2, height: 16, background: `linear-gradient(180deg, ${STAGES[i-1].color}60, ${stage.color}60)`,
                    margin: "0 auto",
                  }} />
                )}
                {/* Funnel bar */}
                <div
                  onClick={() => setActiveStage(activeStage === stage.id ? null : stage.id)}
                  style={{
                    width: `${stage.width}%`, minWidth: 240,
                    background: activeStage === stage.id ? stage.gradient : `${stage.color}18`,
                    border: `1.5px solid ${stage.color}${activeStage === stage.id ? "ff" : "40"}`,
                    borderRadius: 14, padding: "16px 20px",
                    cursor: "pointer", transition: "all 0.35s ease",
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    boxShadow: activeStage === stage.id ? `0 8px 30px ${stage.color}25` : "none",
                    position: "relative",
                  }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ fontSize: 22 }}>{stage.icon}</span>
                    <div>
                      <div style={{
                        fontSize: 14, fontWeight: 700, letterSpacing: 1.5,
                        color: activeStage === stage.id ? "#fff" : stage.color,
                      }}>{stage.name}</div>
                      <div style={{
                        fontSize: 11, color: activeStage === stage.id ? "#ffffffcc" : "#8892b0",
                        marginTop: 2
                      }}>{stage.subtitle}</div>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{
                      fontSize: 11, fontWeight: 700, color: activeStage === stage.id ? "#fff" : stage.color,
                      fontFamily: "'Space Mono', monospace",
                    }}>{stage.conversionRate}</div>
                    <div style={{ fontSize: 10, color: activeStage === stage.id ? "#ffffffaa" : "#64748b" }}>
                      conversion
                    </div>
                  </div>
                  {/* Expand icon */}
                  <div style={{
                    position: "absolute", right: -10, top: "50%", transform: "translateY(-50%)",
                    width: 22, height: 22, borderRadius: "50%", background: stage.color,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 12, color: "#fff", fontWeight: 700,
                    transition: "transform 0.3s ease",
                    ...(activeStage === stage.id ? { transform: "translateY(-50%) rotate(45deg)" } : {}),
                  }}>+</div>
                </div>

                {/* Expanded Details */}
                {activeStage === stage.id && (
                  <div style={{
                    marginTop: 12, padding: 20, borderRadius: 14,
                    background: "rgba(15,21,41,0.9)", border: `1px solid ${stage.color}30`,
                    backdropFilter: "blur(10px)",
                    animation: "fadeIn 0.3s ease",
                  }}>
                    {/* KPI Summary */}
                    <div style={{
                      display: "flex", gap: 12, marginBottom: 16, flexWrap: "wrap",
                    }}>
                      {Object.entries(stage.metrics).map(([key, val]) => (
                        <div key={key} style={{
                          padding: "10px 16px", borderRadius: 10,
                          background: `${stage.color}12`, border: `1px solid ${stage.color}25`,
                          flex: "1 1 140px",
                        }}>
                          <div style={{ fontSize: 10, color: "#8892b0", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>
                            {key}
                          </div>
                          <div style={{ fontSize: 16, fontWeight: 700, color: stage.color, fontFamily: "'Space Mono', monospace" }}>
                            {val}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Channels */}
                    <div style={{ fontSize: 11, fontWeight: 700, color: stage.color, letterSpacing: 1, marginBottom: 10 }}>
                      CHANNELS & TACTICS
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {stage.channels.map((ch, ci) => (
                        <div key={ci}
                          onMouseEnter={() => setHoveredChannel(`${stage.id}-${ci}`)}
                          onMouseLeave={() => setHoveredChannel(null)}
                          style={{
                            padding: "12px 16px", borderRadius: 10,
                            background: hoveredChannel === `${stage.id}-${ci}` ? `${stage.color}15` : "rgba(30,41,59,0.5)",
                            border: `1px solid ${hoveredChannel === `${stage.id}-${ci}` ? stage.color + "40" : "#1e293b"}`,
                            transition: "all 0.2s ease", cursor: "default",
                          }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                            <div style={{ flex: 1 }}>
                              <div style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0", marginBottom: 4 }}>
                                {ch.name}
                              </div>
                              <div style={{ fontSize: 11, color: "#8892b0", lineHeight: 1.5 }}>{ch.detail}</div>
                            </div>
                            <div style={{
                              fontSize: 10, fontWeight: 600, color: stage.color,
                              background: `${stage.color}15`, padding: "4px 10px",
                              borderRadius: 6, whiteSpace: "nowrap", fontFamily: "'Space Mono', monospace",
                            }}>{ch.metric}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Revenue Flow Summary */}
          <div style={{
            padding: 24, borderRadius: 16,
            background: "linear-gradient(135deg, rgba(108,99,255,0.08), rgba(0,200,83,0.08))",
            border: "1px solid rgba(108,99,255,0.2)",
          }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#6C63FF", letterSpacing: 2, marginBottom: 12 }}>
              MONTHLY REVENUE PROJECTION (MONTH 6)
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center" }}>
              {[
                { label: "Touchpoints", value: "15,000+", sub: "across all platforms" },
                { label: "Leads", value: "80–120", sub: "captured per month" },
                { label: "Qualified", value: "25–40", sub: "evaluation stage" },
                { label: "Proposals", value: "12–18", sub: "sent per month" },
                { label: "Closed", value: "4–8", sub: "new clients" },
                { label: "Revenue", value: "$40K–60K", sub: "monthly target" },
              ].map((item, i) => (
                <div key={i} style={{ flex: "1 1 120px", textAlign: "center", padding: "12px 8px" }}>
                  <div style={{ fontSize: 10, color: "#64748b", letterSpacing: 1, marginBottom: 4 }}>{item.label}</div>
                  <div style={{
                    fontSize: 20, fontWeight: 700, fontFamily: "'Space Mono', monospace",
                    background: "linear-gradient(135deg, #6C63FF, #00C853)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  }}>{item.value}</div>
                  <div style={{ fontSize: 10, color: "#64748b", marginTop: 2 }}>{item.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* AUTOMATIONS TAB */}
      {activeTab === "automations" && (
        <div style={{ padding: "0 16px 40px", maxWidth: 900, margin: "0 auto" }}>
          <div style={{
            fontSize: 11, fontWeight: 700, color: "#6C63FF", letterSpacing: 2, marginBottom: 16, textAlign: "center",
          }}>8 AUTOMATED WORKFLOWS THAT SELL WHILE YOU SLEEP</div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {AUTOMATIONS.map((auto, i) => (
              <div key={i} style={{
                padding: 20, borderRadius: 14,
                background: "rgba(15,21,41,0.8)", border: "1px solid #1e293b",
                opacity: animated ? 1 : 0,
                transform: animated ? "translateX(0)" : "translateX(-20px)",
                transition: `all 0.4s ease ${i * 0.08}s`,
              }}>
                <div style={{ display: "flex", gap: 16, alignItems: "flex-start", flexWrap: "wrap" }}>
                  {/* Trigger */}
                  <div style={{ flex: "1 1 200px" }}>
                    <div style={{ fontSize: 10, fontWeight: 700, color: "#FF6D00", letterSpacing: 1, marginBottom: 6 }}>
                      ⚡ TRIGGER
                    </div>
                    <div style={{ fontSize: 13, color: "#e2e8f0", fontWeight: 500 }}>{auto.trigger}</div>
                  </div>

                  {/* Arrow */}
                  <div style={{
                    fontSize: 20, color: "#6C63FF", display: "flex", alignItems: "center",
                    padding: "0 4px", alignSelf: "center",
                  }}>→</div>

                  {/* Action */}
                  <div style={{ flex: "1 1 200px" }}>
                    <div style={{ fontSize: 10, fontWeight: 700, color: "#00C853", letterSpacing: 1, marginBottom: 6 }}>
                      ✓ ACTION
                    </div>
                    <div style={{ fontSize: 13, color: "#e2e8f0", fontWeight: 500 }}>{auto.action}</div>
                  </div>

                  {/* Meta */}
                  <div style={{ flex: "0 0 auto", textAlign: "right" }}>
                    <div style={{
                      fontSize: 10, padding: "4px 10px", borderRadius: 6,
                      background: "rgba(108,99,255,0.12)", color: "#a5b4fc",
                      fontFamily: "'Space Mono', monospace", marginBottom: 4,
                    }}>{auto.tool}</div>
                    <div style={{
                      fontSize: 10, padding: "4px 10px", borderRadius: 6,
                      background: "rgba(0,191,165,0.1)", color: "#00BFA5",
                    }}>{auto.stage}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Automation Stack */}
          <div style={{
            marginTop: 24, padding: 24, borderRadius: 16,
            background: "rgba(15,21,41,0.6)", border: "1px solid #1e293b",
          }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#6C63FF", letterSpacing: 2, marginBottom: 16 }}>
              RECOMMENDED AUTOMATION STACK
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              {[
                { name: "ConvertKit", role: "Email sequences & tagging", color: "#FB6970" },
                { name: "HubSpot CRM", role: "Lead tracking & pipeline", color: "#FF7A59" },
                { name: "Calendly", role: "Meeting scheduling", color: "#006BFF" },
                { name: "Zapier", role: "Connect all tools", color: "#FF4A00" },
                { name: "PandaDoc", role: "Proposals & contracts", color: "#65C68A" },
                { name: "Loom", role: "Video outreach", color: "#625DF5" },
                { name: "Google Analytics", role: "Behavior tracking", color: "#F9AB00" },
                { name: "Facebook Pixel", role: "Retargeting ads", color: "#1877F2" },
              ].map((tool, i) => (
                <div key={i} style={{
                  padding: "12px 16px", borderRadius: 10,
                  background: `${tool.color}10`, border: `1px solid ${tool.color}30`,
                  flex: "1 1 180px",
                }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: tool.color }}>{tool.name}</div>
                  <div style={{ fontSize: 11, color: "#8892b0", marginTop: 2 }}>{tool.role}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* EMAIL SEQUENCES TAB */}
      {activeTab === "emails" && (
        <div style={{ padding: "0 16px 40px", maxWidth: 900, margin: "0 auto" }}>

          {/* Welcome Sequence */}
          <div style={{
            padding: 24, borderRadius: 16, marginBottom: 20,
            background: "rgba(15,21,41,0.8)", border: "1px solid #1e293b",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10, background: "rgba(108,99,255,0.15)",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
              }}>📩</div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#e2e8f0" }}>Welcome / Lead Magnet Sequence</div>
                <div style={{ fontSize: 11, color: "#64748b" }}>Triggered when someone downloads a lead magnet or signs up</div>
              </div>
            </div>
            <EmailSequence sequence={WELCOME_SEQUENCE} color="#6C63FF" />
          </div>

          {/* Cold Outreach */}
          <div style={{
            padding: 24, borderRadius: 16, marginBottom: 20,
            background: "rgba(15,21,41,0.8)", border: "1px solid #1e293b",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10, background: "rgba(0,191,165,0.15)",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
              }}>🎯</div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#e2e8f0" }}>Cold Email Outreach Sequence</div>
                <div style={{ fontSize: 11, color: "#64748b" }}>For Melbourne businesses identified with outdated websites</div>
              </div>
            </div>
            <EmailSequence sequence={COLD_SEQUENCE} color="#00BFA5" />
          </div>

          {/* Post-Project */}
          <div style={{
            padding: 24, borderRadius: 16, marginBottom: 20,
            background: "rgba(15,21,41,0.8)", border: "1px solid #1e293b",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10, background: "rgba(0,200,83,0.15)",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
              }}>💎</div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#e2e8f0" }}>Post-Project Retention & Upsell Sequence</div>
                <div style={{ fontSize: 11, color: "#64748b" }}>Maximize lifetime value from every completed project</div>
              </div>
            </div>
            <EmailSequence sequence={POST_PROJECT} color="#00C853" />
          </div>

          {/* Email Tips */}
          <div style={{
            padding: 20, borderRadius: 14, background: "rgba(255,109,0,0.06)",
            border: "1px solid rgba(255,109,0,0.2)",
          }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#FF6D00", letterSpacing: 1, marginBottom: 10 }}>
              📌 EMAIL BEST PRACTICES
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 10 }}>
              {[
                "Subject lines under 6 words — curiosity over clickbait",
                "Send from a personal name (not 'noreply@104digital.com')",
                "Include one clear CTA per email — never multiple asks",
                "Best send times: Tuesday–Thursday, 9–11 AM AEST",
                "A/B test subject lines with 20% of list first",
                "Personalize with {{first_name}} and {{company}} merge tags",
              ].map((tip, i) => (
                <div key={i} style={{
                  fontSize: 12, color: "#cbd5e1", lineHeight: 1.5,
                  padding: "8px 12px", borderRadius: 8, background: "rgba(255,109,0,0.05)",
                }}>
                  {tip}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* METRICS / CALCULATOR TAB */}
      {activeTab === "metrics" && <RevenueCalculator />}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #2d3748; border-radius: 3px; }
      `}</style>
    </div>
  );
}

function RevenueCalculator() {
  const [proposals, setProposals] = useState(10);
  const [responseRate, setResponseRate] = useState(25);
  const [closeRate, setCloseRate] = useState(30);
  const [avgDeal, setAvgDeal] = useState(4000);
  const [adBudget, setAdBudget] = useState(2000);
  const [adLeads, setAdLeads] = useState(15);
  const [retainerClients, setRetainerClients] = useState(3);
  const [retainerAvg, setRetainerAvg] = useState(500);

  const workDays = 22;
  const totalProposals = proposals * workDays;
  const responses = Math.round(totalProposals * (responseRate / 100));
  const interviews = Math.round(responses * 0.6);
  const closed = Math.round(interviews * (closeRate / 100));
  const upworkRevenue = closed * avgDeal;
  const adClosed = Math.round(adLeads * 0.2);
  const adRevenue = adClosed * avgDeal;
  const mrr = retainerClients * retainerAvg;
  const totalMonthly = upworkRevenue + adRevenue + mrr;
  const totalAnnual = totalMonthly * 12;
  const roi = adBudget > 0 ? ((totalMonthly - adBudget) / adBudget).toFixed(1) : "∞";

  const Slider = ({ label, value, onChange, min, max, step = 1, prefix = "", suffix = "" }) => (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <label style={{ fontSize: 12, color: "#8892b0", fontWeight: 500 }}>{label}</label>
        <span style={{
          fontSize: 14, fontWeight: 700, color: "#a5b4fc",
          fontFamily: "'Space Mono', monospace",
        }}>{prefix}{typeof value === 'number' ? value.toLocaleString() : value}{suffix}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={e => onChange(Number(e.target.value))}
        style={{
          width: "100%", height: 6, borderRadius: 3,
          appearance: "none", background: "#1e293b", outline: "none",
          cursor: "pointer",
        }}
      />
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "#475569", marginTop: 2 }}>
        <span>{prefix}{min.toLocaleString()}{suffix}</span>
        <span>{prefix}{max.toLocaleString()}{suffix}</span>
      </div>
    </div>
  );

  return (
    <div style={{ padding: "0 16px 40px", maxWidth: 900, margin: "0 auto" }}>
      <div style={{
        fontSize: 11, fontWeight: 700, color: "#6C63FF", letterSpacing: 2, marginBottom: 20, textAlign: "center",
      }}>ADJUST INPUTS TO PROJECT YOUR MONTHLY & ANNUAL REVENUE</div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16, marginBottom: 24 }}>
        {/* Upwork Inputs */}
        <div style={{
          padding: 24, borderRadius: 16, background: "rgba(15,21,41,0.8)",
          border: "1px solid #1e293b",
        }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#6C63FF", letterSpacing: 1, marginBottom: 16 }}>
            📋 UPWORK CHANNEL
          </div>
          <Slider label="Proposals per day" value={proposals} onChange={setProposals} min={3} max={20} />
          <Slider label="Response rate" value={responseRate} onChange={setResponseRate} min={5} max={50} suffix="%" />
          <Slider label="Interview → Close rate" value={closeRate} onChange={setCloseRate} min={10} max={60} suffix="%" />
          <Slider label="Average deal value" value={avgDeal} onChange={setAvgDeal} min={1000} max={15000} step={500} prefix="$" />
        </div>

        {/* Other Inputs */}
        <div style={{
          padding: 24, borderRadius: 16, background: "rgba(15,21,41,0.8)",
          border: "1px solid #1e293b",
        }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#00BFA5", letterSpacing: 1, marginBottom: 16 }}>
            📈 OTHER CHANNELS
          </div>
          <Slider label="Monthly ad budget" value={adBudget} onChange={setAdBudget} min={0} max={5000} step={100} prefix="$" />
          <Slider label="Leads from ads & SEO" value={adLeads} onChange={setAdLeads} min={0} max={50} />
          <Slider label="Retainer clients" value={retainerClients} onChange={setRetainerClients} min={0} max={20} />
          <Slider label="Average retainer value" value={retainerAvg} onChange={setRetainerAvg} min={100} max={3000} step={50} prefix="$" />
        </div>
      </div>

      {/* Results */}
      <div style={{
        padding: 28, borderRadius: 16,
        background: "linear-gradient(135deg, rgba(108,99,255,0.1), rgba(0,200,83,0.08))",
        border: "1px solid rgba(108,99,255,0.25)",
      }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "#6C63FF", letterSpacing: 2, marginBottom: 20 }}>
          PROJECTED RESULTS
        </div>

        {/* Funnel breakdown */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 24 }}>
          {[
            { label: "Monthly Proposals", value: totalProposals, color: "#6C63FF" },
            { label: "Responses", value: responses, color: "#2979FF" },
            { label: "Interviews", value: interviews, color: "#00BFA5" },
            { label: "Upwork Deals Closed", value: closed, color: "#FF6D00" },
            { label: "Ad/SEO Deals Closed", value: adClosed, color: "#00C853" },
          ].map((item, i) => (
            <div key={i} style={{
              flex: "1 1 140px", padding: "14px 16px", borderRadius: 12,
              background: `${item.color}10`, border: `1px solid ${item.color}25`,
              textAlign: "center",
            }}>
              <div style={{ fontSize: 10, color: "#8892b0", letterSpacing: 0.5, marginBottom: 4 }}>{item.label}</div>
              <div style={{
                fontSize: 24, fontWeight: 700, color: item.color,
                fontFamily: "'Space Mono', monospace",
              }}>{item.value}</div>
            </div>
          ))}
        </div>

        {/* Revenue cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
          {[
            { label: "Upwork Revenue", value: `$${upworkRevenue.toLocaleString()}`, sub: "/month", color: "#6C63FF" },
            { label: "Ads & SEO Revenue", value: `$${adRevenue.toLocaleString()}`, sub: "/month", color: "#2979FF" },
            { label: "Recurring Revenue", value: `$${mrr.toLocaleString()}`, sub: "/month (MRR)", color: "#00BFA5" },
            { label: "TOTAL MONTHLY", value: `$${totalMonthly.toLocaleString()}`, sub: "/month", color: "#FF6D00" },
            { label: "ANNUAL PROJECTION", value: `$${totalAnnual.toLocaleString()}`, sub: "/year", color: "#00C853" },
            { label: "Marketing ROI", value: `${roi}x`, sub: "return on ad spend", color: "#6C63FF" },
          ].map((card, i) => (
            <div key={i} style={{
              padding: "18px 16px", borderRadius: 14, textAlign: "center",
              background: i >= 3 ? `${card.color}15` : "rgba(30,41,59,0.5)",
              border: `1px solid ${i >= 3 ? card.color + "40" : "#1e293b"}`,
              ...(i >= 3 ? { boxShadow: `0 4px 20px ${card.color}15` } : {}),
            }}>
              <div style={{ fontSize: 10, color: "#8892b0", letterSpacing: 1, marginBottom: 6 }}>{card.label}</div>
              <div style={{
                fontSize: i >= 3 ? 28 : 22, fontWeight: 700,
                fontFamily: "'Space Mono', monospace",
                color: card.color,
              }}>{card.value}</div>
              <div style={{ fontSize: 10, color: "#64748b", marginTop: 2 }}>{card.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
