import React, { useState, useEffect, useRef } from "react";
import { ChevronRight, Zap, Phone, Mail, MessageCircle, Loader2, Check, AlertCircle, User, Apple, MapPin, Bell, ShieldCheck, Briefcase, ShoppingBag, GraduationCap, Package, Fingerprint, ScanFace } from "lucide-react";

function GoogleG({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.6-6 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 8 3l6-6C34.6 5.1 29.6 3 24 3 12.4 3 3 12.4 3 24s9.4 21 21 21 21-9.4 21-21c0-1.4-.1-2.5-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 15.9 18.9 13 24 13c3.1 0 5.8 1.1 8 3l6-6C34.6 5.1 29.6 3 24 3c-7.4 0-13.7 4.2-16.9 10.3z" />
      <path fill="#4CAF50" d="M24 45c5.5 0 10.4-1.9 14.2-5.1l-6.6-5.6C29.5 35.6 26.9 36.5 24 36.5c-5.3 0-9.7-3.4-11.3-8.1l-6.6 5.1C9.3 40.8 16 45 24 45z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.2 4.2-4.1 5.6l6.6 5.6C40.6 36.6 45 30.9 45 24c0-1.4-.1-2.5-.4-3.5z" />
    </svg>
  );
}

const YELLOW = "#FFC72C";
const INK = "#0B0A08";
const PAPER = "#FFFDF7";
const GREEN = "#1F7A4D";
const RED = "#C63D2F";

function AnimationStyles() {
  return (
    <style>{`
      @keyframes fadeSlideUp { from { opacity:0; transform: translateY(18px);} to { opacity:1; transform: translateY(0);} }
      @keyframes fadeSlideDown { from { opacity:0; transform: translateY(-14px);} to { opacity:1; transform: translateY(0);} }
      @keyframes fadeInScale { from { opacity:0; transform: scale(0.92);} to { opacity:1; transform: scale(1);} }
      @keyframes popIn { 0% { opacity:0; transform: scale(0.6);} 70% { opacity:1; transform: scale(1.06);} 100% { transform: scale(1);} }
      @keyframes roll { 0% { transform: translateX(-40px) rotate(0deg); } 100% { transform: translateX(340px) rotate(1080deg); } }
      @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
      @keyframes slideInLeft { from { opacity:0; transform: translateX(-22px);} to { opacity:1; transform: translateX(0);} }
      @keyframes slideInRight { from { opacity:0; transform: translateX(22px);} to { opacity:1; transform: translateX(0);} }
      @keyframes floaty { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
      @keyframes pulseRing { 0% { transform: scale(1); opacity: 0.5; } 100% { transform: scale(1.35); opacity: 0; } }
      @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-8px); } 75% { transform: translateX(8px); } }
    `}</style>
  );
}

const fx = (name, delay = 0, dur = "0.55s") => ({
  animation: `${name} ${dur} cubic-bezier(0.22,1,0.36,1) both`,
  animationDelay: `${delay}s`,
});

// ---------- Small custom keke icon (brand-consistent stand-in for a tricycle) ----------
function KekeIcon({ size = 24, color = INK }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="4" y="7" width="12" height="8" rx="2" stroke={color} strokeWidth="1.6" />
      <path d="M16 10h3l2 3v2h-5" stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="7" cy="18" r="2.1" stroke={color} strokeWidth="1.6" />
      <circle cx="19" cy="18" r="2.1" stroke={color} strokeWidth="1.6" />
      <path d="M9 15v1M14 15v1" stroke={color} strokeWidth="1.6" />
    </svg>
  );
}

// ---------- Value prop carousel (unchanged from before) ----------
function FareMockup() {
  return (
    <div style={{ width: "220px", backgroundColor: PAPER, borderRadius: "16px", padding: "16px", boxShadow: `0 8px 0 ${INK}0d` }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span style={{ fontSize: "11px", color: INK, opacity: 0.5, fontWeight: 600 }}>ABA MAIN MARKET</span>
        <span style={{ fontSize: "11px", color: INK, opacity: 0.5, fontWeight: 600 }}>→</span>
        <span style={{ fontSize: "11px", color: INK, opacity: 0.5, fontWeight: 600 }}>OZUITEM</span>
      </div>
      <div style={{ marginTop: "10px", display: "flex", alignItems: "baseline", justifyContent: "center", gap: "4px" }}>
        <span style={{ fontSize: "13px", color: INK, fontWeight: 600 }}>₦</span>
        <span style={{ fontSize: "30px", color: INK, fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif" }}>500</span>
      </div>
      <div style={{ textAlign: "center", fontSize: "11px", color: INK, opacity: 0.45, marginTop: "2px" }}>Fixed fare, no negotiation</div>
    </div>
  );
}
function TrackingMockup() {
  return (
    <div style={{ width: "220px", height: "150px", backgroundColor: PAPER, borderRadius: "16px", position: "relative", overflow: "hidden" }}>
      <svg width="220" height="150" viewBox="0 0 220 150">
        <path d="M20 120 Q70 40 110 75 T200 30" fill="none" stroke={INK} strokeWidth="2" strokeDasharray="1 8" strokeLinecap="round" opacity="0.35" />
        <circle cx="20" cy="120" r="5" fill={INK} opacity="0.6" />
        <circle cx="200" cy="30" r="5" fill={INK} opacity="0.6" />
        <circle cx="110" cy="75" r="9" fill={YELLOW} stroke={INK} strokeWidth="1.5" />
      </svg>
      <div style={{ position: "absolute", bottom: "10px", left: "10px", fontSize: "11px", color: INK, opacity: 0.5, fontWeight: 600 }}>3 mins away</div>
    </div>
  );
}
function BookMockup() {
  return (
    <div style={{ width: "220px", backgroundColor: PAPER, borderRadius: "16px", padding: "20px 16px", display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
      <div style={{ width: "64px", height: "64px", borderRadius: "50%", backgroundColor: INK, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Zap size={26} color={YELLOW} fill={YELLOW} />
      </div>
      <span style={{ fontSize: "12.5px", color: INK, fontWeight: 600 }}>Request a keke</span>
    </div>
  );
}
const SLIDES = [
  { headline: "Know your fare before you ride", sub: "See the price up front, every time. No back and forth at the roadside.", mockup: FareMockup },
  { headline: "Track your keke, live", sub: "Watch it approach on the map and know exactly when it'll reach you.", mockup: TrackingMockup },
  { headline: "Book in seconds", sub: "One tap to request a ride. No flagging, no waiting at the junction.", mockup: BookMockup },
];
function ValuePropCarousel({ onDone }) {
  const [index, setIndex] = useState(0);
  const isLast = index === SLIDES.length - 1;
  const slide = SLIDES[index];
  const Mockup = slide.mockup;
  return (
    <div className="w-full h-full flex flex-col" style={{ backgroundColor: YELLOW }}>
      <div className="flex justify-end px-6 pt-6" style={{ height: "36px" }}>
        {!isLast && <button onClick={onDone} style={{ color: INK, opacity: 0.6, fontSize: "13px", fontWeight: 600 }}>Skip</button>}
      </div>
      <div key={index} className="flex-1 flex flex-col items-center justify-center px-8 gap-8">
        <div style={fx("fadeInScale", 0)}><Mockup /></div>
        <div style={{ textAlign: "center" }}>
          <h2 style={{ ...fx("fadeSlideUp", 0.12), fontFamily: "'Space Grotesk', sans-serif", color: INK, fontWeight: 700, fontSize: "22px", lineHeight: 1.25 }}>{slide.headline}</h2>
          <p style={{ ...fx("fadeSlideUp", 0.22), color: INK, opacity: 0.65, fontSize: "13.5px", marginTop: "10px", lineHeight: 1.5, maxWidth: "260px", marginLeft: "auto", marginRight: "auto" }}>{slide.sub}</p>
        </div>
      </div>
      <div className="px-7 pb-8">
        <div className="flex items-center justify-center gap-2 mb-6">
          {SLIDES.map((_, i) => (
            <div key={i} style={{ width: i === index ? "20px" : "6px", height: "6px", borderRadius: "3px", backgroundColor: INK, opacity: i === index ? 0.9 : 0.25, transition: "all 0.25s" }} />
          ))}
        </div>
        <button onClick={() => (isLast ? onDone() : setIndex((i) => i + 1))} className="w-full py-4 font-semibold flex items-center justify-center gap-2" style={{ backgroundColor: INK, color: YELLOW, borderRadius: "16px", fontSize: "15px" }}>
          {isLast ? "Get started" : "Next"} <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

// ---------- Auth choice: phone (primary) or email (secondary) ----------
function AuthChoice({ onChoose }) {
  return (
    <div className="w-full h-full flex flex-col" style={{ backgroundColor: PAPER }}>
      <div className="px-6 pt-12">
        <h2 style={{ ...fx("fadeSlideDown", 0), fontFamily: "'Space Grotesk', sans-serif", color: INK, fontWeight: 700, fontSize: "23px" }}>
          How do you want to sign up?
        </h2>
        <p style={{ ...fx("fadeSlideDown", 0.08), color: INK, opacity: 0.55, fontSize: "13px", marginTop: "8px", lineHeight: 1.5 }}>
          You can add the other option later from settings.
        </p>
      </div>

      <div className="flex-1 flex flex-col justify-center px-7 gap-3">
        <button
          onClick={() => onChoose("phone")}
          style={{ ...fx("fadeSlideUp", 0.16), backgroundColor: INK, color: YELLOW, borderRadius: "16px", padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontWeight: 600, fontSize: "15px" }}
        >
          <Phone size={17} /> Continue with phone number
        </button>

        <div className="flex items-center gap-3 py-1" style={fx("fadeIn", 0.28)}>
          <div className="flex-1 h-px" style={{ backgroundColor: `${INK}22` }} />
          <span style={{ color: INK, opacity: 0.4, fontSize: "12px", fontWeight: 500 }}>or</span>
          <div className="flex-1 h-px" style={{ backgroundColor: `${INK}22` }} />
        </div>

        <button
          onClick={() => onChoose("google")}
          style={{ ...fx("fadeSlideUp", 0.32), border: `2px solid ${INK}22`, borderRadius: "16px", padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontWeight: 600, fontSize: "14.5px", color: INK }}
        >
          <GoogleG /> Continue with Google
        </button>

        <button
          onClick={() => onChoose("apple")}
          style={{ ...fx("fadeSlideUp", 0.38), border: `2px solid ${INK}22`, borderRadius: "16px", padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontWeight: 600, fontSize: "14.5px", color: INK }}
        >
          <Apple size={18} /> Continue with Apple
        </button>

        <button
          onClick={() => onChoose("email")}
          style={{ ...fx("fadeSlideUp", 0.44), border: `2px solid ${INK}22`, borderRadius: "16px", padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontWeight: 600, fontSize: "14.5px", color: INK }}
        >
          <Mail size={17} /> Continue with email
        </button>
      </div>

      <div className="px-7 pb-8" style={fx("fadeIn", 0.55)}>
        <p style={{ color: INK, opacity: 0.45, fontSize: "11.5px", textAlign: "center", lineHeight: 1.6 }}>
          A verified phone number is required to activate any account, even if you sign up another way.
        </p>
      </div>
    </div>
  );
}

// ---------- Phone number entry ----------
function PhoneEntry({ mandatory, onDone }) {
  const [phone, setPhone] = useState("");
  const [touched, setTouched] = useState(false);
  const valid = /^[789]\d{9}$/.test(phone);
  const error = touched && !valid ? "Enter a valid 10-digit Nigerian number" : null;

  return (
    <div className="w-full h-full flex flex-col" style={{ backgroundColor: PAPER }}>
      <div className="px-6 pt-10">
        {mandatory && (
          <div style={{ ...fx("fadeSlideDown", 0), backgroundColor: `${YELLOW}35`, border: `1.5px solid ${YELLOW}`, borderRadius: "12px", padding: "10px 14px", marginBottom: "16px" }}>
            <p style={{ color: INK, fontSize: "12px", fontWeight: 600, lineHeight: 1.5 }}>
              One more step: verify your phone to activate your account.
            </p>
          </div>
        )}
        <h2 style={{ ...fx("fadeSlideDown", 0.05), fontFamily: "'Space Grotesk', sans-serif", color: INK, fontWeight: 700, fontSize: "22px" }}>What's your number?</h2>
        <p style={{ ...fx("fadeSlideDown", 0.1), color: INK, opacity: 0.55, fontSize: "13px", marginTop: "6px", lineHeight: 1.5 }}>We'll text you a code to verify it's you.</p>
      </div>

      <div className="px-6 pt-8 flex-1">
        <label style={{ ...fx("fadeIn", 0.18), color: INK, opacity: 0.6, fontSize: "12px", fontWeight: 600, letterSpacing: "0.02em" }}>PHONE NUMBER</label>
        <div className="flex items-center gap-2.5 px-4 py-3.5 mt-1.5" style={{ ...fx("fadeSlideUp", 0.22), border: `2px solid ${error ? RED : valid ? GREEN : `${INK}33`}`, borderRadius: "14px" }}>
          <Phone size={17} color={INK} style={{ opacity: 0.5, flexShrink: 0 }} />
          <span style={{ color: INK, opacity: 0.6, fontSize: "13.5px", fontFamily: "'IBM Plex Mono', monospace" }}>+234</span>
          <input value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="810 000 0000" className="flex-1 outline-none bg-transparent min-w-0" style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "14.5px", color: INK }} />
        </div>
        {error && <p style={{ color: RED, fontSize: "11.5px", fontWeight: 500, marginTop: "8px" }}>{error}</p>}
      </div>

      <div className="px-7 pb-8" style={fx("fadeSlideUp", 0.3)}>
        <button onClick={() => { setTouched(true); if (valid) onDone(phone); }} disabled={touched && !valid} className="w-full py-4 font-semibold flex items-center justify-center gap-2" style={{ backgroundColor: touched && !valid ? `${INK}33` : INK, color: YELLOW, borderRadius: "16px", fontSize: "15px" }}>
          Send code <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

// ---------- Social auth (Google / Apple one-tap handoff) ----------
function SocialAuth({ provider, onDone }) {
  const [stage, setStage] = useState("connecting");
  const isGoogle = provider === "google";
  const mockAccount = isGoogle ? "chinedu.k@gmail.com" : "chinedu.k@icloud.com";

  useEffect(() => {
    const t = setTimeout(() => setStage("success"), 1300);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-8 text-center gap-5" style={{ backgroundColor: PAPER }}>
      <div style={{ ...fx("popIn", 0), width: "60px", height: "60px", borderRadius: "18px", backgroundColor: `${INK}0d`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {isGoogle ? <GoogleG size={28} /> : <Apple size={28} color={INK} />}
      </div>

      {stage === "connecting" ? (
        <div style={fx("fadeIn", 0.1)}>
          <p style={{ color: INK, fontWeight: 700, fontSize: "16px" }}>Connecting to {isGoogle ? "Google" : "Apple"}</p>
          <p className="flex items-center justify-center gap-1.5 mt-2" style={{ color: INK, opacity: 0.55, fontSize: "13px" }}>
            <Loader2 size={14} className="animate-spin" /> Hang on a moment
          </p>
        </div>
      ) : (
        <div style={fx("fadeSlideUp", 0)}>
          <div style={{ ...fx("popIn", 0), width: "48px", height: "48px", borderRadius: "50%", backgroundColor: `${GREEN}18`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}>
            <Check size={22} color={GREEN} />
          </div>
          <p style={{ color: INK, fontWeight: 700, fontSize: "16px" }}>Signed in as {mockAccount}</p>
          <p style={{ color: INK, opacity: 0.55, fontSize: "13px", marginTop: "8px", lineHeight: 1.5, maxWidth: "260px" }}>
            One more step: verify your phone to activate your account.
          </p>
          <button
            onClick={onDone}
            className="mt-6 py-4 px-8 font-semibold flex items-center justify-center gap-2"
            style={{ backgroundColor: INK, color: YELLOW, borderRadius: "16px", fontSize: "15px" }}
          >
            Continue <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}

// ---------- Email entry ----------
function EmailEntry({ onDone }) {
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const valid = /\S+@\S+\.\S+/.test(email);
  const error = touched && !valid ? "Enter a valid email address" : null;

  return (
    <div className="w-full h-full flex flex-col" style={{ backgroundColor: PAPER }}>
      <div className="px-6 pt-10">
        <h2 style={{ ...fx("fadeSlideDown", 0), fontFamily: "'Space Grotesk', sans-serif", color: INK, fontWeight: 700, fontSize: "22px" }}>What's your email?</h2>
        <p style={{ ...fx("fadeSlideDown", 0.08), color: INK, opacity: 0.55, fontSize: "13px", marginTop: "6px", lineHeight: 1.5 }}>We'll send a code to verify it's you.</p>
      </div>
      <div className="px-6 pt-8 flex-1">
        <label style={{ ...fx("fadeIn", 0.16), color: INK, opacity: 0.6, fontSize: "12px", fontWeight: 600, letterSpacing: "0.02em" }}>EMAIL ADDRESS</label>
        <div className="flex items-center gap-2.5 px-4 py-3.5 mt-1.5" style={{ ...fx("fadeSlideUp", 0.2), border: `2px solid ${error ? RED : valid ? GREEN : `${INK}33`}`, borderRadius: "14px" }}>
          <Mail size={17} color={INK} style={{ opacity: 0.5, flexShrink: 0 }} />
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="flex-1 outline-none bg-transparent min-w-0" style={{ fontSize: "14.5px", color: INK }} />
        </div>
        {error && <p style={{ color: RED, fontSize: "11.5px", fontWeight: 500, marginTop: "8px" }}>{error}</p>}
      </div>
      <div className="px-7 pb-8" style={fx("fadeSlideUp", 0.28)}>
        <button onClick={() => { setTouched(true); if (valid) onDone(email); }} disabled={touched && !valid} className="w-full py-4 font-semibold flex items-center justify-center gap-2" style={{ backgroundColor: touched && !valid ? `${INK}33` : INK, color: YELLOW, borderRadius: "16px", fontSize: "15px" }}>
          Send code <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

// ---------- OTP verification, redesigned: fixed-size centered boxes, auto-focus, backspace nav ----------
function OTPEntry({ contact, channel = "phone", onDone }) {
  const [digits, setDigits] = useState(["", "", "", ""]);
  const [status, setStatus] = useState("idle");
  const [seconds, setSeconds] = useState(28);
  const refs = useRef([]);

  useEffect(() => { refs.current[0]?.focus(); }, []);
  useEffect(() => {
    if (seconds <= 0) return;
    const t = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [seconds]);

  const setDigit = (idx, val) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...digits];
    next[idx] = val;
    setDigits(next);
    setStatus("idle");
    if (val && idx < 3) refs.current[idx + 1]?.focus();
    if (next.every((d) => d)) {
      setStatus("checking");
      setTimeout(() => {
        if (next.join("") === "4210") {
          setStatus("success");
          setTimeout(onDone, 700);
        } else {
          setStatus("error");
        }
      }, 900);
    }
  };

  const handleKeyDown = (idx, e) => {
    if (e.key === "Backspace" && !digits[idx] && idx > 0) refs.current[idx - 1]?.focus();
  };

  const Icon = channel === "phone" ? MessageCircle : Mail;
  const title = channel === "phone" ? "Verify your number" : "Verify your email";
  const destination = channel === "phone" ? `+234 ${contact || "810 000 0000"}` : contact || "you@example.com";

  return (
    <div className="w-full h-full flex flex-col" style={{ backgroundColor: PAPER }}>
      <div className="px-6 pt-10 flex flex-col items-center text-center gap-3">
        <div style={{ ...fx("popIn", 0), width: "52px", height: "52px", borderRadius: "16px", backgroundColor: `${YELLOW}30`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon size={22} color={INK} />
        </div>
        <div>
          <h2 style={{ ...fx("fadeSlideDown", 0.08), fontFamily: "'Space Grotesk', sans-serif", color: INK, fontWeight: 700, fontSize: "21px" }}>{title}</h2>
          <p style={{ ...fx("fadeSlideDown", 0.15), color: INK, opacity: 0.55, fontSize: "13px", marginTop: "6px" }}>Code sent to {destination}</p>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center pt-10 px-6">
        <div className="flex justify-center" style={{ gap: "14px" }}>
          {digits.map((d, idx) => (
            <input
              key={idx}
              ref={(el) => (refs.current[idx] = el)}
              value={d}
              onChange={(e) => setDigit(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              maxLength={1}
              inputMode="numeric"
              className="text-center outline-none"
              style={{
                ...fx("popIn", 0.2 + idx * 0.06),
                width: "58px",
                height: "66px",
                border: `2px solid ${status === "error" ? RED : status === "success" ? GREEN : d ? INK : `${INK}33`}`,
                borderRadius: "16px",
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: "24px",
                fontWeight: 600,
                color: INK,
                backgroundColor: d ? `${YELLOW}25` : "transparent",
              }}
            />
          ))}
        </div>

        <div className="mt-5 min-h-[22px]" style={fx("fadeIn", 0.5)}>
          {status === "checking" && (
            <p className="flex items-center gap-1.5" style={{ color: INK, opacity: 0.55, fontSize: "12.5px" }}><Loader2 size={13} className="animate-spin" /> Checking code...</p>
          )}
          {status === "error" && (
            <p className="flex items-center gap-1.5" style={{ color: RED, fontSize: "12.5px", fontWeight: 500 }}><AlertCircle size={14} /> Incorrect code. Try 4210 for this demo.</p>
          )}
          {status === "success" && (
            <p className="flex items-center gap-1.5" style={{ color: GREEN, fontSize: "12.5px", fontWeight: 600 }}><Check size={14} /> Verified</p>
          )}
        </div>

        <p style={{ ...fx("fadeIn", 0.55), color: INK, opacity: 0.5, fontSize: "13px", marginTop: "24px", textAlign: "center" }}>
          {seconds > 0 ? (<>Resend code in <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 600 }}>00:{seconds.toString().padStart(2, "0")}</span></>) : (
            <button onClick={() => setSeconds(28)} style={{ color: INK, fontWeight: 700, textDecoration: "underline" }}>Resend code</button>
          )}
        </p>
      </div>
    </div>
  );
}

// ---------- Choose role ----------
function ChooseRole({ onDone }) {
  const [selected, setSelected] = useState(null);
  const options = [
    { key: "rider", icon: User, title: "I want to ride", desc: "Book kekes around Abia State.", note: null, anim: "slideInLeft" },
    { key: "owner", icon: KekeIcon, title: "I own a keke", desc: "List your keke and receive ride requests.", note: "Additional verification required", anim: "slideInRight" },
  ];

  return (
    <div className="w-full h-full flex flex-col" style={{ backgroundColor: PAPER }}>
      <div className="px-6 pt-10">
        <h2 style={{ ...fx("fadeSlideDown", 0), fontFamily: "'Space Grotesk', sans-serif", color: INK, fontWeight: 700, fontSize: "22px" }}>How will you use Wayfare?</h2>
        <p style={{ ...fx("fadeSlideDown", 0.08), color: INK, opacity: 0.55, fontSize: "13px", marginTop: "6px", lineHeight: 1.5 }}>You can switch this later in settings.</p>
      </div>

      <div className="flex-1 flex flex-col justify-center px-6 gap-4">
        {options.map((opt, i) => {
          const Icon = opt.icon;
          const isSelected = selected === opt.key;
          return (
            <button
              key={opt.key}
              onClick={() => setSelected(opt.key)}
              style={{
                ...fx(opt.anim, 0.16 + i * 0.1),
                textAlign: "left",
                border: `2px solid ${isSelected ? INK : `${INK}22`}`,
                backgroundColor: isSelected ? `${YELLOW}30` : PAPER,
                borderRadius: "18px",
                padding: "18px",
                display: "flex",
                alignItems: "flex-start",
                gap: "14px",
                transition: "background-color 0.2s, border-color 0.2s",
              }}
            >
              <div style={{ width: "44px", height: "44px", borderRadius: "12px", backgroundColor: isSelected ? INK : `${INK}0d`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon size={20} color={isSelected ? YELLOW : INK} />
              </div>
              <div>
                <p style={{ color: INK, fontWeight: 700, fontSize: "15px" }}>{opt.title}</p>
                <p style={{ color: INK, opacity: 0.6, fontSize: "12.5px", marginTop: "3px", lineHeight: 1.5 }}>{opt.desc}</p>
                {opt.note && <p style={{ color: INK, opacity: 0.45, fontSize: "11px", marginTop: "4px", fontStyle: "italic" }}>{opt.note}</p>}
              </div>
            </button>
          );
        })}
      </div>

      <div className="px-7 pb-8" style={fx("fadeSlideUp", 0.4)}>
        <button
          onClick={() => selected && onDone(selected)}
          disabled={!selected}
          className="w-full py-4 font-semibold flex items-center justify-center gap-2"
          style={{ backgroundColor: selected ? INK : `${INK}33`, color: YELLOW, borderRadius: "16px", fontSize: "15px" }}
        >
          Continue <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

// ---------- Home address (safety record, not identity verification) ----------
function AddressEntry({ onDone }) {
  const [address, setAddress] = useState("");
  const [touched, setTouched] = useState(false);
  const valid = address.trim().length > 8;
  const error = touched && !valid ? "Enter your home address" : null;

  return (
    <div className="w-full h-full flex flex-col" style={{ backgroundColor: PAPER }}>
      <div className="px-6 pt-10">
        <h2 style={{ ...fx("fadeSlideDown", 0), fontFamily: "'Space Grotesk', sans-serif", color: INK, fontWeight: 700, fontSize: "21px" }}>Where do you live?</h2>
        <p style={{ ...fx("fadeSlideDown", 0.08), color: INK, opacity: 0.55, fontSize: "13px", marginTop: "6px", lineHeight: 1.55 }}>
          This is a safety record, not identity verification. It stays private.
        </p>
      </div>

      <div className="px-6 pt-8 flex-1">
        <label style={{ ...fx("fadeIn", 0.16), color: INK, opacity: 0.6, fontSize: "12px", fontWeight: 600, letterSpacing: "0.02em" }}>HOME ADDRESS</label>
        <textarea
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="No. 12 Faulks Road, near NNPC filling station, Aba"
          rows={3}
          className="w-full outline-none bg-transparent mt-1.5 px-4 py-3.5"
          style={{ ...fx("fadeSlideUp", 0.2), border: `2px solid ${error ? RED : valid ? GREEN : `${INK}33`}`, borderRadius: "14px", fontSize: "14px", color: INK, resize: "none" }}
        />
        {error && <p style={{ color: RED, fontSize: "11.5px", fontWeight: 500, marginTop: "8px" }}>{error}</p>}

        <div className="flex items-start gap-2.5 mt-5" style={fx("fadeIn", 0.32)}>
          <ShieldCheck size={16} color={INK} style={{ opacity: 0.5, flexShrink: 0, marginTop: "1px" }} />
          <p style={{ color: INK, opacity: 0.5, fontSize: "11.5px", lineHeight: 1.6 }}>
            Visible only to you. Kept private and used only for safety purposes.
          </p>
        </div>
      </div>

      <div className="px-7 pb-8" style={fx("fadeSlideUp", 0.4)}>
        <button onClick={() => { setTouched(true); if (valid) onDone(address); }} disabled={touched && !valid} className="w-full py-4 font-semibold flex items-center justify-center gap-2" style={{ backgroundColor: touched && !valid ? `${INK}33` : INK, color: YELLOW, borderRadius: "16px", fontSize: "15px" }}>
          Continue <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

// ---------- Mock native OS permission dialog, deliberately plain and non-branded ----------
function NativePermissionDialog({ title, message, options, onSelect }) {
  const horizontal = options.length === 2;
  return (
    <div className="absolute inset-0 flex items-center justify-center px-8" style={{ backgroundColor: "rgba(0,0,0,0.4)", zIndex: 50 }}>
      <div style={{ ...fx("fadeInScale", 0, "0.22s"), width: "260px", backgroundColor: "#F2F2F2", borderRadius: "14px", overflow: "hidden", textAlign: "center", fontFamily: "-apple-system, sans-serif" }}>
        <div style={{ padding: "18px 16px 14px" }}>
          <p style={{ fontSize: "15px", fontWeight: 600, color: "#000" }}>{title}</p>
          <p style={{ fontSize: "12px", color: "#3c3c3c", marginTop: "6px", lineHeight: 1.45 }}>{message}</p>
        </div>
        <div style={{ borderTop: "0.5px solid #00000022", display: "flex", flexDirection: horizontal ? "row" : "column" }}>
          {options.map((opt, i) => (
            <button
              key={opt.value}
              onClick={() => onSelect(opt.value)}
              style={{
                flex: horizontal ? 1 : "none",
                padding: "11px 0",
                fontSize: "15px",
                color: "#007AFF",
                fontWeight: opt.primary ? 600 : 400,
                borderRight: horizontal && i === 0 ? "0.5px solid #00000022" : "none",
                borderTop: !horizontal && i > 0 ? "0.5px solid #00000022" : "none",
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------- Notification permission primer ----------
function NotificationPrimer({ onDone }) {
  const [showDialog, setShowDialog] = useState(false);
  return (
    <div className="w-full h-full flex flex-col relative" style={{ backgroundColor: PAPER }}>
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center gap-5">
        <div style={{ ...fx("popIn", 0), width: "64px", height: "64px", borderRadius: "20px", backgroundColor: `${YELLOW}30`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Bell size={28} color={INK} />
        </div>
        <div>
          <h2 style={{ ...fx("fadeSlideUp", 0.1), fontFamily: "'Space Grotesk', sans-serif", color: INK, fontWeight: 700, fontSize: "21px" }}>Stay in the loop</h2>
          <p style={{ ...fx("fadeSlideUp", 0.18), color: INK, opacity: 0.6, fontSize: "13.5px", marginTop: "10px", lineHeight: 1.55, maxWidth: "260px" }}>
            Get notified the moment your keke arrives, plus fare receipts and ride updates.
          </p>
        </div>
      </div>
      <div className="px-7 pb-8 flex flex-col gap-3" style={fx("fadeSlideUp", 0.3)}>
        <button onClick={() => setShowDialog(true)} className="w-full py-4 font-semibold flex items-center justify-center gap-2" style={{ backgroundColor: INK, color: YELLOW, borderRadius: "16px", fontSize: "15px" }}>
          Enable notifications
        </button>
        <button onClick={onDone} style={{ color: INK, opacity: 0.5, fontSize: "13px", fontWeight: 600, padding: "6px 0" }}>Not now</button>
      </div>
      {showDialog && (
        <NativePermissionDialog
          title={'"Wayfare" Would Like to Send You Notifications'}
          message="Notifications may include alerts, sounds, and icon badges. You can configure these in settings."
          options={[{ label: "Don't Allow", value: false }, { label: "Allow", value: true, primary: true }]}
          onSelect={() => { setShowDialog(false); onDone(); }}
        />
      )}
    </div>
  );
}

// ---------- Location permission primer ----------
function LocationPrimer({ onDone }) {
  const [showDialog, setShowDialog] = useState(false);
  return (
    <div className="w-full h-full flex flex-col relative" style={{ backgroundColor: PAPER }}>
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center gap-5">
        <div style={{ ...fx("popIn", 0), width: "64px", height: "64px", borderRadius: "20px", backgroundColor: `${YELLOW}30`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <MapPin size={28} color={INK} />
        </div>
        <div>
          <h2 style={{ ...fx("fadeSlideUp", 0.1), fontFamily: "'Space Grotesk', sans-serif", color: INK, fontWeight: 700, fontSize: "21px" }}>Find kekes near you</h2>
          <p style={{ ...fx("fadeSlideUp", 0.18), color: INK, opacity: 0.6, fontSize: "13.5px", marginTop: "10px", lineHeight: 1.55, maxWidth: "260px" }}>
            We use your location to match you with the closest keke and show accurate pickup times.
          </p>
        </div>
      </div>
      <div className="px-7 pb-8" style={fx("fadeSlideUp", 0.3)}>
        <button onClick={() => setShowDialog(true)} className="w-full py-4 font-semibold flex items-center justify-center gap-2" style={{ backgroundColor: INK, color: YELLOW, borderRadius: "16px", fontSize: "15px" }}>
          Enable location
        </button>
      </div>
      {showDialog && (
        <NativePermissionDialog
          title={'Allow "Wayfare" to access this device\'s location?'}
          message="Your location is used to match you with nearby kekes and track live rides."
          options={[
            { label: "While Using the App", value: "while_using", primary: true },
            { label: "Only This Time", value: "once" },
            { label: "Don't Allow", value: "never" },
          ]}
          onSelect={() => { setShowDialog(false); onDone(); }}
        />
      )}
    </div>
  );
}

// ---------- Tailor experience illustration: a small dashboard with floating category badges ----------
function TailorHero() {
  const badges = [
    { Icon: Briefcase, corner: { left: "4px", top: "6px" }, fill: INK, iconColor: YELLOW, delay: 0 },
    { Icon: ShoppingBag, corner: { right: "2px", top: "0px" }, fill: YELLOW, iconColor: INK, delay: 0.3 },
    { Icon: GraduationCap, corner: { left: "10px", bottom: "2px" }, fill: YELLOW, iconColor: INK, delay: 0.6 },
    { Icon: Package, corner: { right: "6px", bottom: "10px" }, fill: INK, iconColor: YELLOW, delay: 0.15 },
  ];
  return (
    <div style={{ position: "relative", width: "230px", height: "170px", margin: "0 auto" }}>
      <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", width: "82px", height: "142px", borderRadius: "18px", border: `2.5px solid ${YELLOW}`, backgroundColor: `${YELLOW}12` }}>
        <div style={{ position: "absolute", top: "14px", left: "50%", transform: "translateX(-50%)", width: "8px", height: "8px", borderRadius: "50%", border: `1.5px solid ${YELLOW}`, opacity: 0.6 }} />
        <div style={{ position: "absolute", top: "34px", left: "12px", right: "12px", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} style={{ width: "14px", height: "14px", borderRadius: "5px", backgroundColor: YELLOW, opacity: 0.3 }} />
          ))}
        </div>
      </div>
      {badges.map(({ Icon, corner, fill, iconColor, delay }, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            ...corner,
            width: "44px",
            height: "44px",
            borderRadius: "14px",
            backgroundColor: fill,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            animation: "floaty 3.2s ease-in-out infinite",
            animationDelay: `${delay}s`,
          }}
        >
          <Icon size={20} color={iconColor} />
        </div>
      ))}
    </div>
  );
}

// ---------- Tailor experience (optional, shapes dashboard shortcuts later) ----------
function TailorExperience({ onDone }) {
  const [selected, setSelected] = useState([]);
  const options = [
    { label: "Daily commute", Icon: Briefcase },
    { label: "Market runs", Icon: ShoppingBag },
    { label: "School runs", Icon: GraduationCap },
    { label: "Deliveries and errands", Icon: Package },
    { label: "Occasional rides", Icon: Zap },
  ];
  const toggle = (label) => setSelected((s) => (s.includes(label) ? s.filter((x) => x !== label) : [...s, label]));

  return (
    <div className="w-full h-full flex flex-col" style={{ backgroundColor: INK }}>
      <div className="flex flex-col items-center text-center px-8 pt-10 pb-6">
        <div style={fx("fadeInScale", 0)}>
          <TailorHero />
        </div>
        <h2 style={{ ...fx("fadeSlideUp", 0.15), fontFamily: "'Space Grotesk', sans-serif", color: YELLOW, fontWeight: 700, fontSize: "20px", marginTop: "8px" }}>
          Help us tailor your experience
        </h2>
        <p style={{ ...fx("fadeSlideUp", 0.22), color: YELLOW, opacity: 0.55, fontSize: "12.5px", marginTop: "6px", lineHeight: 1.5, maxWidth: "260px" }}>
          Pick what fits. This shapes the shortcuts on your dashboard.
        </p>
      </div>

      <div className="flex-1 flex flex-col px-6 pt-7" style={{ backgroundColor: PAPER, borderTopLeftRadius: "28px", borderTopRightRadius: "28px" }}>
        <div className="flex flex-wrap content-start gap-2.5">
          {options.map(({ label, Icon }, i) => {
            const isSel = selected.includes(label);
            return (
              <button
                key={label}
                onClick={() => toggle(label)}
                style={{
                  ...fx("fadeInScale", 0.3 + i * 0.06),
                  padding: "10px 16px",
                  borderRadius: "999px",
                  border: `2px solid ${isSel ? INK : `${INK}22`}`,
                  backgroundColor: isSel ? INK : "transparent",
                  color: isSel ? YELLOW : INK,
                  fontSize: "13px",
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <Icon size={14} /> {label}
              </button>
            );
          })}
        </div>

        <div className="mt-auto pb-8 pt-6 flex flex-col gap-2" style={fx("fadeSlideUp", 0.6)}>
          <button onClick={() => onDone(selected)} className="w-full py-4 font-semibold flex items-center justify-center gap-2" style={{ backgroundColor: INK, color: YELLOW, borderRadius: "16px", fontSize: "15px" }}>
            Continue <ChevronRight size={18} />
          </button>
          <button onClick={() => onDone([])} style={{ color: INK, opacity: 0.5, fontSize: "13px", fontWeight: 600, padding: "6px 0" }}>Skip for now</button>
        </div>
      </div>
    </div>
  );
}

// ---------- Weak-passcode check ----------
function isWeakPasscode(code) {
  if (/^(\d)\1{3}$/.test(code)) return true;
  const digits = code.split("").map(Number);
  let ascending = true;
  let descending = true;
  for (let i = 1; i < digits.length; i++) {
    if (digits[i] !== digits[i - 1] + 1) ascending = false;
    if (digits[i] !== digits[i - 1] - 1) descending = false;
  }
  if (ascending || descending) return true;
  return ["0000", "1234", "4321", "1212", "2580"].includes(code);
}

// ---------- Create passcode ----------
function CreatePasscode({ onDone }) {
  const [digits, setDigits] = useState(["", "", "", ""]);
  const [showWeakModal, setShowWeakModal] = useState(false);
  const refs = useRef([]);

  useEffect(() => { refs.current[0]?.focus(); }, []);

  const setDigit = (idx, val) => {
    if (!/^\d?$/.test(val) || showWeakModal) return;
    const next = [...digits];
    next[idx] = val;
    setDigits(next);
    if (val && idx < 3) refs.current[idx + 1]?.focus();
    if (next.every((d) => d !== "")) {
      const code = next.join("");
      setTimeout(() => {
        if (isWeakPasscode(code)) setShowWeakModal(true);
        else onDone(code);
      }, 150);
    }
  };
  const handleKeyDown = (idx, e) => {
    if (e.key === "Backspace" && !digits[idx] && idx > 0) refs.current[idx - 1]?.focus();
  };
  const resetForRetry = () => {
    setDigits(["", "", "", ""]);
    setShowWeakModal(false);
    setTimeout(() => refs.current[0]?.focus(), 50);
  };

  return (
    <div className="w-full h-full flex flex-col relative" style={{ backgroundColor: PAPER }}>
      <div className="px-6 pt-10 text-center">
        <h2 style={{ ...fx("fadeSlideDown", 0), fontFamily: "'Space Grotesk', sans-serif", color: INK, fontWeight: 700, fontSize: "21px" }}>Create passcode</h2>
        <p style={{ ...fx("fadeSlideDown", 0.08), color: INK, opacity: 0.55, fontSize: "13px", marginTop: "6px", lineHeight: 1.5 }}>Choose a 4-digit code to secure your account.</p>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="flex justify-center" style={{ ...fx("fadeSlideUp", 0.2), gap: "16px" }}>
          {digits.map((d, idx) => (
            <input
              key={idx}
              ref={(el) => (refs.current[idx] = el)}
              type="password"
              inputMode="numeric"
              pattern="[0-9]*"
              autoComplete="off"
              value={d}
              onChange={(e) => setDigit(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              maxLength={1}
              disabled={showWeakModal}
              className="text-center outline-none"
              style={{ width: "58px", height: "66px", border: `2px solid ${d ? INK : `${INK}33`}`, borderRadius: "16px", fontSize: "24px", fontWeight: 600, color: INK, backgroundColor: d ? `${YELLOW}25` : "transparent" }}
            />
          ))}
        </div>
      </div>

      {showWeakModal && (
        <div className="absolute inset-0 flex items-center justify-center px-8" style={{ backgroundColor: "rgba(0,0,0,0.4)", zIndex: 50 }}>
          <div style={{ ...fx("fadeInScale", 0, "0.22s"), width: "270px", backgroundColor: "#F2F2F2", borderRadius: "14px", overflow: "hidden", textAlign: "center", fontFamily: "-apple-system, sans-serif" }}>
            <div style={{ padding: "18px 16px 14px" }}>
              <p style={{ fontSize: "15px", fontWeight: 600, color: "#000" }}>Weak passcode</p>
              <p style={{ fontSize: "12px", color: "#3c3c3c", marginTop: "6px", lineHeight: 1.45 }}>Are you sure you want to use a passcode that's easy to guess?</p>
            </div>
            <div style={{ borderTop: "0.5px solid #00000022", display: "flex" }}>
              <button onClick={resetForRetry} style={{ flex: 1, padding: "11px 0", fontSize: "15px", color: "#007AFF", borderRight: "0.5px solid #00000022" }}>Change it</button>
              <button onClick={() => { setShowWeakModal(false); onDone(digits.join("")); }} style={{ flex: 1, padding: "11px 0", fontSize: "15px", color: "#007AFF", fontWeight: 600 }}>Continue</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------- Confirm passcode ----------
function ConfirmPasscode({ passcode, onDone }) {
  const [digits, setDigits] = useState(["", "", "", ""]);
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);
  const refs = useRef([]);

  useEffect(() => { refs.current[0]?.focus(); }, []);

  const setDigit = (idx, val) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...digits];
    next[idx] = val;
    setDigits(next);
    setError(false);
    if (val && idx < 3) refs.current[idx + 1]?.focus();
    if (next.every((d) => d !== "")) {
      const code = next.join("");
      setTimeout(() => {
        if (code === passcode) {
          onDone();
        } else {
          setError(true);
          setShake(true);
          setTimeout(() => {
            setDigits(["", "", "", ""]);
            setShake(false);
            refs.current[0]?.focus();
          }, 400);
        }
      }, 150);
    }
  };
  const handleKeyDown = (idx, e) => {
    if (e.key === "Backspace" && !digits[idx] && idx > 0) refs.current[idx - 1]?.focus();
  };

  return (
    <div className="w-full h-full flex flex-col" style={{ backgroundColor: PAPER }}>
      <div className="px-6 pt-10 text-center">
        <h2 style={{ ...fx("fadeSlideDown", 0), fontFamily: "'Space Grotesk', sans-serif", color: INK, fontWeight: 700, fontSize: "21px" }}>Confirm passcode</h2>
        <p style={{ ...fx("fadeSlideDown", 0.08), color: INK, opacity: 0.55, fontSize: "13px", marginTop: "6px", lineHeight: 1.5 }}>Enter it again to make sure it's right.</p>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center gap-4">
        <div className="flex justify-center" style={{ gap: "16px", animation: shake ? "shake 0.4s" : "fadeSlideUp 0.55s cubic-bezier(0.22,1,0.36,1) both", animationDelay: shake ? "0s" : "0.2s" }}>
          {digits.map((d, idx) => (
            <input
              key={idx}
              ref={(el) => (refs.current[idx] = el)}
              type="password"
              inputMode="numeric"
              pattern="[0-9]*"
              autoComplete="off"
              value={d}
              onChange={(e) => setDigit(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              maxLength={1}
              className="text-center outline-none"
              style={{ width: "58px", height: "66px", border: `2px solid ${error ? RED : d ? INK : `${INK}33`}`, borderRadius: "16px", fontSize: "24px", fontWeight: 600, color: INK, backgroundColor: d ? `${YELLOW}25` : "transparent" }}
            />
          ))}
        </div>
        {error && <p style={{ color: RED, fontSize: "12px", fontWeight: 600, textAlign: "center" }}>Passcodes didn't match. Try again.</p>}
      </div>
    </div>
  );
}

// ---------- Biometric setup ----------
function BiometricSetup({ onDone }) {
  const [mode, setMode] = useState("fingerprint");
  const [stage, setStage] = useState("idle");
  const Icon = mode === "fingerprint" ? Fingerprint : ScanFace;

  const startScan = () => {
    setStage("scanning");
    setTimeout(() => {
      setStage("success");
      setTimeout(onDone, 700);
    }, 1300);
  };

  return (
    <div className="w-full h-full flex flex-col" style={{ backgroundColor: PAPER }}>
      <div className="px-6 pt-10 text-center">
        <h2 style={{ ...fx("fadeSlideDown", 0), fontFamily: "'Space Grotesk', sans-serif", color: INK, fontWeight: 700, fontSize: "21px" }}>Set up biometric login</h2>
        <p style={{ ...fx("fadeSlideDown", 0.08), color: INK, opacity: 0.55, fontSize: "13px", marginTop: "6px", lineHeight: 1.5, maxWidth: "260px", marginLeft: "auto", marginRight: "auto" }}>
          Sign in faster next time using your fingerprint or face.
        </p>
      </div>

      <div className="flex justify-center gap-2 px-6 pt-6" style={fx("fadeIn", 0.16)}>
        {[{ key: "fingerprint", label: "Fingerprint" }, { key: "face", label: "Face ID" }].map((m) => (
          <button
            key={m.key}
            onClick={() => setMode(m.key)}
            disabled={stage !== "idle"}
            style={{ padding: "8px 16px", borderRadius: "999px", border: `2px solid ${mode === m.key ? INK : `${INK}22`}`, backgroundColor: mode === m.key ? INK : "transparent", color: mode === m.key ? YELLOW : INK, fontSize: "12.5px", fontWeight: 600 }}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="flex-1 flex flex-col items-center justify-center gap-6">
        <div style={{ position: "relative", width: "140px", height: "140px", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {stage === "idle" && (
            <>
              <div style={{ position: "absolute", width: "100%", height: "100%", borderRadius: "50%", border: `2px solid ${YELLOW}`, animation: "pulseRing 2.4s ease-out infinite" }} />
              <div style={{ position: "absolute", width: "100%", height: "100%", borderRadius: "50%", border: `2px solid ${YELLOW}`, animation: "pulseRing 2.4s ease-out infinite", animationDelay: "1.2s" }} />
            </>
          )}
          <div style={{ width: "92px", height: "92px", borderRadius: "50%", backgroundColor: `${YELLOW}25`, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1 }}>
            {stage === "scanning" ? <Loader2 size={34} className="animate-spin" color={INK} /> : stage === "success" ? <Check size={34} color={GREEN} /> : <Icon size={34} color={INK} />}
          </div>
        </div>

        <button onClick={startScan} disabled={stage !== "idle"} className="py-3.5 px-8 font-semibold flex items-center justify-center gap-2" style={{ backgroundColor: INK, color: YELLOW, borderRadius: "16px", fontSize: "14.5px" }}>
          {stage === "idle" && (mode === "fingerprint" ? "Use fingerprint" : "Use Face ID")}
          {stage === "scanning" && "Scanning"}
          {stage === "success" && "Verified"}
        </button>
      </div>

      <div className="px-7 pb-8 text-center" style={fx("fadeIn", 0.3)}>
        <button onClick={onDone} style={{ color: INK, opacity: 0.5, fontSize: "13px", fontWeight: 600 }}>Set up later</button>
      </div>
    </div>
  );
}

// ---------- Setup complete modal ----------
function SetupComplete({ onDone }) {
  return (
    <div className="w-full h-full flex items-center justify-center px-6" style={{ backgroundColor: INK }}>
      <div style={{ ...fx("fadeInScale", 0.05, "0.4s"), width: "100%", maxWidth: "280px", backgroundColor: PAPER, borderRadius: "24px", padding: "30px 24px", textAlign: "center" }}>
        <div style={{ ...fx("popIn", 0.15), width: "64px", height: "64px", borderRadius: "50%", backgroundColor: `${GREEN}18`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
          <Check size={30} color={GREEN} />
        </div>
        <h2 style={{ ...fx("fadeSlideUp", 0.24), fontFamily: "'Space Grotesk', sans-serif", color: INK, fontWeight: 700, fontSize: "19px" }}>You're all set</h2>
        <p style={{ ...fx("fadeSlideUp", 0.3), color: INK, opacity: 0.6, fontSize: "13px", marginTop: "8px", lineHeight: 1.5 }}>Your account is ready. Let's find you a ride.</p>
        <button onClick={onDone} style={{ ...fx("fadeSlideUp", 0.38), width: "100%", padding: "13px 0", fontWeight: 600, marginTop: "20px", backgroundColor: INK, color: YELLOW, borderRadius: "14px", fontSize: "14.5px" }}>
          Start riding
        </button>
      </div>
    </div>
  );
}

// ---------- Splash ----------
function Splash() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden" style={{ backgroundColor: INK }}>
      <svg width="100%" height="220" viewBox="0 0 375 220" style={{ position: "absolute", bottom: 0, left: 0, opacity: 0.9 }} preserveAspectRatio="none">
        <rect x="0" y="120" width="40" height="100" fill={YELLOW} opacity="0.06" />
        <rect x="46" y="90" width="34" height="130" fill={YELLOW} opacity="0.08" />
        <rect x="86" y="140" width="50" height="80" fill={YELLOW} opacity="0.05" />
        <rect x="150" y="70" width="30" height="150" fill={YELLOW} opacity="0.07" />
        <rect x="188" y="110" width="46" height="110" fill={YELLOW} opacity="0.06" />
        <rect x="242" y="85" width="34" height="135" fill={YELLOW} opacity="0.08" />
        <rect x="284" y="130" width="48" height="90" fill={YELLOW} opacity="0.05" />
        <rect x="340" y="100" width="30" height="120" fill={YELLOW} opacity="0.07" />
        <line x1="0" y1="200" x2="375" y2="200" stroke={YELLOW} strokeWidth="1" opacity="0.15" />
        <g transform="translate(0,177)">
          <g style={{ animation: "roll 7s linear infinite", transformOrigin: "12px 12px" }}>
            <circle cx="12" cy="12" r="11" fill="none" stroke={YELLOW} strokeWidth="3.4" opacity="0.6" />
            <line x1="12" y1="5" x2="12" y2="19" stroke={YELLOW} strokeWidth="1.4" opacity="0.5" />
            <line x1="5" y1="12" x2="19" y2="12" stroke={YELLOW} strokeWidth="1.4" opacity="0.5" />
            <line x1="7.2" y1="7.2" x2="16.8" y2="16.8" stroke={YELLOW} strokeWidth="1.4" opacity="0.5" />
            <line x1="16.8" y1="7.2" x2="7.2" y2="16.8" stroke={YELLOW} strokeWidth="1.4" opacity="0.5" />
            <circle cx="12" cy="12" r="2.6" fill={YELLOW} opacity="0.6" />
          </g>
        </g>
      </svg>
      <span style={{ ...fx("fadeInScale", 0.1), fontFamily: "'Space Grotesk', sans-serif", color: YELLOW, fontWeight: 700, fontSize: "22px", letterSpacing: "0.08em", zIndex: 1 }}>WAYFARE</span>
      <span style={{ ...fx("fadeIn", 0.4), color: YELLOW, opacity: 0.4, fontSize: "11px", marginTop: "6px", zIndex: 1 }}>logo mark pending</span>
    </div>
  );
}

function PhoneChrome({ children }) {
  return (
    <div className="relative mx-auto overflow-hidden shadow-2xl" style={{ width: "375px", height: "740px", borderRadius: "42px", border: `10px solid ${INK}`, backgroundColor: PAPER }}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20" style={{ width: "120px", height: "22px", backgroundColor: INK, borderBottomLeftRadius: "14px", borderBottomRightRadius: "14px" }} />
      <div className="w-full h-full overflow-y-auto" style={{ fontFamily: "Inter, sans-serif" }}>{children}</div>
    </div>
  );
}

export default function RoyalRideOnboarding() {
  const [screen, setScreen] = useState("splash");
  const [authMethod, setAuthMethod] = useState("phone");
  const [otpChannel, setOtpChannel] = useState("phone");
  const [phoneVal, setPhoneVal] = useState("");
  const [emailVal, setEmailVal] = useState("");
  const [phoneMandatory, setPhoneMandatory] = useState(false);
  const [pwVal, setPwVal] = useState("");

  const tabs = [
    ["splash", "Splash"],
    ["carousel", "Value prop"],
    ["auth", "Auth choice"],
    ["social", "Google / Apple"],
    ["phone", "Phone number"],
    ["email", "Email"],
    ["otp", "OTP verify"],
    ["role", "Choose role"],
    ["address", "Address"],
    ["notif", "Notifications"],
    ["location", "Location"],
    ["tailor", "Tailor experience"],
    ["password", "Create passcode"],
    ["confirm", "Confirm passcode"],
    ["biometric", "Biometric setup"],
    ["complete", "Setup complete"],
  ];

  const renderScreen = () => {
    switch (screen) {
      case "splash": return <Splash key="splash" />;
      case "carousel": return <ValuePropCarousel key="carousel" onDone={() => setScreen("auth")} />;
      case "auth":
        return (
          <AuthChoice
            key="auth"
            onChoose={(method) => {
              setAuthMethod(method);
              if (method === "google" || method === "apple") setScreen("social");
              else setScreen(method);
            }}
          />
        );
      case "social":
        return (
          <SocialAuth
            key="social"
            provider={authMethod}
            onDone={() => { setPhoneMandatory(true); setScreen("phone"); }}
          />
        );
      case "phone": return <PhoneEntry key="phone" mandatory={phoneMandatory} onDone={(p) => { setPhoneVal(p); setOtpChannel("phone"); setScreen("otp"); }} />;
      case "email": return <EmailEntry key="email" onDone={(e) => { setEmailVal(e); setOtpChannel("email"); setScreen("otp"); }} />;
      case "otp":
        return (
          <OTPEntry
            key="otp"
            channel={otpChannel}
            contact={otpChannel === "phone" ? phoneVal : emailVal}
            onDone={() => {
              if (otpChannel === "email") { setPhoneMandatory(true); setScreen("phone"); }
              else { setScreen("role"); }
            }}
          />
        );
      case "role": return <ChooseRole key="role" onDone={() => setScreen("address")} />;
      case "address": return <AddressEntry key="address" onDone={() => setScreen("notif")} />;
      case "notif": return <NotificationPrimer key="notif" onDone={() => setScreen("location")} />;
      case "location": return <LocationPrimer key="location" onDone={() => setScreen("tailor")} />;
      case "tailor": return <TailorExperience key="tailor" onDone={() => setScreen("password")} />;
      case "password": return <CreatePasscode key="password" onDone={(pw) => { setPwVal(pw); setScreen("confirm"); }} />;
      case "confirm": return <ConfirmPasscode key="confirm" passcode={pwVal} onDone={() => setScreen("biometric")} />;
      case "biometric": return <BiometricSetup key="biometric" onDone={() => setScreen("complete")} />;
      case "complete": return <SetupComplete key="complete" onDone={() => setScreen("splash")} />;
      default: return null;
    }
  };

  return (
    <div className="w-full min-h-screen flex flex-col items-center py-10 gap-8" style={{ backgroundColor: "#EDEAE0", fontFamily: "Inter, sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&display=swap" rel="stylesheet" />
      <AnimationStyles />
      <div className="text-center">
        <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "20px", color: INK }}>Wayfare, onboarding: full shared spine</h1>
        <p style={{ color: INK, opacity: 0.55, fontSize: "12.5px", marginTop: "4px" }}>Phone or email signup, mandatory phone activation, choose role</p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 max-w-md px-4">
        {tabs.map(([key, label]) => (
          <button key={key} onClick={() => setScreen(key)} className="px-3.5 py-1.5 text-xs font-semibold rounded-full" style={{ backgroundColor: screen === key ? INK : "transparent", color: screen === key ? YELLOW : INK, border: `1.5px solid ${INK}` }}>
            {label}
          </button>
        ))}
      </div>

      <PhoneChrome>{renderScreen()}</PhoneChrome>

      <p style={{ color: INK, opacity: 0.45, fontSize: "11.5px", textAlign: "center", maxWidth: "340px" }}>
        Tip: OTP demo code is <b>4210</b>. Try the email path end to end, it routes back through phone verification before reaching Choose role.
      </p>
    </div>
  );
}
