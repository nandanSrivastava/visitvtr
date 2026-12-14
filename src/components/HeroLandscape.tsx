import { canopy, glints, grass, ridge } from "@/lib/landscape";
import styles from "./Hero.module.css";

// Generated once at module load. Deterministic, so the server and browser output match.
const FAR = ridge({ seed: 3, base: 566, amp: 44, waves: 1.4, step: 30 });
const MID = ridge({ seed: 11, base: 622, amp: 22, waves: 2.2 });
const SAL = canopy({ seed: 7, base: 676, minH: 16, maxH: 44, minW: 24, maxW: 62 });
const BANK = ridge({ seed: 21, base: 828, amp: 12, waves: 3.1, step: 20 });
const BLADES = grass({ seed: 5, count: 110, baseY: 872, minH: 50, maxH: 230 });
const GLINTS = glints({ seed: 9, count: 28, cx: 1120, spread: 240, yFrom: 700, yTo: 800 });

/**
 * Terai dawn: Someshwar hills, sal forest, the Gandak and kans grass,
 * with the sun rising behind the hills. Decorative, so hidden from screen readers.
 */
export function HeroLandscape() {
  return (
    <svg
      className={styles.landscape}
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMaxYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f1f17" />
          <stop offset="0.36" stopColor="#1a3426" />
          <stop offset="0.53" stopColor="#4a5737" />
          <stop offset="0.62" stopColor="#b8924a" />
          <stop offset="0.7" stopColor="#efd28a" />
        </linearGradient>
        <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#f8e3a6" stopOpacity="0.9" />
          <stop offset="0.35" stopColor="#efc96f" stopOpacity="0.35" />
          <stop offset="1" stopColor="#efc96f" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="mist" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#f3f6f1" stopOpacity="0.55" />
          <stop offset="1" stopColor="#f3f6f1" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="river" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9c398" />
          <stop offset="0.25" stopColor="#8fb3ae" />
          <stop offset="1" stopColor="#3b5d59" />
        </linearGradient>
      </defs>

      <rect width="1440" height="900" fill="url(#sky)" />

      <g className={styles.sun}>
        <circle cx="1120" cy="560" r="300" fill="url(#glow)" />
        <circle cx="1120" cy="560" r="62" fill="#f9e2a2" />
      </g>

      <path className={styles.far} d={FAR} fill="#6f8d7c" />
      <g className={styles.mist}>
        <ellipse cx="420" cy="602" rx="520" ry="34" fill="url(#mist)" />
        <ellipse cx="1180" cy="612" rx="460" ry="28" fill="url(#mist)" />
      </g>
      <path className={styles.mid} d={MID} fill="#41614c" />
      <path className={styles.sal} d={SAL} fill="#1d3728" />

      <g className={styles.river}>
        <rect x="0" y="684" width="1440" height="216" fill="url(#river)" />
        <g stroke="#fbe7ad" strokeLinecap="round" strokeWidth="2.5">
          {GLINTS.map((g, i) => (
            <line key={i} x1={g.x1} x2={g.x2} y1={g.y} y2={g.y} strokeOpacity={g.o} />
          ))}
        </g>
      </g>

      <g className={styles.bank}>
        <path d={BANK} fill="#0f1f17" />
        <g fill="none" strokeLinecap="round">
          {BLADES.map((b, i) => (
            <g key={i}>
              <path d={b.d} stroke={b.tone > 0.62 ? "#a07b2a" : "#16291f"} strokeWidth={b.tone > 0.62 ? 2 : 2.6} />
              {b.plume ? <path d={b.plume} stroke="#e8e1c6" strokeOpacity="0.75" strokeWidth="4" /> : null}
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}
