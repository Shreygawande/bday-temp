import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, type MouseEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Mail, Gift, Flower2, Home, Heart, Lock } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "A Little Gift For You 💌",
      },
      {
        name: "description",
        content: "A tiny interactive love letter, made just for you.",
      },
      {
        property: "og:title",
        content: "A Little Gift For You 💌",
      },
      {
        property: "og:description",
        content: "A tiny interactive love letter, made just for you.",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        property: "og:image",
        content: "https://bdayass.vercel.app/preview.jpg",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
      {
        name: "twitter:title",
        content: "A Little Gift For You 💌",
      },
      {
        name: "twitter:description",
        content: "A tiny interactive love letter, made just for you.",
      },
      {
        name: "twitter:image",
        content: "https://bdayass.vercel.app/preview.jpg",
      },
    ],
  }),

  component: Index,
});

type View = "landing" | "hub" | "bouquet" | "letter" | "gatekeeper";

// 🔧 Personalize this name — the gatekeeper unlock word (case-insensitive)
const HER_NAME = "beautiful";

function Index() {
  const [view, setView] = useState<View>("landing");

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-pink-50 to-pink-100 font-sans text-[color:var(--maroon)]">
      <FloatingHearts />
      <div className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="min-h-screen"
          >
            {view === "landing" && <Landing onYes={() => setView("hub")} />}
            {view === "hub" && <Hub setView={setView} />}
            {view === "bouquet" && <Bouquet />}
            {view === "letter" && <Letter />}
            {view === "gatekeeper" && <Gatekeeper />}
          </motion.div>
        </AnimatePresence>

        {view !== "landing" && view !== "hub" && (
          <button
            onClick={() => setView("hub")}
            className="fixed bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white/90 px-6 py-3 text-sm font-medium text-[color:var(--maroon)] shadow-[0_8px_24px_-8px_rgba(190,80,110,0.35)] backdrop-blur transition hover:scale-105 hover:bg-white"
          >
            <Home size={16} /> Home
          </button>
        )}
      </div>

      <style>{`
        :root { --maroon: #6b2a3a; }
        .font-script { font-family: "Caveat", "Pacifico", cursive; }
        .font-serif-soft { font-family: "DM Serif Display", ui-serif, Georgia, serif; }
        .neu-card {
          background: #fff5f7;
          box-shadow: 8px 8px 20px rgba(226, 175, 190, 0.45), -8px -8px 20px rgba(255,255,255,0.9);
        }
      `}</style>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&family=DM+Serif+Display&family=Nunito:wght@400;600;700&display=swap"
      />
    </div>
  );
}

/* ---------------- Floating hearts background ---------------- */
function FloatingHearts() {
  const hearts = Array.from({ length: 14 });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {hearts.map((_, i) => {
        const left = (i * 37) % 100;
        const delay = (i * 0.6) % 6;
        const size = 14 + ((i * 7) % 22);
        const duration = 8 + ((i * 3) % 6);
        return (
          <motion.div
            key={i}
            initial={{ y: "110vh", opacity: 0 }}
            animate={{ y: "-10vh", opacity: [0, 0.55, 0.55, 0] }}
            transition={{ duration, delay, repeat: Infinity, ease: "linear" }}
            style={{ left: `${left}%` }}
            className="absolute"
          >
            <Heart size={size} className="text-pink-300" fill="currentColor" />
          </motion.div>
        );
      })}
    </div>
  );
}

/* ---------------- View 1: Landing ---------------- */
function Landing({ onYes }: { onYes: () => void }) {
  const noRef = useRef<HTMLButtonElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const dodge = (e: MouseEvent) => {
    const btn = noRef.current;
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist < 120) {
      const angle = Math.atan2(dy, dx);
      setPos({
        x: pos.x - Math.cos(angle) * 140,
        y: pos.y - Math.sin(angle) * 100,
      });
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="mb-6"
      >
        <CatMascot />
      </motion.div>
      <h1 className="font-serif-soft text-5xl md:text-6xl text-[color:var(--maroon)]">
        Hey beautiful
      </h1>
      <p className="mt-4 font-script text-3xl text-pink-500">
        Do you want to see your gift?
      </p>

      <div className="relative mt-10 flex items-center gap-4">
        <button
          onClick={onYes}
          className="rounded-full bg-pink-400 px-8 py-3 font-semibold text-white shadow-[0_10px_25px_-8px_rgba(236,72,120,0.6)] transition hover:scale-105 hover:bg-pink-500"
        >
          YES PLEASE
        </button>
        <motion.button
          ref={noRef}
          onMouseEnter={dodge}
          animate={{ x: pos.x, y: pos.y }}
          transition={{ type: "spring", stiffness: 300, damping: 18 }}
          className="rounded-full border-2 border-pink-300 bg-white/70 px-8 py-3 font-semibold text-pink-400 transition"
        >
          NO THANKS
        </motion.button>
      </div>
    </div>
  );
}

function CatMascot() {
  return (
    <svg width="140" height="140" viewBox="0 0 140 140" className="drop-shadow-lg">
      <defs>
        <radialGradient id="g" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#fde5ec" />
        </radialGradient>
      </defs>
      {/* ears */}
      <polygon points="35,35 25,10 55,25" fill="url(#g)" stroke="#f4c2cf" />
      <polygon points="105,35 115,10 85,25" fill="url(#g)" stroke="#f4c2cf" />
      <polygon points="38,30 32,17 50,25" fill="#f9b8c9" />
      <polygon points="102,30 108,17 90,25" fill="#f9b8c9" />
      {/* face */}
      <circle cx="70" cy="72" r="45" fill="url(#g)" stroke="#f4c2cf" strokeWidth="1.5" />
      {/* eyes */}
      <circle cx="55" cy="70" r="4" fill="#3b1a24" />
      <circle cx="85" cy="70" r="4" fill="#3b1a24" />
      <circle cx="56.5" cy="68.5" r="1.2" fill="#fff" />
      <circle cx="86.5" cy="68.5" r="1.2" fill="#fff" />
      {/* blush */}
      <circle cx="48" cy="82" r="5" fill="#fbb6c8" opacity="0.7" />
      <circle cx="92" cy="82" r="5" fill="#fbb6c8" opacity="0.7" />
      {/* nose + mouth */}
      <path d="M68 80 L72 80 L70 83 Z" fill="#e46a89" />
      <path d="M70 83 Q66 88 62 85 M70 83 Q74 88 78 85" stroke="#8a3a4c" fill="none" strokeWidth="1.4" strokeLinecap="round" />
      {/* bow */}
      <path d="M95 40 q6 -8 12 -2 q-2 6 -8 6 z" fill="#ff8fb1" />
      <path d="M107 44 q8 -2 8 6 q-6 2 -10 -2 z" fill="#ff8fb1" />
      <circle cx="106" cy="46" r="2.5" fill="#e46a89" />
    </svg>
  );
}

/* ---------------- View 2: Hub ---------------- */
function Hub({ setView }: { setView: (v: View) => void }) {
  const cards = [
    { icon: Camera, label: "Photos", target: null, tint: "text-rose-400" },
    { icon: Mail, label: "Letter", target: "letter" as const, tint: "text-pink-500" },
    { icon: Gift, label: "Surprise", target: "gatekeeper" as const, tint: "text-fuchsia-400" },
    { icon: Flower2, label: "Flowers", target: "bouquet" as const, tint: "text-rose-500" },
  ];
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <h2 className="font-serif-soft text-4xl md:text-5xl text-[color:var(--maroon)]">
        Made just for you
      </h2>
      <p className="mt-3 font-script text-2xl text-pink-500">
        Tap a card to open your surprise
      </p>

      <div className="mt-10 grid grid-cols-2 gap-6 md:gap-8">
        {cards.map((c, i) => (
          <motion.button
            key={c.label}
            onClick={() => c.target && setView(c.target)}
            whileHover={{ scale: 1.06, y: -4 }}
            whileTap={{ scale: 0.96 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="neu-card flex h-36 w-36 flex-col items-center justify-center gap-2 rounded-2xl md:h-44 md:w-44"
          >
            <c.icon size={40} className={c.tint} strokeWidth={1.6} />
            <span className="font-semibold text-[color:var(--maroon)]">{c.label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

/* ---------------- View 3: Bouquet ---------------- */
function Bouquet() {
  const affirmations = [
    "Drink some water, you menace 💧",
    "Send Nudes 🌷",
    "You're my favorite notifications 📱",
    "Remember to be nice to yourself 💗",
    "You deserve good things, like me 🌼",
  ];
  const positions = [
    "top-6 left-6",
    "top-10 right-8",
    "bottom-40 left-4",
    "bottom-40 right-6",
    "top-1/2 left-1/2 -translate-x-1/2 -translate-y-[220px]",
  ];
  return (
    <div className="relative flex min-h-screen items-center justify-center px-6 py-16">
      <div className="relative w-full max-w-xl">
        {affirmations.map((t, i) => (
          <motion.div
            key={i}
            animate={{ y: [0, -14, 0] }}
            transition={{
              duration: 4 + i * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3,
            }}
            className={`absolute ${positions[i]} z-10 max-w-[180px] rounded-2xl bg-white/90 px-4 py-3 text-sm font-medium text-[color:var(--maroon)] shadow-[0_10px_25px_-10px_rgba(220,120,150,0.5)] backdrop-blur`}
          >
            {t}
          </motion.div>
        ))}
        <div className="mx-auto flex justify-center">
          <BouquetSVG />
        </div>
      </div>
    </div>
  );
}

function BouquetSVG() {
  const rose = (cx: number, cy: number, c: string) => (
    <g>
      <circle cx={cx} cy={cy} r="18" fill={c} />
      <circle cx={cx - 5} cy={cy - 3} r="10" fill="#fff" opacity="0.25" />
      <circle cx={cx} cy={cy} r="6" fill="#a83252" opacity="0.5" />
    </g>
  );
  return (
    <svg width="280" height="360" viewBox="0 0 280 360">
      {/* stems */}
      <path d="M140 340 C 120 260, 90 200, 80 130" stroke="#6b8e5a" strokeWidth="4" fill="none" />
      <path d="M140 340 C 140 260, 140 200, 140 110" stroke="#6b8e5a" strokeWidth="4" fill="none" />
      <path d="M140 340 C 160 260, 190 200, 200 130" stroke="#6b8e5a" strokeWidth="4" fill="none" />
      <path d="M140 340 C 130 270, 110 220, 100 170" stroke="#6b8e5a" strokeWidth="4" fill="none" />
      <path d="M140 340 C 150 270, 170 220, 180 170" stroke="#6b8e5a" strokeWidth="4" fill="none" />
      {/* leaves */}
      <ellipse cx="105" cy="220" rx="14" ry="6" fill="#8fb47a" transform="rotate(-30 105 220)" />
      <ellipse cx="175" cy="220" rx="14" ry="6" fill="#8fb47a" transform="rotate(30 175 220)" />
      {/* roses */}
      {rose(80, 130, "#ff7aa2")}
      {rose(140, 110, "#ff5c8a")}
      {rose(200, 130, "#ff7aa2")}
      {rose(100, 170, "#ffa0be")}
      {rose(180, 170, "#ffa0be")}
      {/* wrap */}
      <path d="M100 340 L60 300 L140 260 L220 300 L180 340 Z" fill="#fce4ec" stroke="#f4a7bd" />
      <path d="M140 260 L140 340" stroke="#f4a7bd" strokeWidth="2" />
      {/* ribbon */}
      <rect x="120" y="300" width="40" height="10" fill="#e46a89" />
    </svg>
  );
}

/* ---------------- View 4: Letter ---------------- */
function Letter() {
  return (
    <div className="relative flex min-h-screen items-center justify-center px-6 py-20">
      {/* floral bg accents */}
      <div className="pointer-events-none absolute inset-0">
        <Flower2 className="absolute top-16 left-10 text-pink-200" size={60} />
        <Flower2 className="absolute bottom-24 right-10 text-rose-200" size={80} />
        <Flower2 className="absolute top-1/2 right-1/4 text-pink-100" size={100} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative max-w-xl rounded-3xl bg-[#fff9f1] px-8 py-10 shadow-[0_25px_60px_-20px_rgba(180,90,110,0.45)] md:px-12 md:py-14"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 30px, rgba(200,150,160,0.08) 31px)",
        }}
      >
        <h2 className="font-script text-4xl text-pink-500">To dear Shay,</h2>
        <div className="mt-6 space-y-4 font-serif-soft text-lg leading-relaxed text-[color:var(--maroon)]">
          <p>
            No matter how many miles are between us, you've become one of the closest people in my life.
            It's funny how someone I've never met in person can feel so familiar. Thank me for always
            being there, no matter the distance heheh.
          </p>
          <p>
             I honestly didn't expect an online stranger to become one of the people I talk
             to the most... yet here you are, refusing to leave. Not that I'm complaining.
             (Maybe just a little.)
          </p>
          <p>
            Thank you for staying through the different time zones, late-night talks,
            and all the little moments we've shared. I hope this page reminds you how much you mean to
            me as a friend, and that you'll always have someone cheering you on from afar.
          </p>
        </div>
        <p className="mt-8 font-script text-3xl text-pink-500">— Yours, always 💌</p>
      </motion.div>
    </div>
  );
}

/* ---------------- View 5: Gatekeeper ---------------- */
function Gatekeeper() {
  const [unlocked, setUnlocked] = useState(false);
  const [value, setValue] = useState("");
  const [shake, setShake] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim().toLowerCase() === HER_NAME.toLowerCase()) {
      setUnlocked(true);
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  if (unlocked) return <FuturePlans />;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <motion.div
        animate={{ rotate: [0, -4, 4, -2, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <CatMascot />
      </motion.div>
      <h2 className="mt-4 font-serif-soft text-4xl text-[color:var(--maroon)]">
        One last surprise…
      </h2>
      <p className="mt-3 font-script text-2xl text-pink-500">
        Type your name to unlock it 🔒
      </p>

      <motion.form
        onSubmit={submit}
        animate={shake ? { x: [-8, 8, -6, 6, 0] } : {}}
        transition={{ duration: 0.4 }}
        className="mt-8 flex w-full max-w-sm items-center gap-2 rounded-full bg-white p-2 shadow-[0_15px_35px_-15px_rgba(220,120,150,0.5)]"
      >
        <Lock size={18} className="ml-3 text-pink-400" />
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Your name…"
          className="flex-1 bg-transparent px-2 py-2 text-[color:var(--maroon)] placeholder:text-pink-300 focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-full bg-pink-400 px-5 py-2 text-sm font-semibold text-white transition hover:bg-pink-500"
        >
          Unlock
        </button>
      </motion.form>
    </div>
  );
}

function FuturePlans() {
  const cards = [
    { front: "One day…", back: "The First Hug", emoji: "🤗" },
    { front: "You'll see…", back: "Ma dihh in you", emoji: "🍑" },
    { front: "Trust me…", back: "You'll get better", emoji: "😂" },
  ];
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <h2 className="font-serif-soft text-5xl text-[color:var(--maroon)]">
        Future Plans
      </h2>
      <p className="mt-3 font-script text-2xl text-pink-500">
        Click each card to see what's coming next
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-6">
        {cards.map((c, i) => (
          <FlipCard key={i} {...c} delay={i * 0.1} />
        ))}
      </div>
    </div>
  );
}

function FlipCard({ front, back, emoji, delay }: { front: string; back: string; emoji: string; delay: number }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="h-56 w-44 cursor-pointer"
      style={{ perspective: 1000 }}
      onClick={() => setFlipped((f) => !f)}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
        className="relative h-full w-full"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          className="absolute inset-0 flex items-center justify-center rounded-2xl bg-gradient-to-br from-pink-200 to-rose-300 px-4 text-center font-serif-soft text-xl text-[color:var(--maroon)] shadow-[0_15px_30px_-10px_rgba(220,120,150,0.5)]"
          style={{ backfaceVisibility: "hidden" }}
        >
          {front}
        </div>
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-2xl bg-gradient-to-br from-rose-400 to-pink-500 px-4 text-center font-serif-soft text-xl text-white shadow-[0_15px_30px_-10px_rgba(220,120,150,0.6)]"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <span className="text-4xl">{emoji}</span>
          {back}
        </div>
      </motion.div>
    </motion.div>
  );
}
