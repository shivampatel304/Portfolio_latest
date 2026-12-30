import { useEffect, useRef, useState } from "react";
import Flyer from "./Flyer";
import { reducedMotion } from "./motion";

// The four agents in the harness, drawn as characters. Their eyes follow the pointer.
const BODIES = {
  Main: <rect x="12" y="8" width="76" height="140" rx="38" />,
  Solver: <circle cx="50" cy="62" r="48" />,
  Tester: <rect x="6" y="20" width="88" height="130" rx="16" />,
  Reviewer: <rect x="14" y="26" width="72" height="72" rx="14" transform="rotate(45 50 62)" />,
};
const MOUTHS = {
  calm: "M42 82 H58",
  happy: "M38 78 Q50 94 62 78",
  sad: "M40 87 Q50 77 60 87",
};

export function Drawing({ name, mood, box = "0 0 100 130", ...rest }) {
  return (
    <svg viewBox={box} {...rest}>
      <g className="body">{BODIES[name]}</g>
      <g className="eyes">
        <circle cx="34" cy="56" r="12" /><circle cx="66" cy="56" r="12" />
        <g className="pupils"><circle cx="34" cy="56" r="6" /><circle cx="66" cy="56" r="6" /></g>
      </g>
      {name === "Reviewer" && (
        <path className="glasses" d="M18 56a16 16 0 1 0 32 0a16 16 0 1 0 -32 0M50 56a16 16 0 1 0 32 0a16 16 0 1 0 -32 0" />
      )}
      <path className="mouth" d={MOUTHS[mood]} />
    </svg>
  );
}

// Click to send an agent flying. It comes back to its seat on its own.
function Bot({ name, on, mood, delay }) {
  const seat = useRef(null);
  const kick = useRef(null);
  const [flying, setFlying] = useState(false);
  const [smile, setSmile] = useState(false);

  useEffect(() => {
    if (!smile) return;
    const id = setTimeout(() => setSmile(false), 1200);
    return () => clearTimeout(id);
  }, [smile]);

  const play = () => {
    if (reducedMotion()) setSmile(true);
    else if (flying) kick.current?.();
    else setFlying(true);
  };

  return (
    <>
      <button
        type="button" onClick={play} aria-label={`Send ${name} flying`}
        className={`bot bot-look ${name.toLowerCase()} ${on || smile ? "on" : ""} ${mood} ${flying ? "away" : ""}`}
        style={{ "--d": `${delay}ms` }}
      >
        <Drawing name={name} mood={smile ? "happy" : mood} ref={seat} aria-hidden="true" />
      </button>
      {flying && <Flyer name={name} seat={seat.current} kick={kick} onHome={() => setFlying(false)} />}
    </>
  );
}

export default function Crew({ active = [], mood = "calm", className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    let frame = 0;
    const look = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        ref.current?.querySelectorAll(".bot").forEach((bot) => {
          const r = bot.getBoundingClientRect();
          const x = e.clientX - (r.left + r.width / 2);
          const y = e.clientY - (r.top + r.height * 0.43);
          const far = Math.max(Math.hypot(x, y), 1);
          const reach = Math.min(far / 20, 5.5);
          bot.style.setProperty("--x", `${(x / far) * reach}px`);
          bot.style.setProperty("--y", `${(y / far) * reach}px`);
        });
      });
    };
    window.addEventListener("pointermove", look, { passive: true });
    window.addEventListener("pointerdown", look, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", look);
      window.removeEventListener("pointerdown", look);
    };
  }, []);

  return (
    <div className={`crew ${className}`} ref={ref} role="group" aria-label="The four agents">
      {Object.keys(BODIES).map((n, i) => (
        <Bot key={n} name={n} on={active.includes(n)} mood={mood} delay={i * 110} />
      ))}
    </div>
  );
}
