import { useState, useEffect } from "react";

const CAMPAIGNS = [
  {
    id: "google_search",
    platform: "Google",
    icon: "🔍",
    type: "Search Ads",
    color: "#4285F4",
    objective: "Capture high-intent prospects actively searching for web development services",
    budget: { daily: "$50-80", monthly: "$1,500-2,400" },
    expectedResults: { cpc: "$2-6", ctr: "4-8%", convRate: "5-10%", cpl: "$30-80", leadsMonth: "20-40" },
    audiences: [
      { name: "Local Melbourne Businesses", keywords: ["web design Melbourne", "WordPress developer Melbourne", "website design agency Melbourne", "ecommerce website Melbourne"], match: "Phrase + Exact" },
      { name: "Service-Specific Searches", keywords: ["WooCommerce developer", "Elementor website designer", "WordPress theme customization", "Shopify store development"], match: "Phrase" },
      { name: "Problem-Aware Searches", keywords: ["website redesign cost", "fix slow WordPress site", "need new business website", "website not generating leads"], match: "Broad Modified" },
      { name: "Competitor & Alternative", keywords: ["affordable web design agency", "best WordPress agency", "hire WordPress developer", "freelance web developer near me"], match: "Phrase" },
    ],
    negativeKeywords: ["free", "tutorial", "course", "learn", "DIY", "template", "Wix", "Squarespace", "job", "salary", "intern"],
    ads: [
      {
        headline1: "Custom WordPress Websites",
        headline2: "14-Day Launch Guarantee",
        headline3: "From $2,997 | Melbourne Agency",
        desc1: "Stop losing customers to a bad website. We build stunning, fast WordPress sites that generate leads — guaranteed live in 14 days or you don't pay.",
        desc2: "242+ projects completed. 90% client success rate. Free consultation. Call now.",
        extensions: ["Call: +61 481 514 525", "Sitelinks: Portfolio | Pricing | Free Audit | Contact", "Location: Broadmeadows VIC"],
      },
      {
        headline1: "E-Commerce Store That Sells",
        headline2: "ROI Guarantee — $10K in 90 Days",
        headline3: "WooCommerce & Shopify Experts",
        desc1: "We don't just build online stores — we build revenue machines. Custom WooCommerce & Shopify stores optimized for conversions.",
        desc2: "200+ products setup. Payment gateways. Email automation. 90-day support included.",
        extensions: ["Call: +61 481 514 525", "Sitelinks: E-Commerce | Case Studies | Pricing | Book Call", "Price: From $7,997"],
      },
    ],
    landingPage: {
      url: "/google-ads-landing",
      headline: "Your Website Is Costing You Customers. Let's Fix That.",
      elements: ["Hero with before/after website mockup", "Trust badges: 242+ projects, 90% JSS, 8+ years", "3 service packages (Good/Better/Best)", "Video testimonial", "Free Audit CTA form", "FAQ section", "Urgency: 'Only 5 slots this month'"],
    },
    funnel: ["Google Search → Landing Page → Free Audit Form → Email Sequence (5 days) → Discovery Call → Proposal → Close"],
  },
  {
    id: "google_remarketing",
    platform: "Google",
    icon: "🔄",
    type: "Remarketing / Display",
    color: "#34A853",
    objective: "Re-engage website visitors who didn't convert on first visit",
    budget: { daily: "$15-25", monthly: "$450-750" },
    expectedResults: { cpc: "$0.50-2", ctr: "0.5-1.5%", convRate: "3-6%", cpl: "$15-40", leadsMonth: "15-30" },
    audiences: [
      { name: "Website Visitors (7 days)", keywords: ["Visited any page in last 7 days but didn't submit form"], match: "Pixel-based" },
      { name: "Service Page Visitors", keywords: ["Visited /services or /pricing but didn't convert"], match: "URL-based" },
      { name: "Blog Readers", keywords: ["Read 2+ blog posts — showing interest in SEO/WordPress topics"], match: "Behavior" },
      { name: "Cart/Form Abandoners", keywords: ["Started quote form but didn't complete submission"], match: "Event-based" },
    ],
    negativeKeywords: ["Already converted (exclude existing leads)", "Bounce rate >90% visitors"],
    ads: [
      {
        headline1: "Still Thinking About Your Website?",
        headline2: "Free Audit Expires Friday",
        headline3: "104Digital — Melbourne's #1 WP Agency",
        desc1: "You checked out our services — now let us show you what we can do. Get a free website audit with specific improvement recommendations.",
        desc2: "No commitment. No pressure. Just insights you can use today.",
        extensions: ["Banner: 300x250, 728x90, 160x600 responsive display ads"],
      },
      {
        headline1: "Your Competitors Are Getting Ahead",
        headline2: "While Your Website Stays The Same",
        headline3: "Book Your Free Strategy Call",
        desc1: "Every day without a professional website is a day your competitors win customers that should be yours.",
        desc2: "Quick 15-min call. See exactly what we'd do differently. Zero obligation.",
        extensions: ["Dynamic remarketing showing specific services they viewed"],
      },
    ],
    landingPage: {
      url: "/welcome-back",
      headline: "Welcome Back — Here's Your Free Website Audit",
      elements: ["Personalized greeting", "Simple 3-field form (Name, URL, Email)", "Case study carousel", "'Only takes 2 minutes' messaging", "Live chat widget"],
    },
    funnel: ["Remarketing Ad → Simplified Landing Page → Free Audit Form → Personalized Loom Video → Follow-up Email → Discovery Call"],
  },
  {
    id: "facebook_lead",
    platform: "Facebook",
    icon: "📘",
    type: "Lead Generation Ads",
    color: "#1877F2",
    objective: "Generate leads from Melbourne business owners using Facebook's native lead forms",
    budget: { daily: "$30-50", monthly: "$900-1,500" },
    expectedResults: { cpc: "$1-3", ctr: "2-5%", convRate: "8-15%", cpl: "$10-25", leadsMonth: "40-80" },
    audiences: [
      { name: "Melbourne Business Owners", keywords: ["Age 25-55 | Melbourne metro | Business owner, Entrepreneur, Small business owner interests"], match: "Interest + Location" },
      { name: "Marketing Decision Makers", keywords: ["Job title: Marketing Manager, CMO, Founder, CEO | Company size: 2-200 | Interests: Digital marketing, SEO"], match: "Demographic + Interest" },
      { name: "E-Commerce Enthusiasts", keywords: ["Interests: Shopify, WooCommerce, online shopping, e-commerce | Behaviors: Online purchases, Business page admin"], match: "Interest + Behavior" },
      { name: "Lookalike: Past Clients", keywords: ["1% Lookalike of past client email list (upload customer list to Meta)"], match: "Lookalike" },
      { name: "Lookalike: Website Visitors", keywords: ["1% Lookalike of website visitors with 30+ second engagement"], match: "Lookalike" },
    ],
    negativeKeywords: ["Exclude existing clients", "Exclude competitors", "Exclude web developers/designers"],
    ads: [
      {
        headline1: "FREE: Your Website Is Losing You Money",
        headline2: "Get Your Free Audit Report →",
        headline3: "",
        desc1: "Most Melbourne business websites fail 30 out of 47 critical checks. Speed. SEO. Mobile. Security. Conversions. Get your personalized audit — see exactly what's costing you customers.",
        desc2: "✅ Takes 2 minutes ✅ No obligation ✅ Personalized video review included",
        extensions: ["Format: Single image + Video ad (test both)", "Creative: Split-screen showing bad website vs good website", "Video: 30-sec Loom-style showing live audit of a real site"],
      },
      {
        headline1: "Is Your Website Embarrassing Your Business?",
        headline2: "Professional Websites from $2,997",
        headline3: "",
        desc1: "Your website is your first impression. If it's slow, ugly, or broken — customers leave in 3 seconds. We build websites that convert visitors into customers. 242+ projects. 14-day guarantee.",
        desc2: "🔥 Only 5 spots left this month. Book your free consultation before they fill up.",
        extensions: ["Format: Carousel showing 4 portfolio projects", "CTA: Book Now / Learn More / Get Quote"],
      },
    ],
    landingPage: {
      url: "Facebook Native Lead Form",
      headline: "Get Your Free Website Performance Audit",
      elements: ["Pre-filled fields (name, email from Facebook)", "3 custom questions: Website URL, Biggest challenge, Timeline", "Thank You screen with Calendly link", "Instant email with audit promise"],
    },
    funnel: ["Facebook Ad → Native Lead Form → Instant Thank You + Calendly Link → Automated Loom Audit (within 24hrs) → Email Sequence → Discovery Call → Proposal"],
  },
  {
    id: "instagram",
    platform: "Instagram",
    icon: "📸",
    type: "Reels + Story Ads",
    color: "#E4405F",
    objective: "Brand awareness + lead generation through visual portfolio content",
    budget: { daily: "$15-30", monthly: "$450-900" },
    expectedResults: { cpc: "$0.50-2", ctr: "1-3%", convRate: "3-8%", cpl: "$15-35", leadsMonth: "15-35" },
    audiences: [
      { name: "Creative Business Owners", keywords: ["Interests: Entrepreneurship, startup culture, branding | Age 22-45 | Melbourne + Australia"], match: "Interest" },
      { name: "E-Commerce & Retail", keywords: ["Interests: Online business, Shopify, product photography | Behaviors: Engaged shoppers"], match: "Interest + Behavior" },
      { name: "Agency Followers", keywords: ["Followers of: web design agencies, Canva, Figma, Elementor, WordPress official"], match: "Interest" },
    ],
    negativeKeywords: ["Age under 21", "Students", "Web development professionals"],
    ads: [
      {
        headline1: "Reel Ad: Before & After Website Transformation",
        headline2: "",
        headline3: "",
        desc1: "[0-3s] Hook: 'This website was costing them $5K/month in lost sales...' [3-10s] Show the old ugly website [10-20s] Dramatic reveal of the new design [20-25s] Show results: '40% more conversions' [25-30s] CTA: 'Want this for YOUR business? Free audit in bio'",
        desc2: "Music: Trending audio | Text overlays throughout | Fast cuts | Satisfying reveal transition",
        extensions: ["Format: 9:16 Reel (15-30 seconds)", "Hashtags: #WebDesign #BeforeAndAfter #SmallBusinessTips #MelbourneBusiness"],
      },
      {
        headline1: "Story Ad: Quick Poll + Offer",
        headline2: "",
        headline3: "",
        desc1: "Slide 1: Poll — 'Is your website bringing you customers? YES / NO' | Slide 2: 'If you said NO, you're not alone. 73% of small business websites fail to generate leads.' | Slide 3: 'We fix that. Free audit → Link in bio'",
        desc2: "Interactive elements: Poll sticker, Swipe-up, Countdown timer for offer deadline",
        extensions: ["Format: 3-slide Story sequence", "Use native Instagram fonts and stickers for organic feel"],
      },
    ],
    landingPage: {
      url: "Link in Bio (Linktree/direct)",
      headline: "See What's Wrong With Your Website — Free",
      elements: ["Mobile-optimized landing page", "One-tap form (pre-fills from social)", "Portfolio carousel", "Reviews slider", "WhatsApp CTA button"],
    },
    funnel: ["Instagram Reel/Story → Link in Bio → Mobile Landing Page → Quick Form → WhatsApp Follow-up → Loom Audit → Call Booking"],
  },
  {
    id: "linkedin",
    platform: "LinkedIn",
    icon: "💼",
    type: "Sponsored Content + InMail",
    color: "#0A66C2",
    objective: "Reach B2B decision makers for high-ticket projects and staff augmentation",
    budget: { daily: "$20-40", monthly: "$600-1,200" },
    expectedResults: { cpc: "$4-10", ctr: "0.5-1.5%", convRate: "3-7%", cpl: "$50-150", leadsMonth: "5-15" },
    audiences: [
      { name: "Business Decision Makers", keywords: ["Job title: CEO, Founder, CTO, Marketing Director, COO | Company size: 10-500 | Location: Australia, US, UK, Canada"], match: "Title + Company" },
      { name: "Agency Owners & Partners", keywords: ["Job title: Agency Owner, Creative Director, Managing Director | Industry: Marketing & Advertising"], match: "Title + Industry" },
      { name: "Startup Founders", keywords: ["Job title: Co-Founder, Founder | Company size: 1-50 | Growth stage | Tech industry"], match: "Title + Stage" },
      { name: "E-Commerce Decision Makers", keywords: ["Job title includes: E-commerce, Digital, Online | Industry: Retail, Consumer Goods"], match: "Title + Industry" },
    ],
    negativeKeywords: ["Web developers", "Freelancers", "Students", "Unemployed"],
    ads: [
      {
        headline1: "Sponsored Post: Staff Augmentation",
        headline2: "",
        headline3: "",
        desc1: "Hiring a full-time developer costs $80K–$150K/year. Or you could get a dedicated senior WordPress developer from our team for $4,997/month. Same quality. Zero HR headaches. Scale up or down monthly.\n\n242+ projects completed. 90% success rate. Top Rated on Upwork.\n\nWe become your development department — without the overhead.\n\n→ Book a 15-min intro call (link in comments)",
        desc2: "Image: Professional team photo or clean infographic comparing in-house vs 104Digital costs",
        extensions: ["Format: Single image post", "CTA: Learn More → Landing page"],
      },
      {
        headline1: "InMail: Personalized Outreach",
        headline2: "",
        headline3: "",
        desc1: "Subject: Quick question about [Company Name]'s website\n\nHi [First Name],\n\nI noticed [Company Name] is growing fast — congrats on [recent achievement/news]. I took a quick look at your website and spotted 3 things that could be hurting your conversions.\n\nWould it be helpful if I recorded a quick 5-minute video walkthrough with specific suggestions? Completely free, no strings.\n\nWe've done this for 240+ companies and the feedback is always 'I wish I'd known this sooner.'\n\nHappy to help either way.\n\n— Shahid, 104Digital",
        desc2: "CTA: 'Yes, send me the video' or 'Book a quick call'",
        extensions: ["Format: Sponsored InMail", "Personalization: Company name, recent news, specific observation"],
      },
    ],
    landingPage: {
      url: "/for-agencies or /staff-augmentation",
      headline: "Stop Hiring. Start Scaling.",
      elements: ["ROI calculator: In-house cost vs 104Digital cost", "Staff augmentation package comparison table", "Agency partnership section", "Case study: 'How we saved [Agency] $60K/year'", "Calendly embed for direct booking"],
    },
    funnel: ["LinkedIn Ad/InMail → Landing Page → ROI Calculator → Calendly Booking → Discovery Call → Custom Proposal → Contract"],
  },
];

const FUNNELS = [
  {
    name: "Cold Traffic Funnel",
    color: "#4285F4",
    desc: "For people who've never heard of 104Digital",
    steps: [
      { stage: "AD", label: "Google/Facebook/IG Ad", detail: "Problem-aware messaging: 'Your website is losing you customers'", icon: "📢" },
      { stage: "LANDING", label: "Landing Page", detail: "Headline + Pain + Solution + Value Stack + Guarantee + CTA Form", icon: "🖥️" },
      { stage: "LEAD MAGNET", label: "Free Website Audit", detail: "Capture email + URL. Deliver personalized Loom video within 24hrs", icon: "🧲" },
      { stage: "NURTURE", label: "5-Day Email Sequence", detail: "D0: Audit delivery | D2: Case study | D4: Value tip | D6: Testimonial | D8: Offer + scarcity", icon: "✉️" },
      { stage: "CALL", label: "Discovery Call", detail: "15-min Hormozi-style discovery: Pain → Dream → Solution → Close", icon: "📞" },
      { stage: "PROPOSAL", label: "3-Tier Proposal", detail: "Good / Better / Best pricing. Sent within 24hrs via PandaDoc", icon: "📄" },
      { stage: "CLOSE", label: "Contract + Deposit", detail: "E-sign contract. 40% deposit. Kickoff within 48hrs", icon: "🤝" },
    ],
  },
  {
    name: "Warm Retargeting Funnel",
    color: "#34A853",
    desc: "For people who visited your site but didn't convert",
    steps: [
      { stage: "TRIGGER", label: "Website Visit (no conversion)", detail: "Facebook Pixel + Google Tag fires on visitors who spent 30+ seconds", icon: "👁️" },
      { stage: "RETARGET AD", label: "Social Proof Ad", detail: "Show testimonials, portfolio, case studies — build trust they missed", icon: "🔄" },
      { stage: "OFFER", label: "Time-Limited Offer", detail: "'Come back this week & get a free SEO audit ($800 value) with any project'", icon: "🎁" },
      { stage: "LANDING", label: "Simplified Form", detail: "Just Name + Email + URL. Fewer fields = higher conversion", icon: "📝" },
      { stage: "FAST TRACK", label: "Direct Calendly", detail: "Skip email sequence. Send straight to booking page — they're warm", icon: "📅" },
      { stage: "CLOSE", label: "Discovery Call → Proposal", detail: "Same closing process as cold funnel but faster timeline", icon: "🤝" },
    ],
  },
  {
    name: "Upwork Funnel",
    color: "#6FDA44",
    desc: "Turning Upwork proposals into high-ticket clients",
    steps: [
      { stage: "BID", label: "Premium Proposal", detail: "7-part Hormozi proposal formula targeting $5K+ jobs. 8-12/day", icon: "📋" },
      { stage: "RESPONSE", label: "Client Responds", detail: "Reply within 1 hour. Ask 2-3 qualifying questions. Build rapport", icon: "💬" },
      { stage: "LOOM", label: "Personalized Video", detail: "Record 3-5 min Loom showing relevant portfolio + approach for THEIR project", icon: "🎥" },
      { stage: "CALL", label: "Zoom/Upwork Call", detail: "15-min discovery call. Use Hormozi script. Identify dream outcome", icon: "📞" },
      { stage: "PROPOSAL", label: "3-Tier Milestone Proposal", detail: "Good/Better/Best with Upwork milestones. Include guarantee", icon: "📄" },
      { stage: "UPSELL", label: "Value Stack Bonuses", detail: "Add free SEO audit + 30-day support + training videos as bonuses", icon: "➕" },
      { stage: "CLOSE", label: "Funded Milestone", detail: "Client funds first milestone. Start within 48hrs. Over-deliver", icon: "✅" },
    ],
  },
  {
    name: "LinkedIn B2B Funnel",
    color: "#0A66C2",
    desc: "For agency partnerships and staff augmentation deals",
    steps: [
      { stage: "CONNECT", label: "Connection Request", detail: "15-20/day to agency owners, CTOs, founders. Personalized note", icon: "🔗" },
      { stage: "ENGAGE", label: "Comment + Like (7 days)", detail: "Engage with their content for 7 days before pitching. Build familiarity", icon: "💬" },
      { stage: "VALUE DM", label: "Free Loom Audit DM", detail: "'I noticed X about your site. Recorded a quick video with 3 suggestions. No strings attached.'", icon: "🎥" },
      { stage: "INTEREST", label: "Start Conversation", detail: "If they reply positively, ask about their development needs and pain points", icon: "🗣️" },
      { stage: "CALENDLY", label: "Book Strategy Call", detail: "Transition to call: 'Happy to show you how we help agencies like yours. 15 min?'", icon: "📅" },
      { stage: "PITCH", label: "Staff Aug / Partnership", detail: "Present staff augmentation packages or white-label partnership on call", icon: "📊" },
      { stage: "TRIAL", label: "1-Week Paid Trial", detail: "Offer 1-week paid trial at discounted rate to prove value. Then monthly contract", icon: "🧪" },
    ],
  },
];

const BUDGET_ALLOCATION = [
  { channel: "Google Search Ads", monthly: 1500, pct: 30, leads: 25, cpl: 60, color: "#4285F4" },
  { channel: "Google Remarketing", monthly: 500, pct: 10, leads: 20, cpl: 25, color: "#34A853" },
  { channel: "Facebook Lead Gen", monthly: 1200, pct: 24, leads: 55, cpl: 22, color: "#1877F2" },
  { channel: "Instagram Reels/Stories", monthly: 600, pct: 12, leads: 25, cpl: 24, color: "#E4405F" },
  { channel: "LinkedIn Sponsored + InMail", monthly: 800, pct: 16, leads: 8, cpl: 100, color: "#0A66C2" },
  { channel: "Tools & Creative", monthly: 400, pct: 8, leads: 0, cpl: 0, color: "#64748b" },
];

export default function AdsFunnels() {
  const [tab, setTab] = useState("campaigns");
  const [expandedCampaign, setExpandedCampaign] = useState(null);
  const [expandedFunnel, setExpandedFunnel] = useState(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => { setTimeout(() => setAnimate(true), 100); }, []);

  const totalBudget = BUDGET_ALLOCATION.reduce((s, b) => s + b.monthly, 0);
  const totalLeads = BUDGET_ALLOCATION.reduce((s, b) => s + b.leads, 0);
  const avgCPL = Math.round(totalBudget / (totalLeads || 1));

  const tabs = [
    { id: "campaigns", label: "Ad Campaigns", icon: "📢" },
    { id: "funnels", label: "Funnel Flows", icon: "⬇️" },
    { id: "budget", label: "Budget & ROI", icon: "💰" },
    { id: "calendar", label: "Launch Calendar", icon: "📅" },
  ];

  return (
    <div style={{ fontFamily: "'Outfit', sans-serif", background: "#080a12", minHeight: "100vh", color: "#e2e8f0" }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;600;700&display=swap" rel="stylesheet" />

      {/* Header */}
      <div style={{ padding: "32px 20px 16px", textAlign: "center", background: "radial-gradient(ellipse at top, rgba(66,133,244,0.07) 0%, transparent 60%)" }}>
        <div style={{ fontFamily: "'JetBrains Mono'", fontSize: 10, letterSpacing: 4, color: "#4285F4", marginBottom: 6 }}>104DIGITAL</div>
        <h1 style={{ fontSize: "clamp(26px, 5vw, 38px)", fontWeight: 900, margin: "0 0 6px", lineHeight: 1.1, background: "linear-gradient(135deg, #4285F4, #34A853, #FBBC05, #EA4335)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          Ads, Funnels & Campaigns
        </h1>
        <p style={{ fontSize: 13, color: "#64748b", maxWidth: 500, margin: "0 auto" }}>Complete advertising system — from ad copy to conversion. Every platform. Every funnel. Every dollar tracked.</p>
      </div>

      {/* Stats Bar */}
      <div style={{ display: "flex", justifyContent: "center", gap: 12, padding: "12px 16px", flexWrap: "wrap" }}>
        {[
          { l: "Monthly Budget", v: `$${totalBudget.toLocaleString()}`, c: "#4285F4" },
          { l: "Expected Leads", v: `${totalLeads}/mo`, c: "#34A853" },
          { l: "Avg CPL", v: `$${avgCPL}`, c: "#FBBC05" },
          { l: "Platforms", v: "5", c: "#EA4335" },
          { l: "Funnels", v: "4", c: "#0A66C2" },
        ].map((s, i) => (
          <div key={i} style={{ padding: "10px 16px", borderRadius: 10, background: `${s.c}08`, border: `1px solid ${s.c}20`, textAlign: "center", minWidth: 100 }}>
            <div style={{ fontSize: 9, color: "#64748b", letterSpacing: 0.5 }}>{s.l}</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: s.c, fontFamily: "'JetBrains Mono'" }}>{s.v}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", justifyContent: "center", gap: 5, padding: "8px 12px", flexWrap: "wrap", marginBottom: 16 }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            padding: "8px 14px", borderRadius: 8, border: "1px solid",
            borderColor: tab === t.id ? "#4285F4" : "#1e293b",
            background: tab === t.id ? "rgba(66,133,244,0.12)" : "transparent",
            color: tab === t.id ? "#93b5fc" : "#64748b", fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "'Outfit'",
          }}><span style={{ marginRight: 5 }}>{t.icon}</span>{t.label}</button>
        ))}
      </div>

      <div style={{ padding: "0 14px 40px", maxWidth: 1000, margin: "0 auto" }}>

        {/* ===== CAMPAIGNS ===== */}
        {tab === "campaigns" && CAMPAIGNS.map((c, idx) => (
          <div key={c.id} style={{
            marginBottom: 14, borderRadius: 16, overflow: "hidden",
            border: `1.5px solid ${c.color}25`, background: `${c.color}03`,
            opacity: animate ? 1 : 0, transform: animate ? "translateY(0)" : "translateY(20px)",
            transition: `all 0.5s ease ${idx * 0.08}s`,
          }}>
            <div onClick={() => setExpandedCampaign(expandedCampaign === c.id ? null : c.id)}
              style={{ padding: "18px 20px", cursor: "pointer" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 22 }}>{c.icon}</span>
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 700, color: c.color, letterSpacing: 1 }}>{c.platform.toUpperCase()}</div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: "#e2e8f0" }}>{c.type}</div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {[
                    { l: "Budget", v: c.budget.monthly },
                    { l: "CPL", v: c.expectedResults.cpl },
                    { l: "Leads", v: c.expectedResults.leadsMonth },
                  ].map((m, i) => (
                    <div key={i} style={{ textAlign: "center", padding: "4px 10px", borderRadius: 6, background: `${c.color}10` }}>
                      <div style={{ fontSize: 8, color: "#64748b" }}>{m.l}</div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: c.color, fontFamily: "'JetBrains Mono'" }}>{m.v}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ fontSize: 12, color: "#8892b0", marginTop: 6 }}>{c.objective}</div>
            </div>

            {expandedCampaign === c.id && (
              <div style={{ padding: "0 20px 22px", animation: "fadeIn 0.3s ease" }}>
                {/* KPIs */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
                  {Object.entries(c.expectedResults).map(([k, v]) => (
                    <div key={k} style={{ flex: "1 1 80px", padding: "8px 10px", borderRadius: 8, background: "#0f172a", textAlign: "center" }}>
                      <div style={{ fontSize: 8, color: "#64748b", textTransform: "uppercase" }}>{k.replace(/([A-Z])/g, ' $1')}</div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: c.color, fontFamily: "'JetBrains Mono'" }}>{v}</div>
                    </div>
                  ))}
                </div>

                {/* Audiences */}
                <div style={{ fontSize: 10, fontWeight: 700, color: c.color, letterSpacing: 1.5, marginBottom: 8 }}>🎯 TARGET AUDIENCES</div>
                {c.audiences.map((a, i) => (
                  <div key={i} style={{ padding: "10px 14px", marginBottom: 4, borderRadius: 10, background: i % 2 === 0 ? "#0f172a" : "transparent", border: "1px solid #1e293b30" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: "#e2e8f0" }}>{a.name}</div>
                      <span style={{ fontSize: 9, padding: "2px 6px", borderRadius: 4, background: `${c.color}15`, color: c.color }}>{a.match}</span>
                    </div>
                    <div style={{ fontSize: 11, color: "#64748b", marginTop: 3 }}>{a.keywords.join(" • ")}</div>
                  </div>
                ))}

                {/* Negative Keywords */}
                <div style={{ padding: 12, borderRadius: 10, background: "#D5000006", border: "1px solid #D5000015", marginTop: 10, marginBottom: 14 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: "#D50000", marginBottom: 4 }}>🚫 NEGATIVE KEYWORDS / EXCLUSIONS</div>
                  <div style={{ fontSize: 11, color: "#94a3b8" }}>{c.negativeKeywords.join(" • ")}</div>
                </div>

                {/* Ad Copy */}
                <div style={{ fontSize: 10, fontWeight: 700, color: c.color, letterSpacing: 1.5, marginBottom: 8 }}>📝 AD COPY (READY TO LAUNCH)</div>
                {c.ads.map((ad, i) => (
                  <div key={i} style={{ padding: 16, borderRadius: 12, background: "#111827", border: `1px solid ${c.color}20`, marginBottom: 8 }}>
                    <div style={{ marginBottom: 8 }}>
                      {[ad.headline1, ad.headline2, ad.headline3].filter(Boolean).map((h, j) => (
                        <span key={j} style={{ fontSize: 14, fontWeight: 700, color: c.color }}>
                          {h}{j < 2 && ad[`headline${j + 2}`] ? " | " : ""}
                        </span>
                      ))}
                    </div>
                    <div style={{ fontSize: 12, color: "#cbd5e1", lineHeight: 1.7, marginBottom: 6, whiteSpace: "pre-line" }}>{ad.desc1}</div>
                    {ad.desc2 && <div style={{ fontSize: 11, color: "#8892b0", lineHeight: 1.6, marginBottom: 6 }}>{ad.desc2}</div>}
                    <div style={{ fontSize: 10, color: "#64748b" }}>
                      {ad.extensions.map((e, k) => <div key={k}>📌 {e}</div>)}
                    </div>
                  </div>
                ))}

                {/* Landing Page */}
                <div style={{ padding: 14, borderRadius: 12, background: "#00C85306", border: "1px solid #00C85320", marginBottom: 10 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: "#00C853", letterSpacing: 1, marginBottom: 6 }}>🖥️ LANDING PAGE: {c.landingPage.url}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0", marginBottom: 6 }}>"{c.landingPage.headline}"</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                    {c.landingPage.elements.map((e, i) => (
                      <span key={i} style={{ fontSize: 10, padding: "3px 8px", borderRadius: 4, background: "#00C85310", color: "#69f0ae" }}>✓ {e}</span>
                    ))}
                  </div>
                </div>

                {/* Funnel Flow */}
                <div style={{ padding: 14, borderRadius: 12, background: `${c.color}06`, border: `1px solid ${c.color}15` }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: c.color, letterSpacing: 1, marginBottom: 6 }}>⬇️ FUNNEL FLOW</div>
                  <div style={{ fontSize: 12, color: "#cbd5e1", lineHeight: 1.8 }}>{c.funnel[0]}</div>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* ===== FUNNELS ===== */}
        {tab === "funnels" && FUNNELS.map((f, fi) => (
          <div key={fi} style={{ marginBottom: 20, opacity: animate ? 1 : 0, transform: animate ? "translateY(0)" : "translateY(20px)", transition: `all 0.5s ease ${fi * 0.12}s` }}>
            <div onClick={() => setExpandedFunnel(expandedFunnel === fi ? null : fi)}
              style={{ padding: "16px 18px", borderRadius: "14px 14px 0 0", background: `${f.color}10`, border: `1.5px solid ${f.color}30`, borderBottom: expandedFunnel === fi ? "none" : `1.5px solid ${f.color}30`, cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 16, fontWeight: 800, color: f.color }}>{f.name}</div>
                <div style={{ fontSize: 12, color: "#8892b0" }}>{f.desc}</div>
              </div>
              <div style={{ fontSize: 12, color: f.color, fontWeight: 600 }}>{f.steps.length} steps</div>
            </div>

            {expandedFunnel === fi && (
              <div style={{ padding: 20, borderRadius: "0 0 14px 14px", background: "#0f172a", border: `1.5px solid ${f.color}30`, borderTop: "none" }}>
                {f.steps.map((step, si) => (
                  <div key={si}>
                    <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", minWidth: 40 }}>
                        <div style={{ width: 36, height: 36, borderRadius: 10, background: `${f.color}15`, border: `1.5px solid ${f.color}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{step.icon}</div>
                        {si < f.steps.length - 1 && <div style={{ width: 2, height: 30, background: `${f.color}25`, margin: "4px 0" }} />}
                      </div>
                      <div style={{ flex: 1, paddingBottom: si < f.steps.length - 1 ? 12 : 0 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
                          <span style={{ fontSize: 9, fontWeight: 700, padding: "2px 6px", borderRadius: 4, background: `${f.color}15`, color: f.color, fontFamily: "'JetBrains Mono'" }}>{step.stage}</span>
                          <span style={{ fontSize: 13, fontWeight: 700, color: "#e2e8f0" }}>{step.label}</span>
                        </div>
                        <div style={{ fontSize: 12, color: "#8892b0", lineHeight: 1.5 }}>{step.detail}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}

        {/* ===== BUDGET ===== */}
        {tab === "budget" && (
          <>
            <div style={{ fontFamily: "'JetBrains Mono'", fontSize: 10, letterSpacing: 2, color: "#4285F4", marginBottom: 16, textAlign: "center" }}>MONTHLY AD SPEND ALLOCATION & ROI PROJECTIONS</div>

            {/* Budget Table */}
            {BUDGET_ALLOCATION.map((b, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", marginBottom: 6, borderRadius: 10, background: "#111827", border: "1px solid #1e293b" }}>
                <div style={{ width: 4, height: 36, borderRadius: 2, background: b.color }} />
                <div style={{ flex: "1 1 140px" }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0" }}>{b.channel}</div>
                  <div style={{ fontSize: 10, color: "#64748b" }}>{b.pct}% of budget</div>
                </div>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  {[
                    { l: "Spend", v: `$${b.monthly.toLocaleString()}` },
                    { l: "Leads", v: b.leads || "—" },
                    { l: "CPL", v: b.cpl ? `$${b.cpl}` : "—" },
                  ].map((m, j) => (
                    <div key={j} style={{ textAlign: "center", minWidth: 55 }}>
                      <div style={{ fontSize: 8, color: "#64748b" }}>{m.l}</div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: b.color, fontFamily: "'JetBrains Mono'" }}>{m.v}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Budget Visual Bar */}
            <div style={{ padding: 16, borderRadius: 14, background: "#0f172a", border: "1px solid #1e293b", margin: "16px 0" }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: "#64748b", letterSpacing: 1, marginBottom: 8 }}>BUDGET DISTRIBUTION</div>
              <div style={{ display: "flex", borderRadius: 6, overflow: "hidden", height: 24 }}>
                {BUDGET_ALLOCATION.map((b, i) => (
                  <div key={i} style={{ width: `${b.pct}%`, background: b.color, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontSize: 8, fontWeight: 700, color: "#fff" }}>{b.pct}%</span>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
                {BUDGET_ALLOCATION.map((b, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 10, color: "#8892b0" }}>
                    <div style={{ width: 8, height: 8, borderRadius: 2, background: b.color }} />{b.channel}
                  </div>
                ))}
              </div>
            </div>

            {/* ROI Projections */}
            <div style={{ padding: 20, borderRadius: 16, background: "linear-gradient(135deg, rgba(66,133,244,0.06), rgba(52,168,83,0.06))", border: "1px solid rgba(66,133,244,0.2)" }}>
              <div style={{ fontFamily: "'JetBrains Mono'", fontSize: 10, letterSpacing: 2, color: "#34A853", marginBottom: 14 }}>ROI PROJECTION (CONSERVATIVE)</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 10 }}>
                {[
                  { l: "Monthly Ad Spend", v: `$${totalBudget.toLocaleString()}`, c: "#EA4335" },
                  { l: "Total Leads/Month", v: totalLeads, c: "#4285F4" },
                  { l: "Avg Cost Per Lead", v: `$${avgCPL}`, c: "#FBBC05" },
                  { l: "Lead → Call Rate", v: "30%", c: "#34A853" },
                  { l: "Calls/Month", v: Math.round(totalLeads * 0.3), c: "#0A66C2" },
                  { l: "Call → Close Rate", v: "25%", c: "#E4405F" },
                  { l: "New Clients/Month", v: Math.round(totalLeads * 0.3 * 0.25), c: "#34A853" },
                  { l: "Avg Deal Value", v: "$4,500", c: "#FBBC05" },
                  { l: "Monthly Revenue", v: `$${(Math.round(totalLeads * 0.3 * 0.25) * 4500).toLocaleString()}`, c: "#34A853" },
                  { l: "Monthly ROI", v: `${Math.round(((Math.round(totalLeads * 0.3 * 0.25) * 4500) / totalBudget) * 100 - 100)}%`, c: "#4285F4" },
                  { l: "Revenue Per $1 Spent", v: `$${(Math.round(totalLeads * 0.3 * 0.25) * 4500 / totalBudget).toFixed(1)}`, c: "#FBBC05" },
                  { l: "Annual Revenue (projected)", v: `$${(Math.round(totalLeads * 0.3 * 0.25) * 4500 * 12).toLocaleString()}`, c: "#34A853" },
                ].map((s, i) => (
                  <div key={i} style={{ padding: "12px 10px", borderRadius: 10, background: `${s.c}08`, border: `1px solid ${s.c}18`, textAlign: "center" }}>
                    <div style={{ fontSize: 9, color: "#64748b", letterSpacing: 0.5 }}>{s.l}</div>
                    <div style={{ fontSize: i >= 8 ? 20 : 16, fontWeight: 800, color: s.c, fontFamily: "'JetBrains Mono'" }}>{s.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* ===== CALENDAR ===== */}
        {tab === "calendar" && (
          <>
            <div style={{ fontFamily: "'JetBrains Mono'", fontSize: 10, letterSpacing: 2, color: "#4285F4", marginBottom: 16, textAlign: "center" }}>90-DAY CAMPAIGN LAUNCH CALENDAR</div>

            {[
              {
                phase: "WEEK 1–2: Setup & Foundation",
                color: "#4285F4",
                tasks: [
                  "Install Google Tag Manager, GA4, Facebook Pixel, LinkedIn Insight Tag on 104digital.com",
                  "Create custom audiences: website visitors, service page visitors, blog readers",
                  "Upload past client email list to Meta & Google for Lookalike audiences",
                  "Design 3 landing pages: General services, E-commerce, Staff Augmentation",
                  "Write all ad copy variations (2 per platform = 10 total ads)",
                  "Design ad creatives: 5 static images + 3 video ads (Reels, Stories, YouTube)",
                  "Set up ConvertKit with 3 email sequences (Welcome, Cold, Post-project)",
                  "Configure Calendly integration with CRM for automatic lead tracking",
                ],
              },
              {
                phase: "WEEK 3–4: Soft Launch",
                color: "#34A853",
                tasks: [
                  "Launch Google Search Ads — Campaign 1 (Melbourne keywords) at $30/day",
                  "Launch Facebook Lead Gen — Campaign 1 (Business owners) at $20/day",
                  "Launch Instagram Reels — 3 portfolio before/after videos (organic + $10/day boost)",
                  "Start LinkedIn outreach (organic only — 15 connections/day + 10 comments/day)",
                  "Monitor daily: CTR, CPC, CPL, form submissions, email opens",
                  "A/B test ad headlines — kill underperformers after 100 impressions",
                  "Set up Google Remarketing audience (minimum 100 visitors needed first)",
                ],
              },
              {
                phase: "WEEK 5–8: Optimize & Scale",
                color: "#FBBC05",
                tasks: [
                  "Analyze Week 3-4 data: Which platform has lowest CPL? Highest quality leads?",
                  "Double budget on top 2 performing campaigns",
                  "Pause/kill campaigns with CPL above $100 (except LinkedIn which is naturally higher)",
                  "Launch Google Remarketing to website visitors who didn't convert",
                  "Launch LinkedIn Sponsored Content ads ($20/day) targeting agency owners",
                  "Create 3 new Reels based on top-performing organic content",
                  "Launch retargeting ads on Facebook/Instagram showing testimonials + case studies",
                  "Test new ad copy variations based on which proposals are winning on Upwork",
                ],
              },
              {
                phase: "WEEK 9–12: Scale Winners",
                color: "#EA4335",
                tasks: [
                  "By now you should know your top 2–3 channels. Allocate 70% of budget to them.",
                  "Scale winning Google Ads campaigns to $80/day with new keyword expansions",
                  "Scale winning Facebook campaigns with Lookalike audiences (1%, 2%, 3%)",
                  "Launch LinkedIn Sponsored InMail campaign for staff augmentation",
                  "Create video case study ads from first clients acquired through ads",
                  "Review full-funnel metrics: Ad → Lead → Call → Proposal → Close → Revenue",
                  "Calculate true ROAS (Return on Ad Spend) — target 5x minimum",
                  "Plan Month 4+ strategy: expand to YouTube ads, podcast sponsorships, or Google Local Service Ads",
                ],
              },
            ].map((phase, i) => (
              <div key={i} style={{
                marginBottom: 14, padding: 20, borderRadius: 16,
                background: "#111827", border: `1px solid ${phase.color}25`, borderLeft: `4px solid ${phase.color}`,
                opacity: animate ? 1 : 0, transform: animate ? "translateX(0)" : "translateX(-20px)",
                transition: `all 0.5s ease ${i * 0.12}s`,
              }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: phase.color, marginBottom: 12 }}>{phase.phase}</div>
                {phase.tasks.map((t, j) => (
                  <div key={j} style={{ display: "flex", gap: 8, padding: "5px 0", fontSize: 12, color: "#cbd5e1", alignItems: "flex-start" }}>
                    <span style={{ color: phase.color, fontWeight: 700, minWidth: 14 }}>→</span>{t}
                  </div>
                ))}
              </div>
            ))}

            {/* Quick Cheat Sheet */}
            <div style={{ padding: 20, borderRadius: 16, background: "linear-gradient(135deg, #D4A01706, #4285F406)", border: "1px solid #D4A01720", marginTop: 12 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#D4A017", letterSpacing: 1.5, marginBottom: 12 }}>⚡ DAILY AD MANAGEMENT CHECKLIST (5 MINUTES)</div>
              {[
                "Check CPL across all platforms — any spikes above normal?",
                "Review new leads in CRM — anyone hot that needs immediate follow-up?",
                "Check ad disapprovals — fix and resubmit within same day",
                "Review budget pacing — are you underspending or overspending?",
                "Reply to any ad comments or DMs within 2 hours",
              ].map((item, i) => (
                <div key={i} style={{ fontSize: 12, color: "#e2e8f0", padding: "4px 0", display: "flex", gap: 8 }}>
                  <span style={{ color: "#D4A017" }}>☐</span>{item}
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 5px; height: 5px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #2d3748; border-radius: 3px; }
      `}</style>
    </div>
  );
}
