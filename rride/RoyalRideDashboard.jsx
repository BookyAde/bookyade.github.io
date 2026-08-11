import React, { useState } from "react";
import {
  Home as HomeIcon, Activity as ActivityIcon, Wallet as WalletIcon, User, Search, ShieldCheck, X,
  Briefcase, ShoppingBag, GraduationCap, Package, Loader2, ChevronLeft, ChevronRight, Star, Car,
  Bell, Lock, HelpCircle, FileText, LogOut, Fingerprint, Tag, ArrowUpRight, ArrowDownLeft,
  CreditCard, Landmark, Smartphone, Clock, Check, XCircle, MessageSquare, AlertTriangle, Share2, Phone,
} from "lucide-react";

const YELLOW = "#FFC72C";
const INK = "#0B0A08";
const PAPER = "#FFFDF7";
const GREEN = "#1F7A4D";
const RED = "#C63D2F";

function AnimationStyles() {
  return (
    <style>{`
      @keyframes fadeSlideUp { from { opacity:0; transform: translateY(16px);} to { opacity:1; transform: translateY(0);} }
      @keyframes fadeSlideDown { from { opacity:0; transform: translateY(-12px);} to { opacity:1; transform: translateY(0);} }
      @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
      @keyframes pulseRing { 0% { transform: scale(1); opacity: 0.5; } 100% { transform: scale(1.8); opacity: 0; } }
      @keyframes floaty { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
      @keyframes fadeInScale { from { opacity:0; transform: scale(0.94);} to { opacity:1; transform: scale(1);} }
    `}</style>
  );
}

const fx = (name, delay = 0, dur = "0.5s") => ({
  animation: `${name} ${dur} cubic-bezier(0.22,1,0.36,1) both`,
  animationDelay: `${delay}s`,
});

// ---------- Shared back button and headers, used everywhere so position and style never drift ----------
function BackButton({ onClick }) {
  return (
    <button onClick={onClick} style={{ width: "32px", height: "32px", borderRadius: "10px", border: `1.5px solid ${INK}22`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <ChevronLeft size={17} color={INK} style={{ opacity: 0.7 }} />
    </button>
  );
}

// For compact bottom-sheet steps: back button fixed left, title always centered, a spacer of
// identical width to the back button keeps the title from drifting regardless of screen content.
function SheetHeader({ title, onBack }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <BackButton onClick={onBack} />
      <p style={{ color: INK, fontWeight: 700, fontSize: "15px", fontFamily: "'Space Grotesk', sans-serif" }}>{title}</p>
      <div style={{ width: "32px", flexShrink: 0 }} />
    </div>
  );
}

// For full sub-screens pushed from Account: back button and title share one fixed-height row.
function ScreenHeader({ title, onBack }) {
  return (
    <div className="flex items-center gap-3 px-6 pt-8 pb-5" style={fx("fadeSlideDown", 0)}>
      <BackButton onClick={onBack} />
      <p style={{ color: INK, fontWeight: 700, fontSize: "19px", fontFamily: "'Space Grotesk', sans-serif", letterSpacing: "-0.01em" }}>{title}</p>
    </div>
  );
}

// ---------- Top bar ----------
function TopBar({ balance, onSafetyClick }) {
  return (
    <div className="flex items-center justify-between px-5 pt-5 pb-3" style={fx("fadeSlideDown", 0)}>
      <div style={{ width: "40px", height: "40px", borderRadius: "12px", backgroundColor: INK, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ color: YELLOW, fontWeight: 700, fontSize: "15px", fontFamily: "'Space Grotesk', sans-serif" }}>B</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1.5 px-3 py-2" style={{ backgroundColor: PAPER, border: `1.5px solid ${INK}22`, borderRadius: "999px" }}>
          <WalletIcon size={14} color={INK} style={{ opacity: 0.6 }} />
          <span style={{ fontSize: "12.5px", fontWeight: 700, color: INK, fontFamily: "'IBM Plex Mono', monospace" }}>
            {"\u20a6"}{balance.toLocaleString()}
          </span>
        </div>
        <button onClick={onSafetyClick} style={{ width: "36px", height: "36px", borderRadius: "50%", backgroundColor: PAPER, border: `1.5px solid ${INK}22`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <ShieldCheck size={16} color={INK} style={{ opacity: 0.7 }} />
        </button>
      </div>
    </div>
  );
}

// ---------- Illustrated map mockup ----------
function MapMockup() {
  const pins = [
    { x: 90, y: 130, delay: 0 },
    { x: 240, y: 90, delay: 0.4 },
    { x: 180, y: 220, delay: 0.8 },
  ];
  return (
    <div className="absolute inset-0" style={{ backgroundColor: "#EFE9D8" }}>
      <svg width="100%" height="100%" viewBox="0 0 320 340" preserveAspectRatio="xMidYMid slice">
        <path d="M0 60 H320" stroke={INK} strokeWidth="6" opacity="0.08" />
        <path d="M0 180 H320" stroke={INK} strokeWidth="8" opacity="0.1" />
        <path d="M70 0 V340" stroke={INK} strokeWidth="6" opacity="0.08" />
        <path d="M230 0 V340" stroke={INK} strokeWidth="5" opacity="0.07" />
        <path d="M0 260 H320" stroke={INK} strokeWidth="5" opacity="0.07" />
        {pins.map((p, i) => (
          <g key={i} style={{ animation: "floaty 2.6s ease-in-out infinite", animationDelay: `${p.delay}s` }}>
            <circle cx={p.x} cy={p.y} r="9" fill={INK} />
            <circle cx={p.x} cy={p.y} r="9" fill="none" stroke={YELLOW} strokeWidth="2.5" />
          </g>
        ))}
        <g transform="translate(160,170)">
          <circle r="10" fill="none" stroke={YELLOW} strokeWidth="2" style={{ animation: "pulseRing 2.2s ease-out infinite" }} />
          <circle r="10" fill="none" stroke={YELLOW} strokeWidth="2" style={{ animation: "pulseRing 2.2s ease-out infinite", animationDelay: "1.1s" }} />
          <circle r="7" fill={YELLOW} stroke={INK} strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function ShortcutsRow() {
  const shortcuts = [
    { label: "Market", Icon: ShoppingBag },
    { label: "School", Icon: GraduationCap },
    { label: "Work", Icon: Briefcase },
    { label: "Errand", Icon: Package },
  ];
  return (
    <div className="flex gap-2 px-5 overflow-x-auto" style={{ ...fx("fadeSlideUp", 0.15), scrollbarWidth: "none" }}>
      {shortcuts.map(({ label, Icon }) => (
        <button key={label} className="flex items-center gap-1.5 px-3.5 py-2 flex-shrink-0" style={{ backgroundColor: PAPER, border: `1.5px solid ${INK}22`, borderRadius: "999px" }}>
          <Icon size={13} color={INK} style={{ opacity: 0.65 }} />
          <span style={{ fontSize: "12.5px", fontWeight: 600, color: INK }}>{label}</span>
        </button>
      ))}
    </div>
  );
}

function NudgeCard({ balance, onFund, onDismiss }) {
  if (balance > 0) return null;
  return (
    <div className="mx-5 px-4 py-3.5 flex items-center gap-3" style={{ ...fx("fadeSlideUp", 0.25), backgroundColor: INK, borderRadius: "16px" }}>
      <div style={{ width: "36px", height: "36px", borderRadius: "10px", backgroundColor: `${YELLOW}25`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <WalletIcon size={16} color={YELLOW} />
      </div>
      <div className="flex-1">
        <p style={{ color: YELLOW, fontSize: "13px", fontWeight: 700 }}>Fund your wallet</p>
        <p style={{ color: YELLOW, opacity: 0.6, fontSize: "11.5px", marginTop: "1px" }}>Rides are paid from your balance</p>
      </div>
      <button onClick={onFund} style={{ backgroundColor: YELLOW, color: INK, fontSize: "12px", fontWeight: 700, padding: "8px 14px", borderRadius: "999px", flexShrink: 0 }}>Fund</button>
      <button onClick={onDismiss} style={{ color: YELLOW, opacity: 0.5, flexShrink: 0 }}><X size={15} /></button>
    </div>
  );
}

// ---------- Booking sheet ----------
const SHEET_HEIGHTS = { idle: 76, destination: 360, confirm: 250, searching: 210, tracking: 270 };

function BookingSheet({ balance, onFundWallet, onRideComplete }) {
  const [state, setState] = useState("idle");
  const [destination, setDestination] = useState("");
  const fare = 500;
  const canAfford = balance >= fare;

  React.useEffect(() => {
    if (state === "searching") {
      const t = setTimeout(() => setState("tracking"), 1600);
      return () => clearTimeout(t);
    }
  }, [state]);

  const selectDestination = (label) => {
    setDestination(label);
    setState("confirm");
  };

  const endRide = () => {
    onRideComplete(fare, destination || "your destination");
    setDestination("");
    setState("idle");
  };

  return (
    <div className="absolute bottom-0 left-0 right-0 flex flex-col" style={{ height: `${SHEET_HEIGHTS[state]}px`, backgroundColor: PAPER, borderTopLeftRadius: "24px", borderTopRightRadius: "24px", boxShadow: `0 -6px 20px ${INK}12`, transition: "height 0.35s cubic-bezier(0.22,1,0.36,1)", overflow: "hidden" }}>
      <div style={{ width: "36px", height: "4px", borderRadius: "2px", backgroundColor: `${INK}22`, margin: "10px auto 0", flexShrink: 0 }} />
      <div key={state} className="flex-1 flex flex-col" style={fx("fadeIn", 0.05, "0.3s")}>
        {state === "idle" && (
          <button onClick={() => setState("destination")} className="flex-1 flex items-center gap-3 px-6">
            <Search size={17} color={INK} style={{ opacity: 0.5 }} />
            <span style={{ color: INK, opacity: 0.5, fontSize: "14px" }}>Where to?</span>
          </button>
        )}
        {state === "destination" && (
          <div className="flex-1 flex flex-col px-5 pt-2">
            <div className="flex items-center justify-between mb-3">
              <p style={{ color: INK, fontWeight: 700, fontSize: "15px", fontFamily: "'Space Grotesk', sans-serif" }}>Where to?</p>
              <button onClick={() => setState("idle")}><X size={18} color={INK} style={{ opacity: 0.5 }} /></button>
            </div>
            <div className="flex items-center gap-2.5 px-3.5 py-3 mb-4" style={{ border: `2px solid ${INK}22`, borderRadius: "14px" }}>
              <Search size={15} color={INK} style={{ opacity: 0.5 }} />
              <input value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="Search destination" className="flex-1 outline-none bg-transparent" style={{ fontSize: "13.5px", color: INK }} />
            </div>
            <p style={{ color: INK, opacity: 0.45, fontSize: "11px", fontWeight: 600, marginBottom: "8px" }}>SUGGESTED</p>
            <div className="flex flex-col gap-1">
              {[{ label: "Market", Icon: ShoppingBag }, { label: "School", Icon: GraduationCap }, { label: "Work", Icon: Briefcase }].map(({ label, Icon }) => (
                <button key={label} onClick={() => selectDestination(label)} className="flex items-center gap-3 py-2.5">
                  <div style={{ width: "32px", height: "32px", borderRadius: "9px", backgroundColor: `${INK}0d`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon size={14} color={INK} style={{ opacity: 0.6 }} />
                  </div>
                  <span style={{ fontSize: "13.5px", color: INK, fontWeight: 600 }}>{label}</span>
                </button>
              ))}
            </div>
          </div>
        )}
        {state === "confirm" && (
          <div className="flex-1 flex flex-col px-5 pt-1">
            <SheetHeader title={`To ${destination}`} onBack={() => setState("destination")} />
            <div className="flex items-center justify-between px-4 py-3 mb-2.5" style={{ backgroundColor: `${INK}08`, borderRadius: "14px" }}>
              <span style={{ color: INK, opacity: 0.6, fontSize: "12.5px" }}>Fare</span>
              <span style={{ color: INK, fontWeight: 700, fontSize: "16px", fontFamily: "'IBM Plex Mono', monospace" }}>{"\u20a6"}{fare}</span>
            </div>
            <div className="flex items-center justify-between px-4 py-3 mb-4" style={{ backgroundColor: `${INK}08`, borderRadius: "14px" }}>
              <span style={{ color: INK, opacity: 0.6, fontSize: "12.5px" }}>Wallet balance</span>
              <span style={{ color: canAfford ? GREEN : RED, fontWeight: 700, fontSize: "14px", fontFamily: "'IBM Plex Mono', monospace" }}>{"\u20a6"}{balance.toLocaleString()}</span>
            </div>
            <button onClick={() => (canAfford ? setState("searching") : onFundWallet())} className="w-full py-3.5 font-semibold" style={{ backgroundColor: INK, color: YELLOW, borderRadius: "14px", fontSize: "14.5px" }}>
              {canAfford ? "Request keke" : "Fund wallet"}
            </button>
          </div>
        )}
        {state === "searching" && (
          <div className="flex-1 flex flex-col items-center justify-center gap-3">
            <Loader2 size={26} className="animate-spin" color={INK} />
            <p style={{ color: INK, fontWeight: 600, fontSize: "13.5px" }}>Searching for a keke near you</p>
            <button onClick={() => setState("idle")} style={{ color: INK, opacity: 0.4, fontSize: "12px", fontWeight: 600 }}>Cancel</button>
          </div>
        )}
        {state === "tracking" && (
          <div className="flex-1 flex flex-col px-5 pt-2">
            <p style={{ color: INK, fontWeight: 700, fontSize: "14px", fontFamily: "'Space Grotesk', sans-serif" }}>Your keke is on the way</p>
            <div className="flex items-baseline gap-1.5 mt-1 mb-4">
              <span style={{ fontSize: "34px", fontWeight: 700, color: INK, fontFamily: "'Space Grotesk', sans-serif" }}>4</span>
              <span style={{ fontSize: "13px", color: INK, opacity: 0.55 }}>min away</span>
            </div>
            <div className="flex items-center gap-3 px-4 py-3" style={{ backgroundColor: `${INK}08`, borderRadius: "14px" }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "50%", backgroundColor: INK, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ color: YELLOW, fontWeight: 700, fontSize: "14px" }}>E</span>
              </div>
              <div className="flex-1">
                <p style={{ color: INK, fontWeight: 700, fontSize: "13px" }}>Emeka O.</p>
                <p style={{ color: INK, opacity: 0.55, fontSize: "11.5px" }}>Yellow keke, ABA-234-XY</p>
              </div>
            </div>
            <button onClick={endRide} className="mt-3" style={{ color: INK, opacity: 0.4, fontSize: "12px", fontWeight: 600, textAlign: "center" }}>End ride (demo)</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------- Home tab ----------
function HomeTab({ balance, onFundWallet, onRideComplete, contacts }) {
  const [nudgeDismissed, setNudgeDismissed] = useState(false);
  const [safetyOpen, setSafetyOpen] = useState(false);
  return (
    <div className="w-full h-full flex flex-col relative overflow-hidden">
      <div className="relative z-10" style={{ backgroundColor: PAPER }}>
        <TopBar balance={balance} onSafetyClick={() => setSafetyOpen(true)} />
      </div>
      <div className="flex-1 relative">
        <MapMockup />
        <div className="absolute top-4 left-0 right-0 flex flex-col gap-3">
          <ShortcutsRow />
          {!nudgeDismissed && <NudgeCard balance={balance} onFund={onFundWallet} onDismiss={() => setNudgeDismissed(true)} />}
        </div>
        <BookingSheet balance={balance} onFundWallet={onFundWallet} onRideComplete={onRideComplete} />
      </div>
      {safetyOpen && <SafetyCentre onClose={() => setSafetyOpen(false)} contacts={contacts} />}
    </div>
  );
}

// ---------- Activity tab ----------
function RideCard({ ride, index, onRate }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3.5" style={{ ...fx("fadeSlideUp", 0.06 * index), backgroundColor: PAPER, border: `1.5px solid ${INK}14`, borderRadius: "16px" }}>
      <div style={{ width: "40px", height: "40px", borderRadius: "12px", backgroundColor: `${INK}08`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <Car size={17} color={INK} style={{ opacity: 0.6 }} />
      </div>
      <div className="flex-1 min-w-0">
        <p style={{ color: INK, fontWeight: 700, fontSize: "13.5px" }}>To {ride.destination}</p>
        <p style={{ color: INK, opacity: 0.5, fontSize: "11.5px", marginTop: "1px" }}>{ride.date} &middot; {ride.driver}</p>
      </div>
      <div className="text-right flex-shrink-0">
        <p style={{ color: INK, fontWeight: 700, fontSize: "13px", fontFamily: "'IBM Plex Mono', monospace" }}>{"\u20a6"}{ride.fare.toLocaleString()}</p>
        {ride.rating > 0 ? (
          <div className="flex items-center gap-0.5 justify-end mt-1">
            <Star size={11} color={YELLOW} fill={YELLOW} />
            <span style={{ fontSize: "11px", color: INK, opacity: 0.6, fontWeight: 600 }}>{ride.rating}</span>
          </div>
        ) : (
          <button onClick={() => onRate(ride)} style={{ fontSize: "10.5px", color: YELLOW, fontWeight: 700, marginTop: "2px" }}>Rate ride</button>
        )}
      </div>
    </div>
  );
}

function ActivityTab({ rides, onRateRide }) {
  return (
    <div className="w-full h-full flex flex-col" style={{ backgroundColor: PAPER }}>
      <div className="px-6 pt-8 pb-4" style={fx("fadeSlideDown", 0)}>
        <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", color: INK, fontWeight: 700, fontSize: "21px" }}>Activity</h2>
      </div>
      <div className="flex-1 overflow-y-auto px-5 flex flex-col gap-2.5 pb-6">
        {rides.length === 0 ? (
          <p style={{ color: INK, opacity: 0.4, fontSize: "13px", textAlign: "center", marginTop: "40px" }}>No rides yet</p>
        ) : (
          rides.map((ride, i) => <RideCard key={ride.id} ride={ride} index={i} onRate={onRateRide} />)
        )}
      </div>
    </div>
  );
}

// ---------- Wallet tab ----------
function TransactionRow({ tx, index }) {
  const isCredit = tx.amount > 0;
  return (
    <div className="flex items-center gap-3 py-3" style={fx("fadeSlideUp", 0.05 * index)}>
      <div style={{ width: "36px", height: "36px", borderRadius: "10px", backgroundColor: isCredit ? `${GREEN}18` : `${INK}08`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        {isCredit ? <ArrowDownLeft size={15} color={GREEN} /> : <ArrowUpRight size={15} color={INK} style={{ opacity: 0.6 }} />}
      </div>
      <div className="flex-1 min-w-0">
        <p style={{ color: INK, fontWeight: 600, fontSize: "13px" }}>{tx.label}</p>
        <p style={{ color: INK, opacity: 0.45, fontSize: "11px", marginTop: "1px" }}>{tx.date}</p>
      </div>
      <span style={{ color: isCredit ? GREEN : INK, fontWeight: 700, fontSize: "13px", fontFamily: "'IBM Plex Mono', monospace", flexShrink: 0 }}>
        {isCredit ? "+" : "-"}{"\u20a6"}{Math.abs(tx.amount).toLocaleString()}
      </span>
    </div>
  );
}

function WalletTab({ balance, transactions, onFundWallet }) {
  return (
    <div className="w-full h-full flex flex-col" style={{ backgroundColor: PAPER }}>
      <div className="px-6 pt-8" style={fx("fadeSlideDown", 0)}>
        <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", color: INK, fontWeight: 700, fontSize: "21px" }}>Wallet</h2>
      </div>

      <div className="mx-5 mt-4 px-5 py-6 flex flex-col items-center" style={{ ...fx("fadeInScale", 0.08), backgroundColor: INK, borderRadius: "20px" }}>
        <p style={{ color: YELLOW, opacity: 0.6, fontSize: "12px", fontWeight: 600 }}>Balance</p>
        <p style={{ color: YELLOW, fontWeight: 700, fontSize: "30px", fontFamily: "'Space Grotesk', sans-serif", marginTop: "4px" }}>
          {"\u20a6"}{balance.toLocaleString()}
        </p>
        <button onClick={onFundWallet} className="mt-4 px-6 py-2.5 font-semibold" style={{ backgroundColor: YELLOW, color: INK, borderRadius: "999px", fontSize: "13px" }}>
          Fund wallet
        </button>
      </div>

      <button className="flex items-center gap-3 mx-5 mt-4 px-4 py-3" style={{ ...fx("fadeSlideUp", 0.16), border: `1.5px solid ${INK}18`, borderRadius: "14px" }}>
        <Tag size={15} color={INK} style={{ opacity: 0.5 }} />
        <span style={{ color: INK, fontSize: "13px", fontWeight: 600, flex: 1, textAlign: "left" }}>Add a promo code</span>
        <ChevronRight size={16} color={INK} style={{ opacity: 0.4 }} />
      </button>

      <div className="px-5 mt-5">
        <p style={{ color: INK, opacity: 0.45, fontSize: "11px", fontWeight: 600, marginBottom: "4px" }}>TRANSACTIONS</p>
      </div>
      <div className="flex-1 overflow-y-auto px-5 pb-6" style={{ borderTop: `1px solid ${INK}0d` }}>
        {transactions.length === 0 ? (
          <p style={{ color: INK, opacity: 0.4, fontSize: "13px", textAlign: "center", marginTop: "24px" }}>No transactions yet</p>
        ) : (
          transactions.map((tx, i) => <TransactionRow key={tx.id} tx={tx} index={i} />)
        )}
      </div>
    </div>
  );
}

// ---------- Account tab ----------
function SettingsRow({ Icon, label, sub, danger, index, onClick }) {
  return (
    <button onClick={onClick} className="w-full flex items-center gap-3 py-3.5" style={fx("fadeSlideUp", 0.04 * index)}>
      <div style={{ width: "34px", height: "34px", borderRadius: "10px", backgroundColor: danger ? `${RED}12` : `${INK}08`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <Icon size={15} color={danger ? RED : INK} style={{ opacity: danger ? 1 : 0.65 }} />
      </div>
      <div className="flex-1 text-left">
        <p style={{ color: danger ? RED : INK, fontWeight: 600, fontSize: "13.5px" }}>{label}</p>
        {sub && <p style={{ color: INK, opacity: 0.45, fontSize: "11.5px", marginTop: "1px" }}>{sub}</p>}
      </div>
      {!danger && <ChevronRight size={16} color={INK} style={{ opacity: 0.35 }} />}
    </button>
  );
}

function ToggleRow({ label, sub, value, onChange, index = 0 }) {
  return (
    <div className="flex items-center gap-3 py-3.5" style={fx("fadeSlideUp", 0.05 * index)}>
      <div className="flex-1">
        <p style={{ color: INK, fontWeight: 600, fontSize: "13.5px" }}>{label}</p>
        {sub && <p style={{ color: INK, opacity: 0.45, fontSize: "11.5px", marginTop: "1px" }}>{sub}</p>}
      </div>
      <button
        onClick={() => onChange(!value)}
        style={{ width: "42px", height: "24px", borderRadius: "999px", backgroundColor: value ? INK : `${INK}22`, position: "relative", flexShrink: 0, transition: "background-color 0.15s" }}
      >
        <div style={{ position: "absolute", top: "3px", left: value ? "21px" : "3px", width: "18px", height: "18px", borderRadius: "50%", backgroundColor: value ? YELLOW : PAPER, transition: "left 0.15s" }} />
      </button>
    </div>
  );
}

// ---------- Security sub-screen ----------
function SecurityScreen({ onBack }) {
  const [biometric, setBiometric] = useState(true);
  const [changingPasscode, setChangingPasscode] = useState(false);

  return (
    <div className="w-full h-full flex flex-col overflow-y-auto" style={{ backgroundColor: PAPER }}>
      <ScreenHeader title="Security" onBack={onBack} />
      <div className="px-6 flex flex-col divide-y" style={{ borderColor: `${INK}0d` }}>
        <ToggleRow label="Biometric login" sub="Use fingerprint or Face ID to sign in" value={biometric} onChange={setBiometric} index={0} />
        <button onClick={() => setChangingPasscode((s) => !s)} className="w-full flex items-center justify-between py-3.5 text-left">
          <div>
            <p style={{ color: INK, fontWeight: 600, fontSize: "13.5px" }}>Change passcode</p>
            <p style={{ color: INK, opacity: 0.45, fontSize: "11.5px", marginTop: "1px" }}>Update your 4-digit passcode</p>
          </div>
          <ChevronRight size={16} color={INK} style={{ opacity: 0.35, transform: changingPasscode ? "rotate(90deg)" : "none", transition: "transform 0.15s" }} />
        </button>
        {changingPasscode && (
          <div className="pb-4" style={fx("fadeIn", 0.05)}>
            <p style={{ color: INK, opacity: 0.55, fontSize: "12px", lineHeight: 1.5 }}>
              You'll be asked to enter your current passcode, then choose and confirm a new one, the same flow from setup.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------- Safety Centre settings sub-screen ----------
function SafetyCentreSettings({ address, onSaveAddress, contacts, onAddContact, onRemoveContact, onBack }) {
  const [editingAddress, setEditingAddress] = useState(false);
  const [draftAddress, setDraftAddress] = useState(address);
  const [addingContact, setAddingContact] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");

  const saveAddress = () => { onSaveAddress(draftAddress); setEditingAddress(false); };
  const submitContact = () => {
    if (!newName.trim() || !newPhone.trim()) return;
    onAddContact({ id: Date.now(), name: newName.trim(), phone: newPhone.trim() });
    setNewName(""); setNewPhone(""); setAddingContact(false);
  };

  return (
    <div className="w-full h-full flex flex-col overflow-y-auto" style={{ backgroundColor: PAPER }}>
      <ScreenHeader title="Safety Centre" onBack={onBack} />
      <div className="px-6 pb-6">
        <p style={{ color: INK, opacity: 0.45, fontSize: "11px", fontWeight: 600, marginBottom: "8px" }}>HOME ADDRESS</p>
        {editingAddress ? (
          <div style={fx("fadeIn", 0.05)}>
            <textarea value={draftAddress} onChange={(e) => setDraftAddress(e.target.value)} rows={3} className="w-full outline-none px-3.5 py-3 mb-2" style={{ border: `2px solid ${INK}33`, borderRadius: "14px", fontSize: "13px", color: INK, resize: "none" }} />
            <div className="flex gap-2">
              <button onClick={saveAddress} className="flex-1 py-2.5 font-semibold" style={{ backgroundColor: INK, color: YELLOW, borderRadius: "12px", fontSize: "13px" }}>Save</button>
              <button onClick={() => { setDraftAddress(address); setEditingAddress(false); }} className="flex-1 py-2.5 font-semibold" style={{ border: `1.5px solid ${INK}33`, color: INK, borderRadius: "12px", fontSize: "13px" }}>Cancel</button>
            </div>
          </div>
        ) : (
          <div className="flex items-start gap-3 px-4 py-3 mb-6" style={{ border: `1.5px solid ${INK}18`, borderRadius: "14px" }}>
            <p style={{ flex: 1, color: INK, fontSize: "13px", lineHeight: 1.5 }}>{address}</p>
            <button onClick={() => setEditingAddress(true)} style={{ color: YELLOW, backgroundColor: INK, fontSize: "11.5px", fontWeight: 700, padding: "6px 12px", borderRadius: "999px", flexShrink: 0 }}>Edit</button>
          </div>
        )}
        <p style={{ color: INK, opacity: 0.4, fontSize: "11px", lineHeight: 1.6, marginTop: editingAddress ? "10px" : "-16px", marginBottom: "20px" }}>
          Visible only to you. Kept private and used only for safety purposes.
        </p>

        <div className="flex items-center justify-between mb-2">
          <p style={{ color: INK, opacity: 0.45, fontSize: "11px", fontWeight: 600 }}>TRUSTED CONTACTS</p>
          <button onClick={() => setAddingContact((s) => !s)} style={{ color: INK, fontSize: "11.5px", fontWeight: 700 }}>{addingContact ? "Cancel" : "+ Add"}</button>
        </div>

        {addingContact && (
          <div className="flex flex-col gap-2 mb-3 px-4 py-3" style={{ border: `1.5px solid ${INK}18`, borderRadius: "14px", ...fx("fadeIn", 0.05) }}>
            <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Contact name" className="outline-none px-3 py-2" style={{ border: `1.5px solid ${INK}22`, borderRadius: "10px", fontSize: "13px", color: INK }} />
            <input value={newPhone} onChange={(e) => setNewPhone(e.target.value)} placeholder="Phone number" className="outline-none px-3 py-2" style={{ border: `1.5px solid ${INK}22`, borderRadius: "10px", fontSize: "13px", color: INK }} />
            <button onClick={submitContact} className="py-2.5 font-semibold" style={{ backgroundColor: INK, color: YELLOW, borderRadius: "12px", fontSize: "13px" }}>Save contact</button>
          </div>
        )}

        <div className="flex flex-col gap-2">
          {contacts.map((c) => (
            <div key={c.id} className="flex items-center gap-3 px-4 py-3" style={{ border: `1.5px solid ${INK}18`, borderRadius: "14px" }}>
              <div style={{ width: "32px", height: "32px", borderRadius: "50%", backgroundColor: INK, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ color: YELLOW, fontWeight: 700, fontSize: "12px" }}>{c.name[0]}</span>
              </div>
              <div className="flex-1">
                <p style={{ color: INK, fontWeight: 600, fontSize: "13px" }}>{c.name}</p>
                <p style={{ color: INK, opacity: 0.45, fontSize: "11px" }}>{c.phone}</p>
              </div>
              <button onClick={() => onRemoveContact(c.id)} style={{ color: INK, opacity: 0.4 }}><X size={16} /></button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------- Notifications sub-screen ----------
function playChime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const now = ctx.currentTime;
    const o1 = ctx.createOscillator();
    o1.type = "sine";
    o1.frequency.setValueAtTime(1800, now);
    const g1 = ctx.createGain();
    g1.gain.setValueAtTime(0.0001, now);
    g1.gain.exponentialRampToValueAtTime(0.3, now + 0.01);
    g1.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    o1.connect(g1).connect(ctx.destination);
    o1.start(now); o1.stop(now + 0.4);

    const o2 = ctx.createOscillator();
    o2.type = "sine";
    o2.frequency.setValueAtTime(2600, now + 0.03);
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.0001, now + 0.03);
    g2.gain.exponentialRampToValueAtTime(0.18, now + 0.05);
    g2.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
    o2.connect(g2).connect(ctx.destination);
    o2.start(now + 0.03); o2.stop(now + 0.35);
  } catch (e) {}
}

function playVoicePreview() {
  if (!window.speechSynthesis) return;
  const utter = new SpeechSynthesisUtterance("Your keke is arriving in three minutes.");
  utter.rate = 1;
  utter.pitch = 1;
  window.speechSynthesis.speak(utter);
}

function NotificationsScreen({ onBack }) {
  const [push, setPush] = useState(true);
  const [rideUpdates, setRideUpdates] = useState(true);
  const [promotions, setPromotions] = useState(false);
  const [voice, setVoice] = useState(true);

  return (
    <div className="w-full h-full flex flex-col overflow-y-auto" style={{ backgroundColor: PAPER }}>
      <ScreenHeader title="Notifications" onBack={onBack} />
      <div className="px-6 flex flex-col divide-y" style={{ borderColor: `${INK}0d` }}>
        <ToggleRow label="Push notifications" sub="Master switch for all alerts" value={push} onChange={setPush} index={0} />
        <ToggleRow label="Ride updates" sub="Matched, arriving, completed" value={rideUpdates} onChange={setRideUpdates} index={1} />
        <ToggleRow label="Promotions" sub="Offers and discounts" value={promotions} onChange={setPromotions} index={2} />
        <ToggleRow label="Voice announcements" sub="Ride updates read aloud" value={voice} onChange={setVoice} index={3} />
      </div>
      <div className="px-6 mt-4 flex flex-col gap-2 pb-6">
        <button onClick={playChime} className="flex items-center justify-center gap-2 py-3" style={{ border: `1.5px solid ${INK}22`, borderRadius: "14px" }}>
          <Bell size={14} color={INK} style={{ opacity: 0.6 }} /> <span style={{ fontSize: "13px", fontWeight: 600, color: INK }}>Preview notification sound</span>
        </button>
        <button onClick={playVoicePreview} className="flex items-center justify-center gap-2 py-3" style={{ border: `1.5px solid ${INK}22`, borderRadius: "14px" }}>
          <MessageSquare size={14} color={INK} style={{ opacity: 0.6 }} /> <span style={{ fontSize: "13px", fontWeight: 600, color: INK }}>Preview voice announcement</span>
        </button>
      </div>
    </div>
  );
}

// ---------- Lightweight stub sub-screens ----------
function PaymentMethodsScreen({ onBack }) {
  return (
    <div className="w-full h-full flex flex-col" style={{ backgroundColor: PAPER }}>
      <ScreenHeader title="Payment methods" onBack={onBack} />
      <div className="px-6">
        <p style={{ color: INK, opacity: 0.45, fontSize: "11px", fontWeight: 600, marginBottom: "8px" }}>CARDS</p>
        <div className="flex items-center justify-between px-4 py-4 mb-4" style={{ border: `1.5px dashed ${INK}22`, borderRadius: "14px" }}>
          <span style={{ color: INK, opacity: 0.45, fontSize: "13px" }}>No cards added yet</span>
          <button style={{ color: INK, fontWeight: 700, fontSize: "12.5px" }}>+ Add card</button>
        </div>
        <p style={{ color: INK, opacity: 0.5, fontSize: "12.5px", lineHeight: 1.6 }}>
          Rides are always paid from your wallet balance. Cards here are only used to fund that wallet.
        </p>
      </div>
    </div>
  );
}

function BecomeOwnerScreen({ onBack }) {
  const [joined, setJoined] = useState(false);
  return (
    <div className="w-full h-full flex flex-col" style={{ backgroundColor: PAPER }}>
      <ScreenHeader title="Become a keke owner" onBack={onBack} />
      <div className="flex-1 flex flex-col items-center text-center px-8">
        <div style={{ width: "64px", height: "64px", borderRadius: "20px", backgroundColor: `${YELLOW}30`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px" }}>
          <Car size={28} color={INK} />
        </div>
        <p style={{ color: INK, fontWeight: 700, fontSize: "16px", fontFamily: "'Space Grotesk', sans-serif" }}>List your keke and start earning</p>
        <p style={{ color: INK, opacity: 0.55, fontSize: "13px", marginTop: "8px", lineHeight: 1.5, maxWidth: "260px" }}>
          Owner registration is launching soon with its own verification flow. Join the waitlist to be notified first.
        </p>
        <button
          onClick={() => setJoined(true)}
          className="mt-6 px-6 py-3 font-semibold"
          style={{ backgroundColor: joined ? GREEN : INK, color: joined ? "#fff" : YELLOW, borderRadius: "14px", fontSize: "14px" }}
        >
          {joined ? "You're on the list" : "Join waitlist"}
        </button>
      </div>
    </div>
  );
}

function HelpScreen({ onBack }) {
  const topics = ["Report an issue with a ride", "Payments and refunds", "Account and passcode", "Safety concerns"];
  return (
    <div className="w-full h-full flex flex-col" style={{ backgroundColor: PAPER }}>
      <ScreenHeader title="Help and support" onBack={onBack} />
      <div className="px-6 flex flex-col divide-y" style={{ borderColor: `${INK}0d` }}>
        {topics.map((t, i) => <SettingsRow key={t} Icon={HelpCircle} label={t} index={i} />)}
      </div>
      <div className="px-6 mt-4">
        <button className="w-full py-3.5 font-semibold" style={{ backgroundColor: INK, color: YELLOW, borderRadius: "14px", fontSize: "14px" }}>Contact support</button>
      </div>
    </div>
  );
}

function LegalScreen({ onBack }) {
  const items = ["Terms of service", "Privacy policy", "Licenses"];
  return (
    <div className="w-full h-full flex flex-col" style={{ backgroundColor: PAPER }}>
      <ScreenHeader title="Legal" onBack={onBack} />
      <div className="px-6 flex flex-col divide-y" style={{ borderColor: `${INK}0d` }}>
        {items.map((t, i) => <SettingsRow key={t} Icon={FileText} label={t} index={i} />)}
      </div>
    </div>
  );
}

function AccountTab({ homeAddress, onUpdateAddress, contacts, onAddContact, onRemoveContact, onLogout }) {
  const [screen, setScreen] = useState("main");
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const rows = [
    { key: "security", Icon: Lock, label: "Security", sub: "Passcode, biometric login" },
    { key: "safety", Icon: ShieldCheck, label: "Safety Centre", sub: "Address on file, trusted contacts" },
    { key: "payment", Icon: WalletIcon, label: "Payment methods", sub: "Cards and wallet" },
    { key: "notifications", Icon: Bell, label: "Notifications", sub: "Alerts, sounds, voice" },
    { key: "owner", Icon: Car, label: "Become a keke owner", sub: "List your keke and earn" },
    { key: "help", Icon: HelpCircle, label: "Help and support" },
    { key: "legal", Icon: FileText, label: "Legal" },
  ];

  if (screen === "security") return <SecurityScreen onBack={() => setScreen("main")} />;
  if (screen === "safety") return <SafetyCentreSettings address={homeAddress} onSaveAddress={onUpdateAddress} contacts={contacts} onAddContact={onAddContact} onRemoveContact={onRemoveContact} onBack={() => setScreen("main")} />;
  if (screen === "payment") return <PaymentMethodsScreen onBack={() => setScreen("main")} />;
  if (screen === "notifications") return <NotificationsScreen onBack={() => setScreen("main")} />;
  if (screen === "owner") return <BecomeOwnerScreen onBack={() => setScreen("main")} />;
  if (screen === "help") return <HelpScreen onBack={() => setScreen("main")} />;
  if (screen === "legal") return <LegalScreen onBack={() => setScreen("main")} />;

  return (
    <div className="w-full h-full flex flex-col overflow-y-auto relative" style={{ backgroundColor: PAPER }}>
      <div className="px-6 pt-8 pb-5 flex items-center gap-3" style={fx("fadeSlideDown", 0)}>
        <div style={{ width: "56px", height: "56px", borderRadius: "16px", backgroundColor: INK, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <span style={{ color: YELLOW, fontWeight: 700, fontSize: "20px", fontFamily: "'Space Grotesk', sans-serif" }}>B</span>
        </div>
        <div>
          <p style={{ color: INK, fontWeight: 700, fontSize: "16px" }}>Booky</p>
          <p style={{ color: INK, opacity: 0.5, fontSize: "12px", marginTop: "1px" }}>+234 810 000 0000</p>
        </div>
      </div>

      <div className="px-6 flex flex-col divide-y" style={{ borderColor: `${INK}0d` }}>
        {rows.map((row, i) => <SettingsRow key={row.key} {...row} index={i} onClick={() => setScreen(row.key)} />)}
        <div style={{ borderTop: `1px solid ${INK}0d`, marginTop: "4px" }} />
        <SettingsRow Icon={LogOut} label="Log out" danger index={rows.length} onClick={() => setShowLogoutConfirm(true)} />
      </div>

      {showLogoutConfirm && (
        <div className="absolute inset-0 flex items-center justify-center px-8" style={{ backgroundColor: "rgba(0,0,0,0.4)", zIndex: 60 }}>
          <div style={{ ...fx("fadeInScale", 0, "0.22s"), width: "100%", maxWidth: "280px", backgroundColor: PAPER, borderRadius: "20px", padding: "24px 20px", textAlign: "center" }}>
            <p style={{ color: INK, fontWeight: 700, fontSize: "16px", fontFamily: "'Space Grotesk', sans-serif" }}>Log out of Wayfare?</p>
            <p style={{ color: INK, opacity: 0.55, fontSize: "13px", marginTop: "6px" }}>You'll need your passcode or biometrics to sign back in.</p>
            <div className="flex gap-2 mt-5">
              <button onClick={() => setShowLogoutConfirm(false)} className="flex-1 py-3 font-semibold" style={{ border: `1.5px solid ${INK}33`, color: INK, borderRadius: "12px", fontSize: "13.5px" }}>Cancel</button>
              <button onClick={() => { setShowLogoutConfirm(false); onLogout(); }} className="flex-1 py-3 font-semibold" style={{ backgroundColor: RED, color: "#fff", borderRadius: "12px", fontSize: "13.5px" }}>Log out</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------- Fund wallet sheet: amount -> method -> processing -> success / pending / failed ----------
function FundWalletSheet({ onFundedNow, onFundedLater, onClose }) {
  const [step, setStep] = useState("amount");
  const [amount, setAmount] = useState(1000);
  const [method, setMethod] = useState(null);
  const [simulateFail, setSimulateFail] = useState(false);
  const presets = [500, 1000, 2000, 5000];

  React.useEffect(() => {
    if (step !== "processing") return;
    const t = setTimeout(() => {
      if (simulateFail) setStep("failed");
      else if (method === "card") setStep("success");
      else setStep("pending");
    }, 1300);
    return () => clearTimeout(t);
  }, [step, method, simulateFail]);

  const chooseMethod = (m) => { setMethod(m); setStep("processing"); };
  const methods = [
    { key: "card", label: "Debit or credit card", sub: "Instant", Icon: CreditCard },
    { key: "bank", label: "Bank transfer", sub: "A few minutes", Icon: Landmark },
    { key: "ussd", label: "USSD", sub: "A few minutes", Icon: Smartphone },
  ];

  return (
    <div className="absolute inset-0 flex items-end justify-center" style={{ backgroundColor: "rgba(0,0,0,0.45)", zIndex: 60 }}>
      <div style={{ ...fx("fadeSlideUp", 0, "0.3s"), width: "100%", backgroundColor: PAPER, borderTopLeftRadius: "24px", borderTopRightRadius: "24px", padding: "20px 20px 28px", minHeight: "300px" }}>
        {step === "amount" && (
          <div style={fx("fadeIn", 0.05)}>
            <div className="flex items-center justify-between mb-5">
              <p style={{ color: INK, fontWeight: 700, fontSize: "16px", fontFamily: "'Space Grotesk', sans-serif" }}>Fund wallet</p>
              <button onClick={onClose}><X size={19} color={INK} style={{ opacity: 0.5 }} /></button>
            </div>
            <div className="grid grid-cols-2 gap-2.5 mb-5">
              {presets.map((p) => (
                <button
                  key={p}
                  onClick={() => setAmount(p)}
                  style={{ border: `2px solid ${amount === p ? INK : `${INK}22`}`, backgroundColor: amount === p ? INK : "transparent", color: amount === p ? YELLOW : INK, borderRadius: "14px", padding: "14px 0", fontWeight: 700, fontSize: "15px", fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  {"\u20a6"}{p.toLocaleString()}
                </button>
              ))}
            </div>
            <label style={{ color: INK, opacity: 0.5, fontSize: "11px", fontWeight: 600, letterSpacing: "0.02em" }}>OR ENTER AMOUNT</label>
            <div className="flex items-center gap-1.5 px-3.5 py-3 mt-1.5 mb-6" style={{ border: `2px solid ${INK}22`, borderRadius: "14px" }}>
              <span style={{ fontFamily: "'IBM Plex Mono', monospace", color: INK, opacity: 0.6 }}>{"\u20a6"}</span>
              <input type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value) || 0)} className="flex-1 outline-none bg-transparent" style={{ fontSize: "15px", fontFamily: "'IBM Plex Mono', monospace", color: INK }} />
            </div>
            <button onClick={() => setStep("method")} disabled={amount <= 0} className="w-full py-3.5 font-semibold" style={{ backgroundColor: amount > 0 ? INK : `${INK}33`, color: YELLOW, borderRadius: "14px", fontSize: "14.5px" }}>
              Continue
            </button>
          </div>
        )}

        {step === "method" && (
          <div style={fx("fadeIn", 0.05)}>
            <SheetHeader title="Choose payment method" onBack={() => setStep("amount")} />
            <div className="flex flex-col gap-2 mb-4">
              {methods.map(({ key, label, sub, Icon }) => (
                <button key={key} onClick={() => chooseMethod(key)} className="flex items-center gap-3 px-4 py-3" style={{ border: `1.5px solid ${INK}18`, borderRadius: "14px" }}>
                  <div style={{ width: "36px", height: "36px", borderRadius: "10px", backgroundColor: `${INK}08`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon size={16} color={INK} style={{ opacity: 0.65 }} />
                  </div>
                  <div className="flex-1 text-left">
                    <p style={{ color: INK, fontWeight: 600, fontSize: "13.5px" }}>{label}</p>
                    <p style={{ color: INK, opacity: 0.45, fontSize: "11.5px" }}>{sub}</p>
                  </div>
                  <ChevronRight size={16} color={INK} style={{ opacity: 0.35 }} />
                </button>
              ))}
            </div>
            <label className="flex items-center gap-2 px-1">
              <input type="checkbox" checked={simulateFail} onChange={(e) => setSimulateFail(e.target.checked)} />
              <span style={{ color: INK, opacity: 0.4, fontSize: "11px", fontWeight: 600 }}>Simulate a failed payment (demo only)</span>
            </label>
          </div>
        )}

        {step === "processing" && (
          <div className="flex flex-col items-center justify-center gap-3 py-10" style={fx("fadeIn", 0.05)}>
            <Loader2 size={28} className="animate-spin" color={INK} />
            <p style={{ color: INK, fontWeight: 600, fontSize: "13.5px" }}>Connecting to Paystack</p>
            <p style={{ color: INK, opacity: 0.4, fontSize: "11.5px" }}>Secured by Paystack</p>
          </div>
        )}

        {step === "success" && (
          <div className="flex flex-col items-center text-center gap-2 py-6" style={fx("fadeInScale", 0.05)}>
            <div style={{ width: "56px", height: "56px", borderRadius: "50%", backgroundColor: `${GREEN}18`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "6px" }}>
              <Check size={26} color={GREEN} />
            </div>
            <p style={{ color: INK, fontWeight: 700, fontSize: "16px", fontFamily: "'Space Grotesk', sans-serif" }}>Payment successful</p>
            <p style={{ color: INK, opacity: 0.55, fontSize: "13px" }}>{"\u20a6"}{amount.toLocaleString()} added to your wallet</p>
            <button onClick={() => onFundedNow(amount)} className="w-full mt-4 py-3.5 font-semibold" style={{ backgroundColor: INK, color: YELLOW, borderRadius: "14px", fontSize: "14.5px" }}>
              Done
            </button>
          </div>
        )}

        {step === "pending" && (
          <div className="flex flex-col items-center text-center gap-2 py-6" style={fx("fadeInScale", 0.05)}>
            <div style={{ width: "56px", height: "56px", borderRadius: "50%", backgroundColor: `${YELLOW}30`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "6px" }}>
              <Clock size={24} color={INK} />
            </div>
            <p style={{ color: INK, fontWeight: 700, fontSize: "16px", fontFamily: "'Space Grotesk', sans-serif" }}>Payment pending</p>
            <p style={{ color: INK, opacity: 0.55, fontSize: "13px", lineHeight: 1.5, maxWidth: "260px" }}>
              We're confirming your {"\u20a6"}{amount.toLocaleString()} {method === "bank" ? "bank transfer" : "USSD payment"}. This can take a few minutes, we'll let you know the moment it clears.
            </p>
            <button onClick={() => onFundedLater(amount)} className="w-full mt-4 py-3.5 font-semibold" style={{ backgroundColor: INK, color: YELLOW, borderRadius: "14px", fontSize: "14.5px" }}>
              Got it
            </button>
          </div>
        )}

        {step === "failed" && (
          <div className="flex flex-col items-center text-center gap-2 py-6" style={fx("fadeInScale", 0.05)}>
            <div style={{ width: "56px", height: "56px", borderRadius: "50%", backgroundColor: `${RED}12`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "6px" }}>
              <XCircle size={26} color={RED} />
            </div>
            <p style={{ color: INK, fontWeight: 700, fontSize: "16px", fontFamily: "'Space Grotesk', sans-serif" }}>Payment failed</p>
            <p style={{ color: INK, opacity: 0.55, fontSize: "13px" }}>Your payment could not be completed. No funds were deducted.</p>
            <div className="flex gap-2 w-full mt-4">
              <button onClick={() => setStep("method")} className="flex-1 py-3.5 font-semibold" style={{ backgroundColor: INK, color: YELLOW, borderRadius: "14px", fontSize: "14px" }}>Try again</button>
              <button onClick={onClose} className="flex-1 py-3.5 font-semibold" style={{ border: `1.5px solid ${INK}33`, color: INK, borderRadius: "14px", fontSize: "14px" }}>Cancel</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------- Safety Centre: SOS with confirm step, share ride, trusted contacts, emergency calls ----------
function SafetyCentre({ onClose, contacts }) {
  const [step, setStep] = useState("default");
  const [shared, setShared] = useState(false);

  return (
    <div className="absolute inset-0 flex items-end justify-center" style={{ backgroundColor: "rgba(0,0,0,0.45)", zIndex: 60 }}>
      <div style={{ ...fx("fadeSlideUp", 0, "0.3s"), width: "100%", backgroundColor: PAPER, borderTopLeftRadius: "24px", borderTopRightRadius: "24px", padding: "20px 20px 26px", maxHeight: "85%", overflowY: "auto" }}>
        {step === "default" && (
          <div style={fx("fadeIn", 0.05)}>
            <div className="flex items-center justify-between mb-5">
              <p style={{ color: INK, fontWeight: 700, fontSize: "16px", fontFamily: "'Space Grotesk', sans-serif" }}>Safety Centre</p>
              <button onClick={onClose}><X size={19} color={INK} style={{ opacity: 0.5 }} /></button>
            </div>

            <button onClick={() => setStep("confirm")} className="w-full flex items-center justify-center gap-2 py-4 mb-5" style={{ backgroundColor: RED, color: "#fff", borderRadius: "16px", fontWeight: 700, fontSize: "15px" }}>
              <AlertTriangle size={18} /> Send SOS
            </button>

            <p style={{ color: INK, opacity: 0.45, fontSize: "11px", fontWeight: 600, marginBottom: "8px" }}>SHARE YOUR RIDE</p>
            <div className="flex items-center gap-3 px-4 py-3 mb-5" style={{ border: `1.5px solid ${INK}18`, borderRadius: "14px" }}>
              <div style={{ width: "36px", height: "36px", borderRadius: "10px", backgroundColor: `${INK}08`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Share2 size={16} color={INK} style={{ opacity: 0.65 }} />
              </div>
              <div className="flex-1">
                <p style={{ color: INK, fontWeight: 600, fontSize: "13.5px" }}>Share live trip</p>
                <p style={{ color: INK, opacity: 0.45, fontSize: "11.5px" }}>Sends your route and ETA to Ada N.</p>
              </div>
              <button onClick={() => setShared(true)} style={{ backgroundColor: shared ? GREEN : INK, color: shared ? "#fff" : YELLOW, fontSize: "12px", fontWeight: 700, padding: "8px 14px", borderRadius: "999px", flexShrink: 0 }}>
                {shared ? "Shared" : "Share"}
              </button>
            </div>

            <p style={{ color: INK, opacity: 0.45, fontSize: "11px", fontWeight: 600, marginBottom: "8px" }}>TRUSTED CONTACTS</p>
            <div className="flex flex-col gap-2 mb-5">
              {contacts.map((c) => (
                <div key={c.id} className="flex items-center gap-3 px-4 py-3" style={{ border: `1.5px solid ${INK}18`, borderRadius: "14px" }}>
                  <div style={{ width: "32px", height: "32px", borderRadius: "50%", backgroundColor: INK, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ color: YELLOW, fontWeight: 700, fontSize: "12px" }}>{c.name[0]}</span>
                  </div>
                  <div className="flex-1">
                    <p style={{ color: INK, fontWeight: 600, fontSize: "13px" }}>{c.name}</p>
                    <p style={{ color: INK, opacity: 0.45, fontSize: "11px" }}>{c.phone}</p>
                  </div>
                  <button style={{ width: "32px", height: "32px", borderRadius: "50%", backgroundColor: `${INK}08`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Phone size={14} color={INK} style={{ opacity: 0.6 }} />
                  </button>
                </div>
              ))}
            </div>

            <p style={{ color: INK, opacity: 0.45, fontSize: "11px", fontWeight: 600, marginBottom: "8px" }}>CALL FOR HELP</p>
            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 py-3" style={{ border: `1.5px solid ${INK}22`, borderRadius: "14px" }}>
                <Phone size={14} color={INK} style={{ opacity: 0.6 }} /> <span style={{ fontSize: "13px", fontWeight: 600, color: INK }}>Police</span>
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-3" style={{ border: `1.5px solid ${INK}22`, borderRadius: "14px" }}>
                <Phone size={14} color={INK} style={{ opacity: 0.6 }} /> <span style={{ fontSize: "13px", fontWeight: 600, color: INK }}>Ambulance</span>
              </button>
            </div>
          </div>
        )}

        {step === "confirm" && (
          <div className="flex flex-col items-center text-center gap-3 py-6" style={fx("fadeInScale", 0.05)}>
            <div style={{ width: "56px", height: "56px", borderRadius: "50%", backgroundColor: `${RED}12`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <AlertTriangle size={26} color={RED} />
            </div>
            <p style={{ color: INK, fontWeight: 700, fontSize: "16px", fontFamily: "'Space Grotesk', sans-serif" }}>Send an SOS alert?</p>
            <p style={{ color: INK, opacity: 0.55, fontSize: "13px", lineHeight: 1.5, maxWidth: "260px" }}>
              This shares your live location and trip details with our safety team and can connect you to emergency services.
            </p>
            <div className="flex gap-2 w-full mt-2">
              <button onClick={() => setStep("default")} className="flex-1 py-3.5 font-semibold" style={{ border: `1.5px solid ${INK}33`, color: INK, borderRadius: "14px", fontSize: "14px" }}>Cancel</button>
              <button onClick={() => setStep("sent")} className="flex-1 py-3.5 font-semibold" style={{ backgroundColor: RED, color: "#fff", borderRadius: "14px", fontSize: "14px" }}>Confirm SOS</button>
            </div>
          </div>
        )}

        {step === "sent" && (
          <div className="flex flex-col items-center text-center gap-3 py-6" style={fx("fadeInScale", 0.05)}>
            <div style={{ position: "relative", width: "64px", height: "64px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ position: "absolute", width: "100%", height: "100%", borderRadius: "50%", border: `2px solid ${RED}`, animation: "pulseRing 2s ease-out infinite" }} />
              <div style={{ width: "56px", height: "56px", borderRadius: "50%", backgroundColor: `${RED}12`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <ShieldCheck size={26} color={RED} />
              </div>
            </div>
            <p style={{ color: INK, fontWeight: 700, fontSize: "16px", fontFamily: "'Space Grotesk', sans-serif" }}>Help is on the way</p>
            <p style={{ color: INK, opacity: 0.55, fontSize: "13px", lineHeight: 1.5, maxWidth: "260px" }}>
              Your location and trip details have been shared with our safety team. Stay where you are if it's safe to do so.
            </p>
            <button onClick={onClose} className="w-full mt-3 py-3.5 font-semibold" style={{ backgroundColor: INK, color: YELLOW, borderRadius: "14px", fontSize: "14.5px" }}>Done</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------- Rating modal: stars, context-sensitive tags, optional comment ----------
function RatingModal({ ride, onSubmit, onSkip }) {
  const [rating, setRatingValue] = useState(0);
  const [tags, setTags] = useState([]);
  const [comment, setComment] = useState("");

  const setRating = (n) => { setRatingValue(n); setTags([]); };
  const toggleTag = (label) => setTags((t) => (t.includes(label) ? t.filter((x) => x !== label) : [...t, label]));

  const positiveTags = ["Great driving", "Friendly", "Clean keke", "On time"];
  const issueTags = ["Late arrival", "Reckless driving", "Rude", "Overcharged"];
  const showTags = rating > 0 ? (rating >= 4 ? positiveTags : issueTags) : [];

  return (
    <div className="absolute inset-0 flex items-end justify-center" style={{ backgroundColor: "rgba(0,0,0,0.45)", zIndex: 60 }}>
      <div style={{ ...fx("fadeSlideUp", 0, "0.3s"), width: "100%", backgroundColor: PAPER, borderTopLeftRadius: "24px", borderTopRightRadius: "24px", padding: "22px 20px 26px", maxHeight: "88%", overflowY: "auto" }}>
        <div className="flex flex-col items-center text-center mb-5">
          <div style={{ width: "48px", height: "48px", borderRadius: "50%", backgroundColor: INK, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "10px" }}>
            <span style={{ color: YELLOW, fontWeight: 700, fontSize: "16px" }}>{ride.driver?.[0] || "?"}</span>
          </div>
          <p style={{ color: INK, fontWeight: 700, fontSize: "16px", fontFamily: "'Space Grotesk', sans-serif" }}>How was your ride?</p>
          <p style={{ color: INK, opacity: 0.5, fontSize: "12.5px", marginTop: "3px" }}>{ride.driver}, trip to {ride.destination}</p>
        </div>

        <div className="flex justify-center gap-2 mb-5">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} onClick={() => setRating(n)}>
              <Star size={32} color={YELLOW} fill={n <= rating ? YELLOW : "none"} strokeWidth={1.5} />
            </button>
          ))}
        </div>

        {showTags.length > 0 && (
          <div className="flex flex-wrap gap-2 justify-center mb-5" style={fx("fadeIn", 0.05)}>
            {showTags.map((label) => {
              const isSel = tags.includes(label);
              return (
                <button
                  key={label}
                  onClick={() => toggleTag(label)}
                  style={{ padding: "8px 14px", borderRadius: "999px", border: `2px solid ${isSel ? INK : `${INK}22`}`, backgroundColor: isSel ? INK : "transparent", color: isSel ? YELLOW : INK, fontSize: "12.5px", fontWeight: 600 }}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}

        {rating > 0 && (
          <div className="mb-5" style={fx("fadeIn", 0.1)}>
            <div className="flex items-center gap-2 px-3.5 py-3" style={{ border: `2px solid ${INK}22`, borderRadius: "14px" }}>
              <MessageSquare size={15} color={INK} style={{ opacity: 0.4, flexShrink: 0, marginTop: "2px" }} />
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Add a comment (optional)"
                rows={2}
                className="flex-1 outline-none bg-transparent resize-none"
                style={{ fontSize: "13px", color: INK }}
              />
            </div>
          </div>
        )}

        <button
          onClick={() => onSubmit(rating, tags, comment)}
          disabled={rating === 0}
          className="w-full py-3.5 font-semibold"
          style={{ backgroundColor: rating > 0 ? INK : `${INK}33`, color: YELLOW, borderRadius: "14px", fontSize: "14.5px" }}
        >
          Submit rating
        </button>
        <button onClick={onSkip} className="w-full py-3 mt-1" style={{ color: INK, opacity: 0.45, fontSize: "12.5px", fontWeight: 600 }}>
          Skip for now
        </button>
      </div>
    </div>
  );
}

// ---------- Toast: brief top banner for events that resolve after the sheet is closed ----------
function Toast({ message }) {
  if (!message) return null;
  return (
    <div className="absolute top-4 left-4 right-4 flex justify-center" style={{ zIndex: 70, ...fx("fadeSlideDown", 0, "0.3s") }}>
      <div className="flex items-center gap-2 px-4 py-3" style={{ backgroundColor: INK, borderRadius: "14px", boxShadow: `0 6px 16px ${INK}30` }}>
        <Check size={15} color={GREEN} />
        <span style={{ color: YELLOW, fontSize: "12.5px", fontWeight: 600 }}>{message}</span>
      </div>
    </div>
  );
}

// ---------- Bottom navigation ----------
function BottomNav({ active, onChange }) {
  const tabs = [
    { key: "home", label: "Home", Icon: HomeIcon },
    { key: "activity", label: "Activity", Icon: ActivityIcon },
    { key: "wallet", label: "Wallet", Icon: WalletIcon },
    { key: "account", label: "Account", Icon: User },
  ];
  return (
    <div className="flex items-stretch" style={{ backgroundColor: PAPER, borderTop: `1.5px solid ${INK}18`, paddingBottom: "10px", paddingTop: "8px" }}>
      {tabs.map(({ key, label, Icon }) => {
        const isActive = active === key;
        return (
          <button key={key} onClick={() => onChange(key)} className="flex-1 flex flex-col items-center gap-1 py-1">
            <Icon size={20} color={isActive ? INK : `${INK}66`} strokeWidth={isActive ? 2.4 : 2} />
            <span style={{ fontSize: "10.5px", fontWeight: isActive ? 700 : 500, color: isActive ? INK : `${INK}66` }}>{label}</span>
          </button>
        );
      })}
    </div>
  );
}

function PhoneChrome({ children }) {
  return (
    <div className="relative mx-auto overflow-hidden shadow-2xl" style={{ width: "375px", height: "740px", borderRadius: "42px", border: `10px solid ${INK}`, backgroundColor: PAPER }}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20" style={{ width: "120px", height: "22px", backgroundColor: INK, borderBottomLeftRadius: "14px", borderBottomRightRadius: "14px" }} />
      <div className="w-full h-full flex flex-col" style={{ fontFamily: "Inter, sans-serif" }}>{children}</div>
    </div>
  );
}

export default function RoyalRideDashboard() {
  const [tab, setTab] = useState("home");
  const [balance, setBalance] = useState(0);
  const [fundSheetOpen, setFundSheetOpen] = useState(false);
  const [pendingRating, setPendingRating] = useState(null);
  const [toast, setToast] = useState(null);
  const [homeAddress, setHomeAddress] = useState("No. 12 Faulks Road, near NNPC filling station, Aba");
  const [contacts, setContacts] = useState([
    { id: 1, name: "Ada N.", phone: "080X XXX XXXX" },
    { id: 2, name: "Chukwuemeka O.", phone: "081X XXX XXXX" },
  ]);

  const addContact = (contact) => setContacts((c) => [...c, contact]);
  const removeContact = (id) => setContacts((c) => c.filter((x) => x.id !== id));
  const handleLogout = () => {
    setToast({ message: "Logged out (demo)" });
    setTimeout(() => setToast(null), 2500);
  };
  const [transactions, setTransactions] = useState([
    { id: 1, type: "topup", label: "Wallet top-up (Paystack)", amount: 2000, date: "5 days ago" },
    { id: 2, type: "ride", label: "Ride to Ozuitem", amount: -450, date: "3 days ago" },
  ]);
  const [rides, setRides] = useState([
    { id: 1, destination: "Ozuitem", date: "3 days ago", fare: 450, driver: "Chidi N.", rating: 5 },
    { id: 2, destination: "Aba Main Market", date: "6 days ago", fare: 400, driver: "Ifeoma K.", rating: 4 },
  ]);

  const creditWallet = (amount, label) => {
    setBalance((b) => b + amount);
    setTransactions((t) => [{ id: Date.now(), type: "topup", label, amount, date: "Just now" }, ...t]);
  };

  const openFundSheet = () => setFundSheetOpen(true);

  const handleFundedNow = (amount) => {
    creditWallet(amount, "Wallet top-up (Paystack)");
    setFundSheetOpen(false);
  };

  const handleFundedLater = (amount) => {
    setFundSheetOpen(false);
    setTimeout(() => {
      creditWallet(amount, "Wallet top-up (bank transfer)");
      setToast({ message: `Wallet funded, +\u20a6${amount.toLocaleString()}` });
      setTimeout(() => setToast(null), 3200);
    }, 4000);
  };

  const completeRide = (fare, destination) => {
    const newRide = { id: Date.now(), destination, date: "Just now", fare, driver: "Emeka O.", rating: 0 };
    setBalance((b) => b - fare);
    setTransactions((t) => [{ id: Date.now() + 1, type: "ride", label: `Ride to ${destination}`, amount: -fare, date: "Just now" }, ...t]);
    setRides((r) => [newRide, ...r]);
    setPendingRating(newRide);
  };

  const handleSubmitRating = (rating, tags, comment) => {
    setRides((rs) => rs.map((r) => (r.id === pendingRating.id ? { ...r, rating, tags, comment } : r)));
    setPendingRating(null);
    setToast({ message: "Thanks for your feedback" });
    setTimeout(() => setToast(null), 2500);
  };

  const handleSkipRating = () => setPendingRating(null);

  const renderTab = () => {
    switch (tab) {
      case "home": return <HomeTab balance={balance} onFundWallet={openFundSheet} onRideComplete={completeRide} contacts={contacts} />;
      case "activity": return <ActivityTab rides={rides} onRateRide={setPendingRating} />;
      case "wallet": return <WalletTab balance={balance} transactions={transactions} onFundWallet={openFundSheet} />;
      case "account": return (
        <AccountTab
          homeAddress={homeAddress}
          onUpdateAddress={setHomeAddress}
          contacts={contacts}
          onAddContact={addContact}
          onRemoveContact={removeContact}
          onLogout={handleLogout}
        />
      );
      default: return null;
    }
  };

  return (
    <div className="w-full min-h-screen flex flex-col items-center py-10 gap-8" style={{ backgroundColor: "#EDEAE0", fontFamily: "Inter, sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&display=swap" rel="stylesheet" />
      <AnimationStyles />
      <div className="text-center">
        <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "20px", color: INK }}>Wayfare, dashboard shell</h1>
        <p style={{ color: INK, opacity: 0.55, fontSize: "12.5px", marginTop: "4px" }}>Home, Activity, Wallet, and Account, sharing one wallet state</p>
      </div>

      <div className="flex gap-2">
        {["home", "activity", "wallet", "account"].map((key) => (
          <button key={key} onClick={() => setTab(key)} className="px-3.5 py-1.5 text-xs font-semibold rounded-full" style={{ backgroundColor: tab === key ? INK : "transparent", color: tab === key ? YELLOW : INK, border: `1.5px solid ${INK}`, textTransform: "capitalize" }}>
            {key}
          </button>
        ))}
      </div>

      <PhoneChrome>
        <div className="flex-1 relative overflow-hidden">
          {renderTab()}
          <Toast message={toast?.message} />
          {pendingRating && (
            <RatingModal ride={pendingRating} onSubmit={handleSubmitRating} onSkip={handleSkipRating} />
          )}
          {fundSheetOpen && (
            <FundWalletSheet
              onFundedNow={handleFundedNow}
              onFundedLater={handleFundedLater}
              onClose={() => setFundSheetOpen(false)}
            />
          )}
        </div>
        <BottomNav active={tab} onChange={setTab} />
      </PhoneChrome>
    </div>
  );
}
