"use client";
import { useState, useEffect, useRef } from "react";

const JOURNEY_STEPS = [
  {
    id: 1,
    phase: "You Decide",
    title: "You want to connect your bank",
    scenario: "You're signing up for a budgeting app. It asks: \"Link your bank account to see all your spending in one place.\"",
    whatHappens: "You tap \"Link my bank account.\" The app doesn't get your login — instead, it sends a formal request to your bank saying: \"This customer wants to share their account data with us.\"",
    behindTheScenes: "The app (called a TPP — Third-Party Provider) creates a consent request via the bank's Open Banking API. No credentials are shared with the app at any point.",
    icon: "📱",
    color: "#6366F1",
    playerHighlight: "you",
  },
  {
    id: 2,
    phase: "Your Bank Steps In",
    title: "Your bank asks you directly",
    scenario: "The app redirects you to your bank's own website or app. You see your bank's familiar login screen — not the app's.",
    whatHappens: "Your bank says: \"This app is asking to see your accounts, balances, and transactions. Do you agree?\" You log in with your bank credentials — directly with your bank, never the app.",
    behindTheScenes: "This is an OAuth2 redirect — the same secure handoff used by \"Sign in with Google.\" Your bank's authentication portal handles everything. The app never sees your password.",
    icon: "🏦",
    color: "#0EA5E9",
    playerHighlight: "bank",
  },
  {
    id: 3,
    phase: "Proving It's You",
    title: "Strong Customer Authentication (SCA)",
    scenario: "After entering your password, your bank sends a push notification to your phone: \"Approve access to your account data?\" You tap Approve and scan your fingerprint.",
    whatHappens: "This is two-factor authentication — something you know (password) plus something you have (your phone) or something you are (fingerprint). Two out of three factors are required by law.",
    behindTheScenes: "PSD2 regulation mandates Strong Customer Authentication for every sensitive action. This prevents unauthorized access even if someone steals your password.",
    icon: "🔐",
    color: "#F59E0B",
    playerHighlight: "regulator",
  },
  {
    id: 4,
    phase: "Permission Granted",
    title: "Consent is created — with limits",
    scenario: "Your bank confirms: \"Access granted. The app can view your accounts, balances, and transactions for the next 90 days.\"",
    whatHappens: "Your consent has a built-in expiration date. After 90 days, the app must ask you again. You can also revoke access at any time through your bank — no questions asked.",
    behindTheScenes: "The consent object is stored with a specific scope (what data), validity period (max 90 days), and access frequency limits (the app can check up to 4 times per day without bothering you).",
    icon: "✅",
    color: "#10B981",
    playerHighlight: "you",
  },
  {
    id: 5,
    phase: "Data Flows Securely",
    title: "The app reads your data — never stores your login",
    scenario: "The budgeting app now shows your spending breakdown, account balances, and recent transactions — pulled directly from your bank in real time.",
    whatHappens: "Every time the app fetches your data, it uses a secure token — not your password. The token only works for what you approved. If you approved \"view transactions,\" the app can't move your money.",
    behindTheScenes: "The app calls standardized API endpoints (GET /accounts, GET /transactions) using an access token. The bank validates the token, checks the consent scope, and returns only the permitted data.",
    icon: "📊",
    color: "#8B5CF6",
    playerHighlight: "app",
  },
  {
    id: 6,
    phase: "You Stay in Control",
    title: "Revoke, expire, or renew — it's always your choice",
    scenario: "Three months later, you get a notification: \"Your access is expiring. Re-authorize to continue using the app with your bank data.\"",
    whatHappens: "You can re-authorize for another 90 days, or simply let it expire. You can also go to your bank's dashboard at any time and revoke access immediately — the app loses access instantly.",
    behindTheScenes: "The consent lifecycle is fully managed: automatic expiry at 90 days, instant revocation via DELETE /consents, and re-authentication requiring fresh SCA. You're never locked in.",
    icon: "🔄",
    color: "#EC4899",
    playerHighlight: "you",
  },
];

const PLAYERS = [
  {
    id: "you",
    label: "You",
    subtitle: "The Customer",
    desc: "You decide who can see your data, for how long, and can revoke it any time.",
    icon: "👤",
    color: "#6366F1",
    examples: "Any person with a bank account who wants to use a fintech app",
  },
  {
    id: "app",
    label: "The App",
    subtitle: "Third-Party Provider (TPP)",
    desc: "The fintech app that wants to access your bank data — with your permission.",
    icon: "📱",
    color: "#8B5CF6",
    examples: "Budgeting apps, payment apps, lending platforms, investment tools",
  },
  {
    id: "bank",
    label: "Your Bank",
    subtitle: "Account Servicing Payment Service Provider (ASPSP)",
    desc: "Your bank protects your data and only shares it when you explicitly approve.",
    icon: "🏦",
    color: "#0EA5E9",
    examples: "Any licensed bank or payment institution in the EU/EEA",
  },
  {
    id: "regulator",
    label: "The Regulator",
    subtitle: "EU Financial Authorities",
    desc: "Sets the rules that protect you — consent limits, strong authentication, data access rights.",
    icon: "⚖️",
    color: "#F59E0B",
    examples: "European Banking Authority (EBA), national regulators (CSSF, CBI, BaFin)",
  },
];

const PROTECTIONS = [
  {
    title: "Your password stays with your bank",
    desc: "Apps never see your banking credentials. You always log in directly with your bank.",
    icon: "🔑",
  },
  {
    title: "Two-factor authentication is mandatory",
    desc: "Every sensitive action requires two proofs of identity — like a password plus fingerprint.",
    icon: "🛡️",
  },
  {
    title: "Access expires automatically",
    desc: "No app can access your data forever. Consent expires after 90 days maximum.",
    icon: "⏱️",
  },
  {
    title: "You can revoke access instantly",
    desc: "Changed your mind? One tap in your bank's app and the connection is severed immediately.",
    icon: "✋",
  },
  {
    title: "Apps can only see what you approved",
    desc: "If you approved \"view transactions,\" the app can't touch your balance or move money.",
    icon: "👁️",
  },
  {
    title: "Every app is licensed and verified",
    desc: "Only regulated, certified companies can request access. Your bank verifies their digital certificates.",
    icon: "📜",
  },
];

function useInView(ref, threshold = 0.15) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref, threshold]);
  return inView;
}

function FadeIn({ children, delay = 0, style = {} }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(32px)",
      transition: `opacity 0.7s cubic-bezier(0.4,0,0.2,1) ${delay}s, transform 0.7s cubic-bezier(0.4,0,0.2,1) ${delay}s`,
      ...style
    }}>
      {children}
    </div>
  );
}

export default function UserJourney() {
  const [activeStep, setActiveStep] = useState(0);
  const [viewMode, setViewMode] = useState("simple");
  const [expandedProtection, setExpandedProtection] = useState(null);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const autoPlayRef = useRef(null);

  useEffect(() => {
    if (isAutoPlaying) {
      autoPlayRef.current = setInterval(() => {
        setActiveStep(prev => {
          if (prev >= JOURNEY_STEPS.length - 1) { setIsAutoPlaying(false); return prev; }
          return prev + 1;
        });
      }, 4000);
    }
    return () => clearInterval(autoPlayRef.current);
  }, [isAutoPlaying]);

  const startAutoPlay = () => { setActiveStep(0); setIsAutoPlaying(true); };

  const step = JOURNEY_STEPS[activeStep];
  const highlightedPlayer = PLAYERS.find(p => p.id === step.playerHighlight);

  const fontLink = "https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;0,8..60,700;1,8..60,400&display=swap";

  return (
    <div style={{ fontFamily: "'Outfit', sans-serif", background: "#FAFAF9", color: "#1C1917", minHeight: "100vh" }}>
      <link href={fontLink} rel="stylesheet" />
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::selection { background: rgba(99,102,241,0.2); }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #D6D3D1; border-radius: 3px; }
        .serif { font-family: 'Source Serif 4', Georgia, serif; }
        .step-pill { padding: 8px 16px; border: 1.5px solid #E7E5E4; border-radius: 100px; background: white; color: #78716C; cursor: pointer; font-family: inherit; font-size: 13px; font-weight: 500; transition: all 0.3s cubic-bezier(0.4,0,0.2,1); display: flex; align-items: center; gap: 8px; white-space: nowrap; }
        .step-pill:hover { border-color: #A8A29E; background: #F5F5F4; transform: translateY(-1px); }
        .step-pill.active { border-color: var(--step-color); background: var(--step-bg); color: var(--step-color); box-shadow: 0 2px 12px var(--step-shadow); transform: translateY(-2px); }
        .mode-btn { padding: 6px 16px; border: 1.5px solid #E7E5E4; border-radius: 8px; background: white; color: #78716C; cursor: pointer; font-family: inherit; font-size: 12px; font-weight: 600; transition: all 0.2s; letter-spacing: 0.5px; text-transform: uppercase; }
        .mode-btn:hover { border-color: #A8A29E; }
        .mode-btn.active { border-color: #6366F1; background: rgba(99,102,241,0.06); color: #6366F1; }
        .player-card { padding: 24px; border-radius: 20px; border: 2px solid #F5F5F4; background: white; transition: all 0.4s cubic-bezier(0.4,0,0.2,1); cursor: default; }
        .player-card:hover { transform: translateY(-4px); box-shadow: 0 12px 40px rgba(0,0,0,0.06); }
        .player-card.highlighted { border-color: var(--player-color); box-shadow: 0 8px 32px var(--player-shadow); transform: translateY(-4px); }
        .protection-card { padding: 20px 24px; border-radius: 16px; border: 1.5px solid #F5F5F4; background: white; transition: all 0.3s; cursor: pointer; }
        .protection-card:hover { border-color: #E7E5E4; transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.04); }
        .auto-play-btn { padding: 12px 28px; border: 2px solid #6366F1; border-radius: 100px; background: #6366F1; color: white; cursor: pointer; font-family: inherit; font-size: 14px; font-weight: 600; transition: all 0.3s; letter-spacing: 0.3px; }
        .auto-play-btn:hover { background: #4F46E5; transform: translateY(-2px); box-shadow: 0 8px 24px rgba(99,102,241,0.3); }
        .nav-arrow { width: 44px; height: 44px; border-radius: 50%; border: 1.5px solid #E7E5E4; background: white; color: #78716C; cursor: pointer; font-size: 18px; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
        .nav-arrow:hover { border-color: #6366F1; color: #6366F1; transform: scale(1.08); }
        .nav-arrow:disabled { opacity: 0.3; cursor: default; transform: none; }
        @keyframes slideIn { from { opacity: 0; transform: translateX(24px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes scaleIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        .step-content { animation: slideIn 0.5s cubic-bezier(0.4,0,0.2,1); }
        .grain { position: fixed; top: 0; left: 0; right: 0; bottom: 0; pointer-events: none; opacity: 0.3; z-index: 0; background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E"); }
      `}</style>

      <div className="grain" />

      {/* Hero */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: 1120, margin: "0 auto", padding: "60px 32px 40px" }}>
        <FadeIn>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: "linear-gradient(135deg, #6366F1, #8B5CF6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🔗</div>
            <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", color: "#6366F1" }}>Open Banking · PSD2</span>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h1 className="serif" style={{ fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 700, lineHeight: 1.1, letterSpacing: -1, color: "#0C0A09", maxWidth: 720 }}>
            What happens when you tap{" "}
            <span style={{ color: "#6366F1", fontStyle: "italic" }}>"Link my bank account"</span>?
          </h1>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p style={{ fontSize: 19, color: "#57534E", lineHeight: 1.6, maxWidth: 600, marginTop: 20 }}>
            A step-by-step guide to Open Banking — how your data moves, who protects it, and why you're always in control.
          </p>
        </FadeIn>

        <FadeIn delay={0.3}>
          <div style={{ display: "flex", gap: 12, marginTop: 32, flexWrap: "wrap", alignItems: "center" }}>
            <button className="auto-play-btn" onClick={startAutoPlay}>
              {isAutoPlaying ? "⏸ Playing..." : "▶ Walk me through it"}
            </button>
            <span style={{ fontSize: 13, color: "#A8A29E" }}>6 steps · 2 min read</span>
          </div>
        </FadeIn>
      </div>

      {/* The Players */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: 1120, margin: "0 auto", padding: "40px 32px 60px" }}>
        <FadeIn>
          <div style={{ marginBottom: 32 }}>
            <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", color: "#A8A29E" }}>Who's Involved</span>
            <h2 className="serif" style={{ fontSize: 32, fontWeight: 700, color: "#0C0A09", marginTop: 8 }}>Four players, one goal: <span style={{ color: "#6366F1" }}>your data, your rules</span></h2>
          </div>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
          {PLAYERS.map((p, i) => (
            <FadeIn key={p.id} delay={0.08 * i}>
              <div
                className={`player-card ${step.playerHighlight === p.id ? "highlighted" : ""}`}
                style={{
                  "--player-color": p.color,
                  "--player-shadow": `${p.color}20`,
                }}
              >
                <div style={{ fontSize: 36, marginBottom: 12 }}>{p.icon}</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: "#0C0A09", marginBottom: 2 }}>{p.label}</div>
                <div style={{ fontSize: 11, fontWeight: 600, color: p.color, letterSpacing: 0.5, textTransform: "uppercase", marginBottom: 10 }}>{p.subtitle}</div>
                <p style={{ fontSize: 13, color: "#78716C", lineHeight: 1.5, marginBottom: 12 }}>{p.desc}</p>
                <div style={{ fontSize: 11, color: "#A8A29E", fontStyle: "italic" }}>{p.examples}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* The Journey */}
      <div style={{ position: "relative", zIndex: 1, background: "white", borderTop: "1px solid #F5F5F4", borderBottom: "1px solid #F5F5F4" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", padding: "60px 32px" }}>
          <FadeIn>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 32 }}>
              <div>
                <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", color: "#A8A29E" }}>The Journey</span>
                <h2 className="serif" style={{ fontSize: 32, fontWeight: 700, color: "#0C0A09", marginTop: 8 }}>From tap to data — what really happens</h2>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button className={`mode-btn ${viewMode === "simple" ? "active" : ""}`} onClick={() => setViewMode("simple")}>Simple</button>
                <button className={`mode-btn ${viewMode === "technical" ? "active" : ""}`} onClick={() => setViewMode("technical")}>Technical</button>
              </div>
            </div>
          </FadeIn>

          {/* Step Pills */}
          <div style={{ display: "flex", gap: 8, marginBottom: 32, overflowX: "auto", paddingBottom: 4 }}>
            {JOURNEY_STEPS.map((s, i) => (
              <button
                key={s.id}
                className={`step-pill ${activeStep === i ? "active" : ""}`}
                onClick={() => { setActiveStep(i); setIsAutoPlaying(false); }}
                style={{
                  "--step-color": s.color,
                  "--step-bg": `${s.color}08`,
                  "--step-shadow": `${s.color}15`,
                }}
              >
                <span style={{ fontSize: 16 }}>{s.icon}</span>
                <span>Step {s.id}</span>
              </button>
            ))}
          </div>

          {/* Progress Bar */}
          <div style={{ height: 3, borderRadius: 2, background: "#F5F5F4", marginBottom: 36, overflow: "hidden" }}>
            <div style={{
              width: `${((activeStep + 1) / JOURNEY_STEPS.length) * 100}%`,
              height: "100%",
              background: `linear-gradient(90deg, ${step.color}, ${step.color}99)`,
              borderRadius: 2,
              transition: "width 0.6s cubic-bezier(0.4,0,0.2,1)",
            }} />
          </div>

          {/* Step Content */}
          <div className="step-content" key={activeStep} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "start" }}>
            {/* Left: Story */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                <div style={{
                  width: 56, height: 56, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 28, background: `${step.color}10`, border: `2px solid ${step.color}25`,
                }}>
                  {step.icon}
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: step.color, letterSpacing: 1, textTransform: "uppercase" }}>{step.phase}</div>
                  <div className="serif" style={{ fontSize: 22, fontWeight: 700, color: "#0C0A09", lineHeight: 1.2 }}>{step.title}</div>
                </div>
              </div>

              <div style={{ padding: 20, borderRadius: 16, background: "#FAFAF9", border: "1px solid #F5F5F4", marginBottom: 20 }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: "#A8A29E", letterSpacing: 1, textTransform: "uppercase", marginBottom: 8 }}>The Scenario</div>
                <p className="serif" style={{ fontSize: 16, color: "#44403C", lineHeight: 1.7, fontStyle: "italic" }}>{step.scenario}</p>
              </div>

              <div>
                <div style={{ fontSize: 11, fontWeight: 600, color: "#A8A29E", letterSpacing: 1, textTransform: "uppercase", marginBottom: 8 }}>What's Happening</div>
                <p style={{ fontSize: 15, color: "#57534E", lineHeight: 1.7 }}>{step.whatHappens}</p>
              </div>
            </div>

            {/* Right: Technical + Player */}
            <div>
              {viewMode === "technical" && (
                <div style={{
                  padding: 20, borderRadius: 16, background: "#1C1917", color: "#E7E5E4", marginBottom: 20,
                  border: "1px solid #292524", animation: "scaleIn 0.4s ease",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#EF4444" }} />
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#F59E0B" }} />
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#10B981" }} />
                    <span style={{ fontSize: 11, color: "#78716C", marginLeft: 8, fontFamily: "monospace" }}>behind_the_scenes.md</span>
                  </div>
                  <p style={{ fontSize: 13, lineHeight: 1.7, color: "#A8A29E", fontFamily: "'Outfit', sans-serif" }}>{step.behindTheScenes}</p>
                </div>
              )}

              {/* Active Player Card */}
              {highlightedPlayer && (
                <div style={{
                  padding: 20, borderRadius: 16, border: `2px solid ${highlightedPlayer.color}30`,
                  background: `${highlightedPlayer.color}05`, animation: "fadeIn 0.5s ease",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                    <span style={{ fontSize: 24 }}>{highlightedPlayer.icon}</span>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: "#0C0A09" }}>{highlightedPlayer.label}</div>
                      <div style={{ fontSize: 11, color: highlightedPlayer.color, fontWeight: 600 }}>{highlightedPlayer.subtitle}</div>
                    </div>
                  </div>
                  <p style={{ fontSize: 13, color: "#78716C", lineHeight: 1.5 }}>
                    {activeStep === 0 && "You initiate the connection. You're in the driver's seat — nothing happens without your action."}
                    {activeStep === 1 && "Your bank takes over authentication. It's their job to verify your identity, not the app's."}
                    {activeStep === 2 && "EU regulations require this extra step. It's the law — every bank in Europe must enforce it."}
                    {activeStep === 3 && "You've explicitly granted permission — with clear boundaries and an expiration date you control."}
                    {activeStep === 4 && "The app accesses only what you approved, using a secure token. It never has your login credentials."}
                    {activeStep === 5 && "The power stays with you. Revoke, renew, or let it expire — the choice is always yours."}
                  </p>
                </div>
              )}

              {/* Navigation */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 24 }}>
                <div style={{ display: "flex", gap: 8 }}>
                  <button className="nav-arrow" disabled={activeStep === 0} onClick={() => { setActiveStep(prev => prev - 1); setIsAutoPlaying(false); }}>←</button>
                  <button className="nav-arrow" disabled={activeStep === JOURNEY_STEPS.length - 1} onClick={() => { setActiveStep(prev => prev + 1); setIsAutoPlaying(false); }}>→</button>
                </div>
                <span style={{ fontSize: 13, color: "#A8A29E", fontWeight: 500 }}>
                  Step {activeStep + 1} of {JOURNEY_STEPS.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How Your Data Is Protected */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: 1120, margin: "0 auto", padding: "60px 32px" }}>
        <FadeIn>
          <div style={{ marginBottom: 32 }}>
            <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", color: "#A8A29E" }}>Your Protection</span>
            <h2 className="serif" style={{ fontSize: 32, fontWeight: 700, color: "#0C0A09", marginTop: 8 }}>Six ways Open Banking keeps you safe</h2>
            <p style={{ fontSize: 16, color: "#78716C", marginTop: 8, maxWidth: 560 }}>These aren't optional features — they're legal requirements enforced across every bank in Europe.</p>
          </div>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {PROTECTIONS.map((p, i) => (
            <FadeIn key={i} delay={0.06 * i}>
              <div
                className="protection-card"
                onClick={() => setExpandedProtection(expandedProtection === i ? null : i)}
              >
                <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                  <div style={{ fontSize: 28, lineHeight: 1 }}>{p.icon}</div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#0C0A09", marginBottom: 6, lineHeight: 1.3 }}>{p.title}</div>
                    <p style={{ fontSize: 13, color: "#78716C", lineHeight: 1.6 }}>{p.desc}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* What Is PSD2 / Regulatory Explainer */}
      <div style={{ position: "relative", zIndex: 1, background: "#1C1917", color: "#E7E5E4" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", padding: "60px 32px" }}>
          <FadeIn>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" }}>
              <div>
                <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", color: "#78716C" }}>The Regulation</span>
                <h2 className="serif" style={{ fontSize: 32, fontWeight: 700, color: "#FAFAF9", marginTop: 8, lineHeight: 1.2 }}>
                  PSD2 — the law that makes all this possible
                </h2>
                <p style={{ fontSize: 16, color: "#A8A29E", lineHeight: 1.7, marginTop: 16 }}>
                  The Payment Services Directive 2 (PSD2) is a European regulation that gives you the right to share your bank data with apps you trust — securely and on your terms.
                </p>
                <p style={{ fontSize: 16, color: "#A8A29E", lineHeight: 1.7, marginTop: 12 }}>
                  Before PSD2, connecting a fintech app to your bank often meant handing over your actual login credentials. PSD2 changed that by requiring banks to build secure APIs — standardized doorways that let apps access data without ever seeing your password.
                </p>
              </div>

              <div>
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {[
                    { q: "What does PSD2 stand for?", a: "Payment Services Directive 2 — an EU regulation that governs how payment services and bank data sharing work across Europe." },
                    { q: "Does this apply outside Europe?", a: "PSD2 is EU/EEA law, but similar frameworks exist globally — Open Banking in the UK, Consumer Data Right in Australia, and emerging standards in Brazil, India, and the US." },
                    { q: "What are Berlin Group APIs?", a: "The Berlin Group created the NextGenPSD2 standard — a common \"language\" that banks and apps use to communicate. It defines exactly how data requests, consent, and authentication should work." },
                    { q: "Is my data sold to anyone?", a: "No. Apps can only access data you explicitly approved, for the purpose you approved. They cannot sell your banking data to third parties." },
                  ].map((item, i) => (
                    <div key={i} style={{ padding: 18, borderRadius: 14, background: "#292524", border: "1px solid #3D3836" }}>
                      <div style={{ fontSize: 14, fontWeight: 700, color: "#FAFAF9", marginBottom: 6 }}>{item.q}</div>
                      <p style={{ fontSize: 13, color: "#A8A29E", lineHeight: 1.6 }}>{item.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Footer CTA */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: 1120, margin: "0 auto", padding: "60px 32px", textAlign: "center" }}>
        <FadeIn>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🔐</div>
          <h2 className="serif" style={{ fontSize: 28, fontWeight: 700, color: "#0C0A09", marginBottom: 8 }}>Your data. Your rules. Always.</h2>
          <p style={{ fontSize: 16, color: "#78716C", maxWidth: 480, margin: "0 auto 24px" }}>
            Open Banking puts you in control of who accesses your financial data — protected by law, enforced by technology.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="https://psd2-compliance-dashboard.vercel.app" target="_blank" rel="noopener noreferrer"
              style={{ padding: "12px 28px", borderRadius: 100, background: "#6366F1", color: "white", textDecoration: "none", fontSize: 14, fontWeight: 600, transition: "all 0.2s" }}>
              View Technical Dashboard →
            </a>
            <a href="https://github.com/Abayommy" target="_blank" rel="noopener noreferrer"
              style={{ padding: "12px 28px", borderRadius: 100, background: "white", color: "#1C1917", textDecoration: "none", fontSize: 14, fontWeight: 600, border: "1.5px solid #E7E5E4", transition: "all 0.2s" }}>
              More Projects on GitHub
            </a>
          </div>
        </FadeIn>

        <div style={{ marginTop: 48, paddingTop: 24, borderTop: "1px solid #F5F5F4" }}>
          <p style={{ fontSize: 12, color: "#A8A29E" }}>
            Built by <strong style={{ color: "#57534E" }}>Abayomi Ajayi</strong> — Senior Technical Product Manager · PSD2 & Open Banking · API Platform Strategy
          </p>
        </div>
      </div>
    </div>
  );
}

