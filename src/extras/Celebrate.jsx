import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

const EMOJIS = ["🌻", "💗", "✨", "🌸", "🎉", "🦋", "⭐"];

/* Small emoji confetti burst. Mount it when something is completed; it removes itself. */
export function Celebrate({ count = 28 }) {
  const [alive, setAlive] = useState(true);
  const bits = useMemo(() => Array.from({ length: count }, (_, i) => ({
    id: i,
    emoji: EMOJIS[i % EMOJIS.length],
    x: (Math.random() - 0.5) * (window.innerWidth > 700 ? 900 : 380),
    y: -(160 + Math.random() * 380),
    rotate: (Math.random() - 0.5) * 540,
    size: 18 + Math.random() * 18,
    duration: 1.6 + Math.random() * 1.2
  })), [count]);
  useEffect(() => { const t = setTimeout(() => setAlive(false), 3200); return () => clearTimeout(t); }, []);
  if (!alive) return null;
  return <div className="celebrate" aria-hidden="true">
    {bits.map(b => <motion.span key={b.id} className="celebrate-bit" style={{ fontSize: b.size }}
      initial={{ x: 0, y: 0, opacity: 1, scale: 0.4, rotate: 0 }}
      animate={{ x: b.x, y: [0, b.y, b.y + 260], opacity: [1, 1, 0], scale: 1.1, rotate: b.rotate }}
      transition={{ duration: b.duration, ease: "easeOut" }}>{b.emoji}</motion.span>)}
  </div>;
}
