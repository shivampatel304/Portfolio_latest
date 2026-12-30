import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Drawing } from "./Crew";

// How each agent flies. `box` is where its body sits in the 100-wide drawing.
const FLIGHT = {
  Main: { box: [12, 8, 76, 140], gravity: -260, bounce: 0.6, spin: 25, drag: 0.5 }, // drifts up like a balloon
  Solver: { box: [2, 14, 96, 96], gravity: 1700, bounce: 0.88, spin: 220, drag: 0.05 }, // rubber ball
  Tester: { box: [6, 20, 88, 130], gravity: 2600, bounce: 0.42, spin: 120, drag: 0.2 }, // heavy block
  Reviewer: { box: [0, 12, 100, 100], gravity: 0, bounce: 1, spin: 520, drag: 0 }, // spinning disc
};
const AIR_TIME = 5; // seconds before heading home
const TRIP_HOME = 0.7;

// `seat` is the agent's resting drawing. `kick` is filled in so the seat can kick it again.
export default function Flyer({ name, seat, kick, onHome }) {
  const ref = useRef(null);
  const home = useRef(onHome);
  home.current = onHome;

  useEffect(() => {
    const f = FLIGHT[name];
    const el = ref.current;
    const at = () => {
      const r = seat.getBoundingClientRect();
      const k = r.width / 100;
      return { x: r.left + f.box[0] * k, y: r.top + f.box[1] * k, w: f.box[2] * k, h: f.box[3] * k };
    };
    const start = at();
    el.style.width = `${start.w}px`;
    el.style.height = `${start.h}px`;
    let { x, y } = start;
    let vx = 0, vy = 0, turn = 0, spin = 0, squash = 0, left = AIR_TIME, back = null;

    const launch = () => {
      const side = Math.random() < 0.5 ? -1 : 1;
      vx = side * (320 + Math.random() * 380);
      vy = -(750 + Math.random() * 450);
      spin = side * f.spin;
      left = Math.max(left, AIR_TIME * 0.7);
      back = null;
    };
    const goHome = () => { left = 0; };
    const onKey = (e) => { if (e.key === "Escape") goHome(); };
    kick.current = launch;
    launch();
    window.addEventListener("keydown", onKey);

    let frame;
    let before = performance.now();
    const tick = (now) => {
      const dt = Math.min((now - before) / 1000, 1 / 30);
      before = now;
      left -= dt;
      if (left > 0) {
        vy += f.gravity * dt;
        vx *= 1 - f.drag * dt;
        vy *= 1 - f.drag * dt;
        x += vx * dt;
        y += vy * dt;
        turn += spin * dt;
        const right = document.documentElement.clientWidth - start.w;
        const floor = window.innerHeight - start.h;
        if (x < 0 || x > right) { x = x < 0 ? 0 : right; vx *= -Math.max(f.bounce, 0.7); spin *= -1; }
        if (y < 0 || y > floor) {
          squash = Math.min(Math.abs(vy) / 2600, 0.3);
          y = y < 0 ? 0 : floor;
          vy *= -f.bounce;
          spin *= 0.8;
        }
      } else {
        back = back || { x, y, turn: ((turn + 180) % 360 + 360) % 360 - 180, t: 0 };
        back.t = Math.min(back.t + dt / TRIP_HOME, 1);
        const ease = back.t * back.t * (3 - 2 * back.t);
        const to = at();
        x = back.x + (to.x - back.x) * ease;
        y = back.y + (to.y - back.y) * ease;
        turn = back.turn * (1 - ease);
        if (back.t === 1) { home.current(); return; }
      }
      squash *= 1 - 9 * dt;
      const speed = Math.max(Math.hypot(vx, vy), 1);
      el.style.setProperty("--x", `${(vx / speed) * 5}px`);
      el.style.setProperty("--y", `${(vy / speed) * 5}px`);
      el.style.transform = `translate(${x}px, ${y}px) rotate(${turn}deg) scale(${1 + squash}, ${1 - squash})`;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKey);
      kick.current = null;
    };
  }, [name, seat, kick]);

  return createPortal(
    <div
      ref={ref} className={`flyer bot-look ${name.toLowerCase()}`} aria-hidden="true"
      onPointerDown={(e) => { e.preventDefault(); kick.current?.(); }}
    >
      <Drawing name={name} mood="happy" box={FLIGHT[name].box.join(" ")} />
    </div>,
    document.body
  );
}
