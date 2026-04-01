import { useState, useEffect } from "react";

// ─── HORMOZI VALUE EQUATION ───
// Value = (Dream Outcome × Perceived Likelihood of Achievement) / (Time Delay × Effort & Sacrifice)
// MAXIMIZE: Dream Outcome + Likelihood | MINIMIZE: Time + Effort

const OFFERS = [
  {
    id: "starter",
    tier: "OFFER 1",
    name: "The Digital Launchpad",
    tagline: "Go from invisible online to a professional website generating leads — in 14 days or you don't pay.",
    price: "$2,997",
    crossedPrice: "$6,500",
    color: "#2979FF",
    dreamOutcome: "A stunning, professional website that makes your business look like a $1M brand — attracting customers 24/7 while you sleep.",
    targetClient: "Small businesses, startups, & professionals with NO website or an embarrassing outdated one",
    painPoints: [
      "You're losing customers every day because you have no website or a terrible one",
      "You've wasted money on cheap freelancers who delivered garbage",
      "You don't know where to start and feel overwhelmed by tech",
      "Your competitors look 10x more professional than you online",
    ],
    coreDeliverable: "Custom 7-page WordPress website, mobile-responsive, SEO-optimized, ready to generate leads",
    valueStack: [
      { item: "Custom 7-Page Professional Website", value: "$3,500", desc: "Designed from scratch to match your brand, optimized for speed & mobile" },
      { item: "Professional Logo & Brand Kit", value: "$500", desc: "Logo, color palette, typography guide — your complete brand identity" },
      { item: "SEO Foundation Setup", value: "$800", desc: "On-page SEO, meta tags, schema markup, Google Search Console, sitemap" },
      { item: "Google Business Profile Setup", value: "$300", desc: "Full GBP optimization so you show up in local searches immediately" },
      { item: "Speed Optimization (<3s load)", value: "$400", desc: "Image compression, caching, CDN setup — faster than 95% of competitors" },
      { item: "Contact Form + Lead Capture", value: "$200", desc: "Professional forms with email notifications so you never miss a lead" },
      { item: "1 Month Free Maintenance", value: "$250", desc: "Updates, backups, security monitoring — peace of mind for 30 days" },
      { item: "Training Video Library (5 videos)", value: "$500", desc: "How to update content, add pages, manage forms — you'll never feel stuck" },
    ],
    bonuses: [
      { name: "BONUS #1: Website Copy Blueprint", value: "$400", desc: "Professional copywriting templates for every page — just fill in the blanks", trigger: "Sign within 48 hours" },
      { name: "BONUS #2: Social Media Starter Pack", value: "$300", desc: "10 branded social media templates (Instagram/Facebook) matching your website", trigger: "Sign within 48 hours" },
      { name: "BONUS #3: Monthly Strategy Call", value: "$200/mo", desc: "30-minute monthly call for 3 months to review performance & plan growth", trigger: "Sign this week" },
    ],
    totalValue: "$7,150+",
    guarantee: {
      type: "14-Day Launch or Free",
      text: "If your website isn't live and generating leads within 14 days of providing us your content, you don't pay a single dollar. We'll refund 100% of your deposit. Zero risk.",
    },
    scarcity: "We only take 5 Launchpad clients per month (quality over quantity)",
    urgency: "Bonus package expires in 48 hours — after that, the price goes to $3,997",
    equation: { dream: 8, likelihood: 9, time: 9, effort: 10 },
  },
  {
    id: "growth",
    tier: "OFFER 2",
    name: "The Revenue Engine",
    tagline: "We don't just build you an e-commerce store — we build you a revenue-generating machine that pays for itself in 90 days.",
    price: "$7,997",
    crossedPrice: "$18,000",
    color: "#D4A017",
    dreamOutcome: "A fully operational e-commerce store that generates $10,000+ per month in online sales within 90 days of launch.",
    targetClient: "Product businesses, brands, & entrepreneurs ready to sell online or 10x their existing online sales",
    painPoints: [
      "You have great products but no reliable way to sell them online",
      "Your current store looks unprofessional and has a terrible conversion rate",
      "You're losing sales to competitors with better websites",
      "Setting up payments, shipping, and inventory feels impossibly complex",
    ],
    coreDeliverable: "Custom WooCommerce/Shopify store with up to 200 products, payment processing, shipping, and conversion optimization",
    valueStack: [
      { item: "Custom E-Commerce Store (200 products)", value: "$8,000", desc: "Beautiful, conversion-optimized store built on WooCommerce or Shopify" },
      { item: "Payment Gateway Integration", value: "$500", desc: "Stripe, PayPal, Apple Pay — every way your customers want to pay" },
      { item: "Shipping & Tax Configuration", value: "$600", desc: "Automated shipping rates, tax calculations, label printing integration" },
      { item: "Conversion Rate Optimization", value: "$1,500", desc: "Optimized checkout flow, trust badges, upsells, cross-sells, urgency triggers" },
      { item: "Email Marketing Setup (Klaviyo/MC)", value: "$1,200", desc: "Welcome series, abandoned cart recovery, post-purchase follow-up — all automated" },
      { item: "Product Photography Guidelines", value: "$300", desc: "Template & guide for product photos that sell (no photographer needed)" },
      { item: "SEO for E-Commerce (30 products)", value: "$1,000", desc: "Product page SEO, category optimization, rich snippets for Google Shopping" },
      { item: "Analytics & Tracking Dashboard", value: "$800", desc: "Google Analytics 4, Facebook Pixel, conversion tracking — know every number" },
      { item: "3 Months Maintenance & Support", value: "$750", desc: "Updates, bug fixes, security, and priority support for 90 days" },
      { item: "Store Management Training (8 videos)", value: "$800", desc: "How to add products, process orders, manage inventory, read analytics" },
    ],
    bonuses: [
      { name: "BONUS #1: $2,000 Facebook/Instagram Ad Launch Kit", value: "$2,000", desc: "5 ad creatives, audience targeting strategy, campaign structure, and copy templates ready to launch", trigger: "Deposit within 72 hours" },
      { name: "BONUS #2: Product Description Copywriting (30 products)", value: "$1,500", desc: "Professional sales copy for your top 30 products — written to convert", trigger: "Deposit within 72 hours" },
      { name: "BONUS #3: 90-Day Growth Playbook", value: "$1,000", desc: "Week-by-week marketing plan to hit $10K/month in sales after launch", trigger: "Sign this week" },
    ],
    totalValue: "$19,950+",
    guarantee: {
      type: "ROI Guarantee",
      text: "If your store doesn't generate at least $10,000 in sales within 90 days of launch, we'll continue working on it for FREE until it does. We eat the cost. You get the results.",
    },
    scarcity: "We only build 3 Revenue Engine stores per month — each gets our full team's attention",
    urgency: "The Ad Launch Kit bonus ($2,000 value) is only available this week",
    equation: { dream: 10, likelihood: 8, time: 8, effort: 9 },
  },
  {
    id: "premium",
    tier: "OFFER 3",
    name: "The Digital Empire",
    tagline: "We become your entire digital department — website, backend, AI, SEO, maintenance — for less than one junior developer's salary.",
    price: "$4,997/mo",
    crossedPrice: "$12,000/mo",
    color: "#7B1FA2",
    dreamOutcome: "A dedicated development team handling ALL your digital needs — so you can focus on running your business while we handle every pixel, every line of code, every update.",
    targetClient: "Agencies, growing companies, & enterprises needing ongoing dedicated development without the cost and hassle of hiring",
    painPoints: [
      "Hiring developers is expensive ($80K\u2013$150K/yr), slow (3\u20136 months), and risky (they might quit)",
      "Managing freelancers is chaotic — different quality, missed deadlines, communication gaps",
      "You need WordPress + backend + AI capabilities but can't afford 3 separate hires",
      "Your projects are stuck because you don't have reliable development capacity",
    ],
    coreDeliverable: "Dedicated senior developer (160 hrs/mo) + access to full team (WordPress, Backend, AI, Design) + project management",
    valueStack: [
      { item: "Dedicated Senior Developer (160 hrs/mo)", value: "$7,000", desc: "Full-time developer assigned to your account, working your hours, in your tools" },
      { item: "Access to Full Team (4 specialists)", value: "$3,000", desc: "WordPress, WooCommerce, Python/AI, and design expertise on demand" },
      { item: "Dedicated Project Manager", value: "$1,500", desc: "Single point of contact. Weekly reports. You never chase status updates." },
      { item: "Backup Developer Guarantee", value: "$1,000", desc: "If your developer is unavailable, backup steps in within 24 hours. Zero downtime." },
      { item: "Monthly Strategy & Performance Review", value: "$500", desc: "Quarterly business review + monthly performance report with recommendations" },
      { item: "Priority Support (4-hour response)", value: "$500", desc: "Emergency fixes and urgent requests handled same day, every day" },
      { item: "Code Review & Quality Assurance", value: "$300", desc: "All code reviewed before deployment. Production-grade quality guaranteed." },
      { item: "Staging Environment & DevOps", value: "$400", desc: "Dedicated staging server, CI/CD pipeline, automated testing" },
    ],
    bonuses: [
      { name: "BONUS #1: Free Website Audit & Optimization", value: "$2,500", desc: "Complete audit of your existing website(s) — speed, SEO, security, UX — with fixes included in Month 1", trigger: "Sign annual contract" },
      { name: "BONUS #2: AI Integration Consultation", value: "$3,000", desc: "2-hour consultation on how AI (ChatGPT, automation, smart features) can transform your business", trigger: "Sign annual contract" },
      { name: "BONUS #3: Reduced Rate Lock (12 months)", value: "$12,000+ savings", desc: "Lock in $4,997/mo for 12 months. After that, rate increases to market ($7,000+/mo)", trigger: "Annual commitment" },
    ],
    totalValue: "$14,200/mo",
    guarantee: {
      type: "30-Day Risk-Free Trial",
      text: "Try us for 30 days. If you're not blown away by the quality, speed, and communication, we'll refund your entire first month — no questions asked. We've never had anyone ask.",
    },
    scarcity: "We only take 4 Empire clients at any time (capacity-limited by team size)",
    urgency: "Current pricing is introductory — increases to $6,997/mo after we reach 4 clients",
    equation: { dream: 10, likelihood: 10, time: 10, effort: 10 },
  },
];

const GaugeBar = ({ value, max = 10, color }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
    <div style={{ flex: 1, height: 7, borderRadius: 4, background: "#1a1a2e", overflow: "hidden" }}>
      <div style={{ width: `${(value / max) * 100}%`, height: "100%", borderRadius: 4, background: color, transition: "width 0.8s ease" }} />
    </div>
    <span style={{ fontSize: 11, fontWeight: 700, color, fontFamily: "'JetBrains Mono'" }}>{value}/{max}</span>
  </div>
);

export default function GrandSlamOffers() {
  const [activeOffer, setActiveOffer] = useState(null);
  const [tab, setTab] = useState("offers");
  const [animate, setAnimate] = useState(false);

  useEffect(() => { setTimeout(() => setAnimate(true), 100); }, []);

  return (
    <div style={{ fontFamily: "'Outfit', sans-serif", background: "#08080f", minHeight: "100vh", color: "#e2e8f0" }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;600;700&display=swap" rel="stylesheet" />

      {/* Hero */}
      <div style={{
        padding: "40px 20px 24px", textAlign: "center",
        background: "radial-gradient(ellipse at top, rgba(212,160,23,0.08) 0%, transparent 60%)",
      }}>
        <div style={{ fontFamily: "'JetBrains Mono'", fontSize: 10, letterSpacing: 4, color: "#D4A017", marginBottom: 6 }}>
          ALEX HORMOZI $100M FRAMEWORK × 104DIGITAL
        </div>
        <h1 style={{
          fontSize: "clamp(28px, 6vw, 44px)", fontWeight: 900, margin: "0 0 8px", lineHeight: 1.1,
          background: "linear-gradient(135deg, #D4A017, #FFE082, #D4A017)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>Grand Slam Offers</h1>
        <p style={{ fontSize: 14, color: "#8892b0", maxWidth: 550, margin: "0 auto", lineHeight: 1.6 }}>
          Offers so good, prospects feel stupid saying no. Built using the Hormozi Value Equation — maximizing dream outcome & likelihood while minimizing time & effort.
        </p>
      </div>

      {/* Value Equation Visual */}
      <div style={{ maxWidth: 700, margin: "0 auto 24px", padding: "0 16px" }}>
        <div style={{
          padding: 20, borderRadius: 16,
          background: "linear-gradient(135deg, rgba(212,160,23,0.06), rgba(108,99,255,0.04))",
          border: "1px solid rgba(212,160,23,0.2)",
        }}>
          <div style={{ fontFamily: "'JetBrains Mono'", fontSize: 10, letterSpacing: 2, color: "#D4A017", marginBottom: 12, textAlign: "center" }}>
            THE VALUE EQUATION
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flexWrap: "wrap", gap: 8, fontSize: 13 }}>
            <div style={{ padding: "8px 14px", borderRadius: 8, background: "#00C85315", border: "1px solid #00C85330", textAlign: "center" }}>
              <div style={{ fontSize: 9, color: "#64748b" }}>MAXIMIZE</div>
              <div style={{ fontWeight: 700, color: "#00C853" }}>Dream Outcome</div>
            </div>
            <span style={{ color: "#D4A017", fontWeight: 700 }}>×</span>
            <div style={{ padding: "8px 14px", borderRadius: 8, background: "#2979FF15", border: "1px solid #2979FF30", textAlign: "center" }}>
              <div style={{ fontSize: 9, color: "#64748b" }}>MAXIMIZE</div>
              <div style={{ fontWeight: 700, color: "#2979FF" }}>Likelihood</div>
            </div>
            <span style={{ color: "#64748b", fontWeight: 700, fontSize: 18 }}>÷</span>
            <div style={{ padding: "8px 14px", borderRadius: 8, background: "#FF6D0015", border: "1px solid #FF6D0030", textAlign: "center" }}>
              <div style={{ fontSize: 9, color: "#64748b" }}>MINIMIZE</div>
              <div style={{ fontWeight: 700, color: "#FF6D00" }}>Time Delay</div>
            </div>
            <span style={{ color: "#D4A017", fontWeight: 700 }}>×</span>
            <div style={{ padding: "8px 14px", borderRadius: 8, background: "#D5000015", border: "1px solid #D5000030", textAlign: "center" }}>
              <div style={{ fontSize: 9, color: "#64748b" }}>MINIMIZE</div>
              <div style={{ fontWeight: 700, color: "#D50000" }}>Effort & Sacrifice</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", justifyContent: "center", gap: 6, padding: "0 12px", marginBottom: 20, flexWrap: "wrap" }}>
        {[
          { id: "offers", label: "Grand Slam Offers", icon: "💰" },
          { id: "leads", label: "Lead Magnets", icon: "🧲" },
          { id: "scripts", label: "Sales Scripts", icon: "🎤" },
        ].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            padding: "9px 16px", borderRadius: 9, border: "1px solid",
            borderColor: tab === t.id ? "#D4A017" : "#1e293b",
            background: tab === t.id ? "rgba(212,160,23,0.12)" : "transparent",
            color: tab === t.id ? "#FFE082" : "#64748b", fontSize: 12, fontWeight: 600,
            cursor: "pointer", fontFamily: "'Outfit'",
          }}><span style={{ marginRight: 5 }}>{t.icon}</span>{t.label}</button>
        ))}
      </div>

      <div style={{ padding: "0 14px 40px", maxWidth: 950, margin: "0 auto" }}>

        {/* ===== OFFERS TAB ===== */}
        {tab === "offers" && (
          <>
            {OFFERS.map((offer, idx) => (
              <div key={offer.id} style={{
                marginBottom: 16, borderRadius: 18, overflow: "hidden",
                border: `1.5px solid ${offer.color}30`,
                background: `linear-gradient(180deg, ${offer.color}06, #0b0e17)`,
                opacity: animate ? 1 : 0, transform: animate ? "translateY(0)" : "translateY(30px)",
                transition: `all 0.6s ease ${idx * 0.15}s`,
              }}>
                {/* Header */}
                <div onClick={() => setActiveOffer(activeOffer === offer.id ? null : offer.id)}
                  style={{ padding: "20px 22px", cursor: "pointer", position: "relative" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
                    <div style={{ flex: "1 1 300px" }}>
                      <div style={{ fontFamily: "'JetBrains Mono'", fontSize: 10, letterSpacing: 2, color: offer.color, marginBottom: 4 }}>{offer.tier}</div>
                      <h2 style={{ fontSize: 24, fontWeight: 800, color: "#fff", margin: "0 0 6px", lineHeight: 1.2 }}>{offer.name}</h2>
                      <p style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.5, margin: 0 }}>{offer.tagline}</p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 13, color: "#64748b", textDecoration: "line-through" }}>{offer.crossedPrice}</div>
                      <div style={{ fontSize: 32, fontWeight: 900, color: offer.color, fontFamily: "'JetBrains Mono'" }}>{offer.price}</div>
                      <div style={{ fontSize: 10, color: "#64748b" }}>Total value: {offer.totalValue}</div>
                    </div>
                  </div>

                  {/* Value Equation Scores */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginTop: 14 }}>
                    {[
                      { label: "Dream Outcome", value: offer.equation.dream, color: "#00C853" },
                      { label: "Likelihood", value: offer.equation.likelihood, color: "#2979FF" },
                      { label: "Speed (Low Delay)", value: offer.equation.time, color: "#FF6D00" },
                      { label: "Ease (Low Effort)", value: offer.equation.effort, color: "#D50000" },
                    ].map((eq, i) => (
                      <div key={i}>
                        <div style={{ fontSize: 9, color: "#64748b", marginBottom: 3 }}>{eq.label}</div>
                        <GaugeBar value={eq.value} color={eq.color} />
                      </div>
                    ))}
                  </div>

                  {/* Expand indicator */}
                  <div style={{ position: "absolute", right: 20, top: 20, width: 26, height: 26, borderRadius: "50%", background: `${offer.color}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, color: offer.color, fontWeight: 700, transform: activeOffer === offer.id ? "rotate(45deg)" : "none", transition: "transform 0.3s" }}>+</div>
                </div>

                {/* Expanded Details */}
                {activeOffer === offer.id && (
                  <div style={{ padding: "0 22px 24px", animation: "fadeSlide 0.4s ease" }}>

                    {/* Target & Dream */}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 12, marginBottom: 16 }}>
                      <div style={{ padding: 16, borderRadius: 12, background: "#0f172a", border: "1px solid #1e293b" }}>
                        <div style={{ fontSize: 10, fontWeight: 700, color: "#FF6D00", letterSpacing: 1, marginBottom: 6 }}>🎯 TARGET CLIENT</div>
                        <div style={{ fontSize: 13, color: "#e2e8f0" }}>{offer.targetClient}</div>
                      </div>
                      <div style={{ padding: 16, borderRadius: 12, background: "#0f172a", border: "1px solid #1e293b" }}>
                        <div style={{ fontSize: 10, fontWeight: 700, color: "#00C853", letterSpacing: 1, marginBottom: 6 }}>💎 DREAM OUTCOME</div>
                        <div style={{ fontSize: 13, color: "#e2e8f0" }}>{offer.dreamOutcome}</div>
                      </div>
                    </div>

                    {/* Pain Points */}
                    <div style={{ padding: 16, borderRadius: 12, background: "#D5000006", border: "1px solid #D5000020", marginBottom: 16 }}>
                      <div style={{ fontSize: 10, fontWeight: 700, color: "#D50000", letterSpacing: 1, marginBottom: 8 }}>🔥 PAIN POINTS WE SOLVE</div>
                      {offer.painPoints.map((pp, i) => (
                        <div key={i} style={{ fontSize: 12, color: "#e2e8f0", padding: "4px 0", display: "flex", gap: 8 }}>
                          <span style={{ color: "#D50000" }}>✗</span>{pp}
                        </div>
                      ))}
                    </div>

                    {/* Value Stack */}
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ fontSize: 10, fontWeight: 700, color: offer.color, letterSpacing: 2, marginBottom: 10 }}>📦 VALUE STACK (What They Get)</div>
                      {offer.valueStack.map((item, i) => (
                        <div key={i} style={{
                          display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12,
                          padding: "10px 14px", marginBottom: 4, borderRadius: 10,
                          background: i % 2 === 0 ? "#0f172a" : "transparent", border: "1px solid #1e293b40",
                        }}>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0" }}>✅ {item.item}</div>
                            <div style={{ fontSize: 11, color: "#64748b", marginTop: 2 }}>{item.desc}</div>
                          </div>
                          <div style={{ fontSize: 14, fontWeight: 700, color: offer.color, fontFamily: "'JetBrains Mono'", whiteSpace: "nowrap" }}>{item.value}</div>
                        </div>
                      ))}
                    </div>

                    {/* Bonuses */}
                    <div style={{ padding: 16, borderRadius: 14, background: `${offer.color}08`, border: `1px dashed ${offer.color}30`, marginBottom: 16 }}>
                      <div style={{ fontSize: 10, fontWeight: 700, color: offer.color, letterSpacing: 2, marginBottom: 10 }}>🎁 FAST-ACTION BONUSES</div>
                      {offer.bonuses.map((b, i) => (
                        <div key={i} style={{ padding: "10px 0", borderBottom: i < offer.bonuses.length - 1 ? "1px solid #1e293b" : "none" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <div style={{ fontSize: 13, fontWeight: 700, color: "#FFE082" }}>{b.name}</div>
                            <span style={{ fontSize: 13, fontWeight: 700, color: offer.color, fontFamily: "'JetBrains Mono'" }}>{b.value}</span>
                          </div>
                          <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 3 }}>{b.desc}</div>
                          <div style={{ fontSize: 10, color: "#D4A017", marginTop: 3, fontStyle: "italic" }}>⏰ {b.trigger}</div>
                        </div>
                      ))}
                    </div>

                    {/* Guarantee */}
                    <div style={{ padding: 18, borderRadius: 14, background: "#00C85308", border: "2px solid #00C85330", marginBottom: 16, textAlign: "center" }}>
                      <div style={{ fontSize: 22, marginBottom: 6 }}>🛡️</div>
                      <div style={{ fontSize: 14, fontWeight: 800, color: "#00C853", marginBottom: 6 }}>{offer.guarantee.type}</div>
                      <div style={{ fontSize: 13, color: "#e2e8f0", lineHeight: 1.6, maxWidth: 500, margin: "0 auto" }}>{offer.guarantee.text}</div>
                    </div>

                    {/* Scarcity + Urgency */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
                      <div style={{ padding: 14, borderRadius: 12, background: "#FF6D0008", border: "1px solid #FF6D0025" }}>
                        <div style={{ fontSize: 10, fontWeight: 700, color: "#FF6D00", letterSpacing: 1, marginBottom: 4 }}>⚡ SCARCITY</div>
                        <div style={{ fontSize: 12, color: "#e2e8f0" }}>{offer.scarcity}</div>
                      </div>
                      <div style={{ padding: 14, borderRadius: 12, background: "#D5000008", border: "1px solid #D5000025" }}>
                        <div style={{ fontSize: 10, fontWeight: 700, color: "#D50000", letterSpacing: 1, marginBottom: 4 }}>⏰ URGENCY</div>
                        <div style={{ fontSize: 12, color: "#e2e8f0" }}>{offer.urgency}</div>
                      </div>
                    </div>

                    {/* Price Anchor Summary */}
                    <div style={{ padding: 18, borderRadius: 14, background: `linear-gradient(135deg, ${offer.color}10, #0f172a)`, border: `1.5px solid ${offer.color}40`, textAlign: "center" }}>
                      <div style={{ fontSize: 11, color: "#64748b", marginBottom: 4 }}>Total Value If Purchased Separately</div>
                      <div style={{ fontSize: 28, fontWeight: 900, color: "#64748b", textDecoration: "line-through", fontFamily: "'JetBrains Mono'" }}>{offer.totalValue}</div>
                      <div style={{ fontSize: 11, color: "#64748b", margin: "6px 0" }}>Today's Grand Slam Price</div>
                      <div style={{ fontSize: 36, fontWeight: 900, color: offer.color, fontFamily: "'JetBrains Mono'" }}>{offer.price}</div>
                      <div style={{ fontSize: 12, color: "#00C853", fontWeight: 600, marginTop: 6 }}>
                        🛡️ {offer.guarantee.type} — Zero Risk
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </>
        )}

        {/* ===== LEAD MAGNETS TAB ===== */}
        {tab === "leads" && (
          <>
            <div style={{ fontFamily: "'JetBrains Mono'", fontSize: 10, letterSpacing: 2, color: "#D4A017", marginBottom: 14, textAlign: "center" }}>
              HORMOZI LEAD MAGNET FRAMEWORK: GIVE AWAY THE WHAT, SELL THE HOW
            </div>

            {[
              {
                name: "Free Website Revenue Calculator",
                type: "Interactive Tool",
                color: "#2979FF",
                desc: "Prospects enter their monthly visitors, conversion rate, and average order value. Calculator shows them exactly how much revenue they're leaving on the table with their current site vs an optimized one.",
                hook: "\"Your website is costing you $X,XXX per month in lost revenue. Here's the math.\"",
                cta: "Book a free 15-min call to see how we'd fix it →",
                distribution: "Upwork proposal opener, LinkedIn posts, Facebook ads, website popup",
                conversionTarget: "25-35% opt-in rate",
              },
              {
                name: "The 47-Point Website Audit Checklist",
                type: "PDF Download",
                color: "#00C853",
                desc: "A comprehensive checklist covering speed, SEO, mobile responsiveness, security, UX, conversion elements, and accessibility. Prospects can audit their own site and realize how many issues they have.",
                hook: "\"Most websites fail 30+ of these 47 checks. How does yours score?\"",
                cta: "Want us to run the audit for you? Free audit for the first 10 signups →",
                distribution: "Blog content upgrade, LinkedIn lead magnet, email sequence trigger",
                conversionTarget: "20-30% opt-in rate",
              },
              {
                name: "\"$0 to $10K/Month\" E-Commerce Playbook",
                type: "Video Series (3 parts)",
                color: "#D4A017",
                desc: "3-part video series showing exactly how to launch an e-commerce store that generates $10K/month. Part 1: Product selection. Part 2: Store setup. Part 3: Traffic & ads. Gives away the WHAT, sells the HOW (done-for-you).",
                hook: "\"The exact blueprint our clients use to go from zero to $10K/month online.\"",
                cta: "Want us to build it for you instead? Revenue Engine package →",
                distribution: "YouTube, Facebook group, Instagram Reels, email nurture",
                conversionTarget: "15-25% to consultation",
              },
              {
                name: "Free 5-Minute Loom Website Review",
                type: "Personalized Video",
                color: "#FF6D00",
                desc: "Record a personalized Loom video for each prospect reviewing their website with 3 specific improvement suggestions. This is the highest-converting lead magnet because it's personalized and shows expertise immediately.",
                hook: "\"I recorded a 5-minute video showing 3 things that are costing your website customers. No strings attached.\"",
                cta: "If you want help implementing these, let's talk →",
                distribution: "Cold email, LinkedIn DMs, Upwork proposals",
                conversionTarget: "40-60% response rate",
              },
              {
                name: "WordPress Speed Optimization Mini-Course",
                type: "Email Course (5 days)",
                color: "#6C63FF",
                desc: "5-day email course teaching business owners how to speed up their WordPress site. Day 1: Image optimization. Day 2: Caching. Day 3: Plugin audit. Day 4: Hosting. Day 5: Advanced tips. Builds trust over 5 days.",
                hook: "\"Your slow website is killing your Google rankings. Fix it in 5 days (free).\"",
                cta: "Day 6 email: \"Want us to handle all of this for you? Here's our Speed Optimization package.\"",
                distribution: "Blog sidebar, Facebook group, LinkedIn articles",
                conversionTarget: "30-40% open rate, 10-15% to consultation",
              },
            ].map((lm, i) => (
              <div key={i} style={{
                padding: 20, borderRadius: 16, marginBottom: 12,
                background: "#111827", border: `1px solid ${lm.color}20`,
                borderLeft: `4px solid ${lm.color}`,
                opacity: animate ? 1 : 0, transform: animate ? "translateX(0)" : "translateX(-20px)",
                transition: `all 0.5s ease ${i * 0.1}s`,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10, flexWrap: "wrap", gap: 8 }}>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: lm.color }}>{lm.name}</div>
                    <span style={{ fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 4, background: `${lm.color}15`, color: lm.color }}>{lm.type}</span>
                  </div>
                  <span style={{ fontSize: 10, fontWeight: 600, padding: "3px 8px", borderRadius: 4, background: "#00C85315", color: "#00C853", fontFamily: "'JetBrains Mono'" }}>{lm.conversionTarget}</span>
                </div>
                <div style={{ fontSize: 12, color: "#94a3b8", lineHeight: 1.6, marginBottom: 10 }}>{lm.desc}</div>
                <div style={{ padding: 12, borderRadius: 10, background: "#0f172a", marginBottom: 8 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: "#FFE082", marginBottom: 3 }}>HOOK</div>
                  <div style={{ fontSize: 12, color: "#e2e8f0", fontStyle: "italic" }}>{lm.hook}</div>
                </div>
                <div style={{ padding: 12, borderRadius: 10, background: "#00C85306", marginBottom: 8 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: "#00C853", marginBottom: 3 }}>CTA (CALL TO ACTION)</div>
                  <div style={{ fontSize: 12, color: "#e2e8f0" }}>{lm.cta}</div>
                </div>
                <div style={{ fontSize: 11, color: "#64748b" }}>📍 Distribution: {lm.distribution}</div>
              </div>
            ))}
          </>
        )}

        {/* ===== SALES SCRIPTS TAB ===== */}
        {tab === "scripts" && (
          <>
            <div style={{ fontFamily: "'JetBrains Mono'", fontSize: 10, letterSpacing: 2, color: "#D4A017", marginBottom: 14, textAlign: "center" }}>
              HORMOZI CLOSING FRAMEWORKS FOR 104DIGITAL
            </div>

            {[
              {
                title: "Upwork Proposal Script (High-Ticket)",
                color: "#D4A017",
                sections: [
                  { label: "HOOK (Pattern Interrupt)", text: "\"Hi [Name], I almost didn't bid on this — but then I noticed [specific detail from their brief] and realized this is exactly the type of project where we deliver our best work.\"" },
                  { label: "PROBLEM AGITATION", text: "\"Most businesses in [their industry] are losing $5K-$20K/month because their website loads in 5+ seconds, isn't mobile-optimized, and has zero conversion optimization. Based on your brief, I can see you're dealing with [specific problem they mentioned].\"" },
                  { label: "SOLUTION + PROOF", text: "\"We recently built a similar [website type] for [client type]. Results: 40% increase in conversions, 3x more leads, page load under 2 seconds. Here's the live site: [link]. Your project would follow our proven 3-phase process...\"" },
                  { label: "VALUE STACK (Quick)", text: "\"What you get: Custom design + development, SEO optimization, speed tuning, 30-day support, and a conversion-focused structure built to generate ROI — not just look pretty.\"" },
                  { label: "RISK REVERSAL", text: "\"We back every project with our [14-Day Launch / ROI / 30-Day Risk-Free] guarantee. If we don't deliver, you don't pay. Simple as that.\"" },
                  { label: "CTA + SCARCITY", text: "\"I'd love to discuss your vision. We take on only [3-5] projects per month and have [X] slots left for [month]. Here's my Calendly: [link]\"" },
                ],
              },
              {
                title: "Discovery Call Script (15 min)",
                color: "#2979FF",
                sections: [
                  { label: "OPENING (2 min)", text: "\"Thanks for hopping on! Before I tell you about us, I'd love to understand your business and what you're trying to achieve. Tell me about [company name] — what do you do?\"" },
                  { label: "PAIN DISCOVERY (5 min)", text: "\"What's the #1 challenge with your current website/digital presence right now? How long has this been going on? What has that cost you in terms of lost business/revenue? Have you tried to fix it before? What happened?\"" },
                  { label: "DREAM OUTCOME (3 min)", text: "\"In a perfect world, if we could wave a magic wand — what would your website/digital presence look like 90 days from now? What would that mean for your business revenue? How would that change things for you personally?\"" },
                  { label: "SOLUTION MATCH (3 min)", text: "\"Based on everything you've told me, our [Package Name] is exactly what you need. It solves [pain 1], [pain 2], and [pain 3]. Let me walk you through what you'd get...\" [Present value stack]" },
                  { label: "CLOSE (2 min)", text: "\"The investment for this is [price] — which, given you told me this problem is costing you $[X] per month, means this pays for itself in [timeframe]. Plus, you're backed by our [guarantee]. Would you like to get started this week?\"" },
                ],
              },
              {
                title: "Objection Handling Scripts",
                color: "#FF6D00",
                sections: [
                  { label: "\"IT'S TOO EXPENSIVE\"", text: "\"I totally understand. Let me ask: what's it costing you right now to NOT have this? You mentioned losing roughly $[X]/month. Over the next 12 months, that's $[12X] in lost revenue. Our solution costs [price] once. The math shows this pays for itself [X] times over.\"" },
                  { label: "\"I NEED TO THINK ABOUT IT\"", text: "\"Of course — this is an important decision. What specifically do you need to think about? Is it the price, the timing, or something about the approach? [Address the real objection]. Remember, our guarantee means there's zero risk in starting now.\"" },
                  { label: "\"I'VE BEEN BURNED BEFORE\"", text: "\"I hear that a lot, and honestly it makes me angry that our industry has so many bad actors. That's exactly why we built our [guarantee]. Here are 3 clients you can talk to directly: [references]. We have 242 completed projects on Upwork with a 90% success score. We're different because we have to be — our livelihood depends on every single review.\"" },
                  { label: "\"CAN YOU DO IT CHEAPER?\"", text: "\"I could — but I'd have to remove [specific items]. Which of these would you like me to take out? [They won't want to remove anything]. Alternatively, we could do a phased approach: Phase 1 at $[X] now, Phase 2 at $[Y] in 60 days. That way you spread the investment while still getting everything you need.\"" },
                  { label: "\"I FOUND SOMEONE CHEAPER\"", text: "\"That's great that you're comparing options — you should. Quick question: do they offer a [guarantee type] guarantee? Do they have a team of 4 specialists or is it one person? What happens if that person gets sick or disappears? With us, you get a full team, backup developers, and a guarantee. The cheapest option usually ends up being the most expensive when you have to redo it.\"" },
                ],
              },
            ].map((script, i) => (
              <div key={i} style={{
                padding: 22, borderRadius: 16, marginBottom: 16,
                background: "#111827", border: `1px solid ${script.color}25`,
                borderTop: `3px solid ${script.color}`,
              }}>
                <div style={{ fontSize: 15, fontWeight: 800, color: script.color, marginBottom: 16 }}>{script.title}</div>
                {script.sections.map((s, j) => (
                  <div key={j} style={{ marginBottom: 12 }}>
                    <div style={{
                      fontSize: 10, fontWeight: 700, color: script.color, letterSpacing: 1.5, marginBottom: 4,
                      padding: "3px 8px", background: `${script.color}10`, borderRadius: 4, display: "inline-block",
                    }}>{s.label}</div>
                    <div style={{ fontSize: 13, color: "#cbd5e1", lineHeight: 1.7, padding: "6px 0 6px 12px", borderLeft: `2px solid ${script.color}30` }}>
                      {s.text}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </>
        )}
      </div>

      <style>{`
        @keyframes fadeSlide { from { opacity: 0; transform: translateY(15px); } to { opacity: 1; transform: translateY(0); } }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 5px; height: 5px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #2d3748; border-radius: 3px; }
      `}</style>
    </div>
  );
}
