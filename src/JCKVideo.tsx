import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Easing,
} from "remotion";

// ── Colors ─────────────────────────────────────────────────────────────────
const BG = "#08080F";
const GOLD = "#C9A84C";
const LIGHT_GOLD = "#E8D08C";
const SILVER = "#C0C0CC";
const WHITE = "#F7F0E0";

// ── Fonts ──────────────────────────────────────────────────────────────────
const SERIF = "'Georgia', 'Times New Roman', serif";
const SANS = "'Helvetica Neue', 'Arial', sans-serif";

// ── Easing ─────────────────────────────────────────────────────────────────
const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);

// ── Animation helpers ──────────────────────────────────────────────────────
function fi(frame: number, start: number, duration = 20): number {
  return interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
}

function su(frame: number, start: number, distance = 30, duration = 20): number {
  return interpolate(frame, [start, start + duration], [distance, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
}

function sceneOpacity(frame: number, start: number, end: number, FADE = 30): number {
  if (frame < start || frame > end) return 0;
  const fadeIn = interpolate(frame, [start, start + FADE], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [end - FADE, end], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return Math.min(fadeIn, fadeOut);
}

// ── Reusable UI pieces ─────────────────────────────────────────────────────
function GoldBar({
  frame,
  startFrame,
  width = 400,
}: {
  frame: number;
  startFrame: number;
  width?: number;
}) {
  const w = interpolate(frame, [startFrame, startFrame + 30], [0, width], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  return (
    <div
      style={{
        width: w,
        height: 1,
        background: `linear-gradient(90deg, transparent 0%, ${GOLD} 30%, ${GOLD} 70%, transparent 100%)`,
        margin: "0 auto",
      }}
    />
  );
}

function DiamondRow() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: 80,
          height: 1,
          background: `linear-gradient(90deg, transparent, ${GOLD})`,
        }}
      />
      <svg width={8} height={8} viewBox="0 0 10 10">
        <polygon points="5,0 10,5 5,10 0,5" fill={GOLD} />
      </svg>
      <svg width={12} height={12} viewBox="0 0 10 10">
        <polygon points="5,0 10,5 5,10 0,5" fill={LIGHT_GOLD} />
      </svg>
      <svg width={8} height={8} viewBox="0 0 10 10">
        <polygon points="5,0 10,5 5,10 0,5" fill={GOLD} />
      </svg>
      <div
        style={{
          width: 80,
          height: 1,
          background: `linear-gradient(90deg, ${GOLD}, transparent)`,
        }}
      />
    </div>
  );
}

// ── Background (always visible) ────────────────────────────────────────────
function Background() {
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 130% 90% at 50% 20%, #14143A 0%, #0C0C22 40%, ${BG} 100%)`,
      }}
    >
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Corner ornaments */}
        {(
          [
            { x: 60, y: 60, sx: 1, sy: 1 },
            { x: 1860, y: 60, sx: -1, sy: 1 },
            { x: 60, y: 1020, sx: 1, sy: -1 },
            { x: 1860, y: 1020, sx: -1, sy: -1 },
          ] as const
        ).map((c, i) => (
          <g
            key={i}
            transform={`translate(${c.x}, ${c.y}) scale(${c.sx}, ${c.sy})`}
            stroke={GOLD}
            strokeWidth={1}
            fill="none"
            opacity={0.35}
          >
            <line x1={0} y1={0} x2={110} y2={0} />
            <line x1={0} y1={0} x2={0} y2={110} />
            <line x1={18} y1={18} x2={74} y2={18} />
            <line x1={18} y1={18} x2={18} y2={74} />
            <polygon
              points="9,0 18,9 9,18 0,9"
              fill={GOLD}
              opacity={0.5}
              stroke="none"
            />
          </g>
        ))}
        {/* Hairline crosshairs at exact center */}
        <line
          x1={0}
          y1={540}
          x2={1920}
          y2={540}
          stroke={GOLD}
          strokeWidth={0.4}
          opacity={0.06}
        />
        <line
          x1={960}
          y1={0}
          x2={960}
          y2={1080}
          stroke={GOLD}
          strokeWidth={0.4}
          opacity={0.06}
        />
      </svg>
    </AbsoluteFill>
  );
}

// ── Scene 1: Brand Intro ───────────────────────────────────────────────────
function IntroScene({ lf }: { lf: number }) {
  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          fontSize: 17,
          letterSpacing: 10,
          color: GOLD,
          textTransform: "uppercase",
          fontFamily: SANS,
          fontWeight: 300,
          opacity: fi(lf, 10, 25),
          transform: `translateY(${su(lf, 10, 20, 25)}px)`,
          marginBottom: 14,
        }}
      >
        Silver Palace Inc.
      </div>

      <div
        style={{
          fontSize: 112,
          fontWeight: 700,
          color: WHITE,
          fontFamily: SERIF,
          lineHeight: 1,
          letterSpacing: -2,
          opacity: fi(lf, 30, 30),
          transform: `translateY(${su(lf, 30, 40, 30)}px)`,
        }}
      >
        Jewelers
      </div>

      <div style={{ margin: "24px 0", opacity: fi(lf, 70, 20) }}>
        <GoldBar frame={lf} startFrame={70} width={380} />
      </div>

      <div
        style={{
          fontSize: 19,
          letterSpacing: 5,
          color: SILVER,
          textTransform: "uppercase",
          fontFamily: SANS,
          fontWeight: 300,
          opacity: fi(lf, 90, 25) * 0.75,
          transform: `translateY(${su(lf, 90, 15, 25)}px)`,
        }}
      >
        Crafting Elegance Since Day One
      </div>
    </AbsoluteFill>
  );
}

// ── Scene 2: JCK Announcement ──────────────────────────────────────────────
function AnnouncementScene({ lf }: { lf: number }) {
  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontSize: 28,
            letterSpacing: 6,
            color: GOLD,
            textTransform: "uppercase",
            fontFamily: SANS,
            fontWeight: 300,
            opacity: fi(lf, 0, 20),
            transform: `translateY(${su(lf, 0, 20, 20)}px)`,
            marginBottom: 10,
          }}
        >
          We're Going to
        </div>

        <div
          style={{
            fontSize: 160,
            fontWeight: 900,
            color: WHITE,
            fontFamily: SERIF,
            lineHeight: 0.88,
            letterSpacing: 8,
            opacity: fi(lf, 20, 30),
            transform: `translateY(${su(lf, 20, 50, 30)}px)`,
          }}
        >
          JCK
        </div>

        <div
          style={{
            fontSize: 52,
            fontWeight: 300,
            color: LIGHT_GOLD,
            fontFamily: SANS,
            letterSpacing: 14,
            textTransform: "uppercase",
            opacity: fi(lf, 50, 25),
            transform: `translateY(${su(lf, 50, 30, 25)}px)`,
          }}
        >
          Las Vegas
        </div>

        <div
          style={{
            fontSize: 130,
            fontWeight: 700,
            color: GOLD,
            fontFamily: SERIF,
            lineHeight: 1,
            letterSpacing: -4,
            opacity: fi(lf, 75, 30),
            transform: `translateY(${su(lf, 75, 40, 30)}px)`,
            textShadow: `0 0 80px rgba(201,168,76,0.45)`,
          }}
        >
          2026
        </div>

        <div style={{ marginTop: 20, opacity: fi(lf, 110, 20) }}>
          <DiamondRow />
        </div>

        <div
          style={{
            fontSize: 20,
            color: WHITE,
            fontFamily: SANS,
            fontWeight: 300,
            letterSpacing: 3,
            opacity: fi(lf, 130, 20) * 0.65,
            transform: `translateY(${su(lf, 130, 12, 20)}px)`,
            marginTop: 14,
          }}
        >
          The World's Premier Jewelry &amp; Gemstone Show
        </div>
      </div>
    </AbsoluteFill>
  );
}

// ── Scene 3: Event Details ─────────────────────────────────────────────────
function DetailsScene({ lf }: { lf: number }) {
  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontSize: 17,
            letterSpacing: 8,
            color: GOLD,
            textTransform: "uppercase",
            fontFamily: SANS,
            fontWeight: 300,
            opacity: fi(lf, 0, 20),
            marginBottom: 30,
          }}
        >
          Mark Your Calendar
        </div>

        <div
          style={{
            fontSize: 82,
            fontWeight: 700,
            color: WHITE,
            fontFamily: SERIF,
            lineHeight: 1.1,
            letterSpacing: -1,
            opacity: fi(lf, 20, 30),
            transform: `translateY(${su(lf, 20, 40, 30)}px)`,
          }}
        >
          May 29 – June 1, 2026
        </div>

        <div style={{ margin: "28px 0", opacity: fi(lf, 60, 20) }}>
          <GoldBar frame={lf} startFrame={60} width={520} />
        </div>

        <div
          style={{
            fontSize: 36,
            fontWeight: 300,
            color: LIGHT_GOLD,
            fontFamily: SANS,
            letterSpacing: 2,
            opacity: fi(lf, 80, 25),
            transform: `translateY(${su(lf, 80, 25, 25)}px)`,
          }}
        >
          The Venetian Expo
        </div>

        <div
          style={{
            fontSize: 22,
            fontWeight: 300,
            color: WHITE,
            fontFamily: SANS,
            letterSpacing: 5,
            textTransform: "uppercase",
            opacity: fi(lf, 110, 20) * 0.6,
            transform: `translateY(${su(lf, 110, 15, 20)}px)`,
            marginTop: 8,
          }}
        >
          Las Vegas, Nevada
        </div>
      </div>
    </AbsoluteFill>
  );
}

// ── Scene 4: Customer Welcome ──────────────────────────────────────────────
function WelcomeScene({ lf }: { lf: number }) {
  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ textAlign: "center", maxWidth: 1300 }}>
        <div
          style={{
            fontSize: 17,
            letterSpacing: 8,
            color: GOLD,
            textTransform: "uppercase",
            fontFamily: SANS,
            fontWeight: 300,
            opacity: fi(lf, 0, 20),
            marginBottom: 24,
          }}
        >
          To Our Valued Customers
        </div>

        <div
          style={{
            fontSize: 92,
            fontWeight: 700,
            color: WHITE,
            fontFamily: SERIF,
            lineHeight: 1.05,
            letterSpacing: -2,
            opacity: fi(lf, 20, 30),
            transform: `translateY(${su(lf, 20, 40, 30)}px)`,
          }}
        >
          We'd Love to
        </div>
        <div
          style={{
            fontSize: 92,
            fontWeight: 700,
            color: GOLD,
            fontFamily: SERIF,
            lineHeight: 1.05,
            letterSpacing: -2,
            opacity: fi(lf, 35, 30),
            transform: `translateY(${su(lf, 35, 40, 30)}px)`,
          }}
        >
          Meet You
        </div>

        <div style={{ margin: "28px 0", opacity: fi(lf, 70, 20) }}>
          <GoldBar frame={lf} startFrame={70} width={440} />
        </div>

        <div
          style={{
            fontSize: 27,
            color: WHITE,
            fontFamily: SANS,
            fontWeight: 300,
            lineHeight: 1.7,
            opacity: fi(lf, 90, 25) * 0.8,
            transform: `translateY(${su(lf, 90, 20, 25)}px)`,
          }}
        >
          Come visit us at JCK Las Vegas and discover our latest collections.
          <br />
          We look forward to connecting with you in Las Vegas!
        </div>
      </div>
    </AbsoluteFill>
  );
}

// ── Scene 5: Outro / CTA ───────────────────────────────────────────────────
function OutroScene({ lf }: { lf: number }) {
  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontSize: 16,
            letterSpacing: 10,
            color: GOLD,
            textTransform: "uppercase",
            fontFamily: SANS,
            fontWeight: 300,
            opacity: fi(lf, 0, 20),
            marginBottom: 10,
          }}
        >
          Silver Palace Inc.
        </div>

        <div
          style={{
            fontSize: 68,
            fontWeight: 700,
            color: WHITE,
            fontFamily: SERIF,
            lineHeight: 1,
            opacity: fi(lf, 15, 25),
            transform: `translateY(${su(lf, 15, 30, 25)}px)`,
          }}
        >
          See You at JCK!
        </div>

        <div style={{ marginTop: 22, marginBottom: 22, opacity: fi(lf, 45, 20) }}>
          <DiamondRow />
        </div>

        <div
          style={{
            fontSize: 19,
            color: WHITE,
            fontFamily: SANS,
            fontWeight: 300,
            letterSpacing: 2,
            lineHeight: 2.2,
            opacity: fi(lf, 60, 20) * 0.7,
          }}
        >
          info@silverpalaceinc.com
          <br />
          <span style={{ color: LIGHT_GOLD }}>silverpalaceinc.com</span>
        </div>
      </div>
    </AbsoluteFill>
  );
}

// ── Main Composition ───────────────────────────────────────────────────────
const FPS = 30;
const s = (sec: number) => Math.round(sec * FPS);

// [startFrame, endFrame] for each scene — 1-second crossfade overlap
const INTRO: [number, number] = [s(0), s(9)];       // 0  – 270
const ANNOUNCE: [number, number] = [s(8), s(17)];   // 240 – 510
const DETAILS: [number, number] = [s(16), s(23)];   // 480 – 690
const WELCOME: [number, number] = [s(22), s(28)];   // 660 – 840
const OUTRO: [number, number] = [s(27), s(30)];     // 810 – 900

export function JCKVideo() {
  const frame = useCurrentFrame();

  const introOp = sceneOpacity(frame, INTRO[0], INTRO[1]);
  const announceOp = sceneOpacity(frame, ANNOUNCE[0], ANNOUNCE[1]);
  const detailsOp = sceneOpacity(frame, DETAILS[0], DETAILS[1]);
  const welcomeOp = sceneOpacity(frame, WELCOME[0], WELCOME[1]);
  const outroOp = sceneOpacity(frame, OUTRO[0], OUTRO[1], 20);

  return (
    <AbsoluteFill>
      <Background />

      {introOp > 0 && (
        <AbsoluteFill style={{ opacity: introOp }}>
          <IntroScene lf={frame - INTRO[0]} />
        </AbsoluteFill>
      )}

      {announceOp > 0 && (
        <AbsoluteFill style={{ opacity: announceOp }}>
          <AnnouncementScene lf={frame - ANNOUNCE[0]} />
        </AbsoluteFill>
      )}

      {detailsOp > 0 && (
        <AbsoluteFill style={{ opacity: detailsOp }}>
          <DetailsScene lf={frame - DETAILS[0]} />
        </AbsoluteFill>
      )}

      {welcomeOp > 0 && (
        <AbsoluteFill style={{ opacity: welcomeOp }}>
          <WelcomeScene lf={frame - WELCOME[0]} />
        </AbsoluteFill>
      )}

      {outroOp > 0 && (
        <AbsoluteFill style={{ opacity: outroOp }}>
          <OutroScene lf={frame - OUTRO[0]} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
}
