import React, {useMemo} from "react";
import {
  AbsoluteFill,
  Composition,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Track,
} from "remotion";

export type HeroPortraitProps = {
  firstName: string;
  lastName: string;
  eyebrow: string;
  roleLine: string;
  tagline: string;
  statusText: string;
  accentPine: string;
  accentAmber: string;
  bgColor: string;
  textColor: string;
  mutedColor: string;
};

const DEFAULT_PROPS: HeroPortraitProps = {
  firstName: "HARSHAL",
  lastName: "ROKDE",
  eyebrow: "01 / B.TECH CSE · NAGPUR, IN",
  roleLine: "CYBERSECURITY  ·  FULL-STACK  ·  CLOUD",
  tagline: "Precision. Speed. Security-first.",
  statusText: "OPEN FOR INTERNSHIPS",
  accentPine: "#5E8B7E",
  accentAmber: "#C8A26A",
  bgColor: "#111312",
  textColor: "#EFECE6",
  mutedColor: "#A3A096",
};

type Particle = {
  id: number;
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftX: number;
  opacity: number;
  colorType: "pine" | "amber" | "bone";
};

const pseudoRandom = (seed: number) => {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

export const MyComposition: React.FC = () => {
  return (
    <Composition
      id="HarshalHero"
      component={HarshalHeroVideo}
      durationInFrames={240}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={DEFAULT_PROPS}
    />
  );
};

export const HarshalHeroVideo: React.FC<HeroPortraitProps> = ({
  firstName,
  lastName,
  eyebrow,
  roleLine,
  tagline,
  statusText,
  accentPine,
  accentAmber,
  bgColor,
  textColor,
  mutedColor,
}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames, width, height} = useVideoConfig();

  const particles = useMemo<Particle[]>(() => {
    return Array.from({length: 34}, (_, i) => {
      const r = (offset: number) => pseudoRandom(i * 13 + offset);
      const colorRoll = r(6);
      return {
        id: i,
        x: r(1) * 100,
        y: r(2) * 100,
        size: 2 + r(3) * 4.5,
        speedY: 0.018 + r(4) * 0.04,
        driftX: (r(5) - 0.5) * 1.4,
        opacity: 0.14 + r(7) * 0.34,
        colorType:
          colorRoll > 0.72 ? "amber" : colorRoll > 0.32 ? "pine" : "bone",
      };
    });
  }, []);

  // Gentle master fade-in and clean end settle
  const masterOpacity = interpolate(
    frame,
    [0, 14, durationInFrames - 18, durationInFrames],
    [0, 1, 1, 0.92],
    {extrapolateLeft: "clamp", extrapolateRight: "clamp"}
  );

  // Subtle Ken Burns push-in on Harshal's portrait
  const imageScale = interpolate(frame, [0, durationInFrames], [1.02, 1.09], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: "clamp",
  });
  const imageTranslateX = interpolate(frame, [0, durationInFrames], [14, -10], {
    easing: Easing.inOut(Easing.sin),
    extrapolateRight: "clamp",
  });

  // Animated background glow drift
  const glowDriftX = Math.sin(frame / 45) * 40;
  const glowDriftY = Math.cos(frame / 55) * 28;

  // Grid slow scroll
  const gridOffset = (frame * 0.45) % 80;

  // Horizontal scanning beam
  const scanY = interpolate(frame % 150, [0, 150], [-10, 110]);

  // Typographic choreography
  const eyebrowProgress = spring({
    frame: frame - 10,
    fps,
    config: {damping: 20, stiffness: 110},
  });

  const lineExpand = interpolate(frame, [10, 44], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const firstNameY = interpolate(frame, [18, 52], [115, 0], {
    easing: Easing.out(Easing.exp),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lastNameY = interpolate(frame, [28, 64], [115, 0], {
    easing: Easing.out(Easing.exp),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const roleOpacity = interpolate(frame, [52, 78], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const roleY = interpolate(frame, [52, 78], [18, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const taglineOpacity = interpolate(frame, [82, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const badge1 = spring({
    frame: frame - 70,
    fps,
    config: {damping: 16, stiffness: 120},
  });
  const badge2 = spring({
    frame: frame - 82,
    fps,
    config: {damping: 16, stiffness: 120},
  });
  const badge3 = spring({
    frame: frame - 94,
    fps,
    config: {damping: 16, stiffness: 120},
  });

  // Live dot pulse
  const pulseScale = 1 + Math.sin(frame / 7) * 0.25;
  const pulseOpacity = 0.55 + Math.sin(frame / 7) * 0.35;

  // Progress bar across bottom
  const timelineProgress = frame / (durationInFrames - 1);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgColor,
        overflow: "hidden",
        fontFamily:
          "'Plus Jakarta Sans', 'Inter', 'Segoe UI', system-ui, sans-serif",
        opacity: masterOpacity,
      }}
    >
      {/* 1. Background Portrait with smooth Ken Burns motion */}
      <AbsoluteFill
        style={{
          transform: `scale(${imageScale}) translateX(${imageTranslateX}px)`,
          transformOrigin: "72% 38%",
        }}
      >
        <Track name="harshal-portrait.jpg">
          <Img
            src={staticFile("harshal-portrait.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center center",
              filter: "contrast(1.06) brightness(0.96) saturate(0.94)"
            }}
            durationInFrames={109}
          />
          <Img
            src={staticFile("harshal-portrait.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center center",
              filter: "contrast(1.06) brightness(0.96) saturate(0.94)"
            }}
            from={109}
            trimBefore={109}
          />
        </Track>
      </AbsoluteFill>

      {/* 2. Subtle animated architectural grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(rgba(239, 236, 230, 0.045) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(239, 236, 230, 0.045) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
          backgroundPosition: `${gridOffset}px ${gridOffset * 0.5}px`,
          maskImage:
            "linear-gradient(90deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0.08) 100%)",
          WebkitMaskImage:
            "linear-gradient(90deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0.08) 100%)",
        }}
      />

      {/* 3. Ambient Elemental Pine & Amber Glows */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${22 + glowDriftX * 0.05}% ${
            35 + glowDriftY * 0.06
          }%, ${accentPine}38 0%, transparent 48%),
          radial-gradient(circle at ${78 - glowDriftX * 0.04}% ${
            72 - glowDriftY * 0.05
          }%, ${accentAmber}22 0%, transparent 42%)`,
          mixBlendMode: "screen",
        }}
      />

      {/* 4. Floating Animated Particles */}
      <AbsoluteFill style={{pointerEvents: "none"}}>
        {particles.map((p) => {
          const yPos = ((p.y - frame * p.speedY) % 100 + 100) % 100;
          const xPos = p.x + Math.sin((frame + p.id * 17) / 38) * p.driftX;
          const fill =
            p.colorType === "amber"
              ? accentAmber
              : p.colorType === "pine"
                ? accentPine
                : textColor;
          return (
            <div
              key={p.id}
              style={{
                position: "absolute",
                left: `${xPos}%`,
                top: `${yPos}%`,
                width: p.size,
                height: p.size,
                borderRadius: 999,
                backgroundColor: fill,
                opacity: p.opacity * (0.65 + 0.35 * Math.sin(frame / 18 + p.id)),
                boxShadow: `0 0 ${p.size * 3}px ${fill}`,
              }}
            />
          );
        })}
      </AbsoluteFill>

      {/* 5. Soft Editorial Gradient Mask for Left-Side Legibility */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(95deg, ${bgColor}F2 0%, ${bgColor}D6 38%, ${bgColor}55 62%, transparent 86%),
                       linear-gradient(180deg, ${bgColor}70 0%, transparent 18%, transparent 78%, ${bgColor}BF 100%)`,
        }}
      />

      {/* 6. Subtle Scanning Beam */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: `${scanY}%`,
          height: 2,
          background: `linear-gradient(90deg, transparent 0%, ${accentPine}55 30%, ${accentAmber}44 65%, transparent 100%)`,
          boxShadow: `0 0 24px ${accentPine}44`,
          opacity: 0.45,
        }}
      />

      {/* 7. Corner Reticle Brackets */}
      <CornerBrackets color={mutedColor} accent={accentPine} />

      {/* 8. Top Status Pill */}
      <div
        style={{
          position: "absolute",
          top: 56,
          right: 72,
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "10px 20px",
          borderRadius: 999,
          border: "1px solid rgba(239, 236, 230, 0.16)",
          backgroundColor: "rgba(17, 19, 18, 0.65)",
          backdropFilter: "blur(8px)",
          opacity: eyebrowProgress,
          transform: `translateY(${(1 - eyebrowProgress) * -14}px)`,
        }}
      >
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: 999,
            backgroundColor: accentPine,
            transform: `scale(${pulseScale})`,
            opacity: pulseOpacity,
            boxShadow: `0 0 12px ${accentPine}`,
          }}
        />
        <span
          style={{
            color: textColor,
            fontSize: 15,
            fontWeight: 600,
            letterSpacing: "0.14em",
            fontFamily: "'JetBrains Mono', 'Consolas', monospace",
          }}
        >
          {statusText}
        </span>
      </div>

      {/* 9. Main Hero Typography Column (Left Negative Space) */}
      <div
        style={{
          position: "absolute",
          left: 112,
          top: 0,
          bottom: 0,
          width: width * 0.54,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {/* Eyebrow */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 24,
            opacity: eyebrowProgress,
            transform: `translateY(${(1 - eyebrowProgress) * 14}px)`,
          }}
        >
          <div
            style={{
              width: 48 * lineExpand,
              height: 2,
              backgroundColor: accentAmber,
            }}
          />
          <span
            style={{
              color: accentAmber,
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: "0.2em",
              fontFamily: "'JetBrains Mono', 'Consolas', monospace",
            }}
          >
            {eyebrow}
          </span>
        </div>

        {/* Display Name Masked Reveal */}
        <div style={{overflow: "hidden", lineHeight: 0.94}}>
          <div
            style={{
              fontSize: 138,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              color: textColor,
              transform: `translateY(${firstNameY}%)`,
            }}
          >
            {firstName}
          </div>
        </div>
        <div style={{overflow: "hidden", lineHeight: 0.94, marginBottom: 28}}>
          <div
            style={{
              fontSize: 138,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              color: textColor,
              transform: `translateY(${lastNameY}%)`,
            }}
          >
            {lastName}
            <span style={{color: accentPine}}>.</span>
          </div>
        </div>

        {/* Role Track */}
        <div
          style={{
            opacity: roleOpacity,
            transform: `translateY(${roleY}px)`,
            fontSize: 22,
            fontWeight: 600,
            letterSpacing: "0.18em",
            color: accentPine,
            fontFamily: "'JetBrains Mono', 'Consolas', monospace",
            marginBottom: 22,
          }}
        >
          {roleLine}
        </div>

        {/* Expanding Rule */}
        <div
          style={{
            width: 560 * lineExpand,
            height: 1,
            background: `linear-gradient(90deg, ${accentPine} 0%, rgba(239,236,230,0.22) 60%, transparent 100%)`,
            marginBottom: 32,
          }}
        />

        {/* Quick-Scan Metric Pills */}
        <div style={{display: "flex", gap: 18, marginBottom: 34}}>
          <MetricPill
            value="98.67%"
            label="ETHICAL HACKING"
            progress={badge1}
            accent={accentAmber}
            textColor={textColor}
            mutedColor={mutedColor}
          />
          <MetricPill
            value="2ND"
            label="HYPERTHON 2026"
            progress={badge2}
            accent={accentPine}
            textColor={textColor}
            mutedColor={mutedColor}
          />
          <MetricPill
            value="16+"
            label="VERIFIED CERTS"
            progress={badge3}
            accent={textColor}
            textColor={textColor}
            mutedColor={mutedColor}
          />
        </div>

        {/* Tagline Quote */}
        <div
          style={{
            opacity: taglineOpacity,
            fontSize: 24,
            fontStyle: "italic",
            color: mutedColor,
            letterSpacing: "0.02em",
          }}
        >
          &ldquo;{tagline}&rdquo;
        </div>
      </div>

      {/* 10. Bottom Timeline Progress Bar */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 4,
          backgroundColor: "rgba(239,236,230,0.08)",
        }}
      >
        <div
          style={{
            width: `${timelineProgress * 100}%`,
            height: "100%",
            background: `linear-gradient(90deg, ${accentPine} 0%, ${accentAmber} 100%)`,
          }}
        />
      </div>

      {/* subtle frame counter bottom-right */}
      <div
        style={{
          position: "absolute",
          right: 72,
          bottom: 44,
          color: mutedColor,
          fontSize: 15,
          letterSpacing: "0.14em",
          fontFamily: "'JetBrains Mono', 'Consolas', monospace",
          opacity: 0.72,
        }}
      >
        {String(Math.floor(frame / fps)).padStart(2, "0")}:
        {String(frame % fps).padStart(2, "0")} / {Math.floor(height)}P
      </div>
    </AbsoluteFill>
  );
};

const MetricPill: React.FC<{
  value: string;
  label: string;
  progress: number;
  accent: string;
  textColor: string;
  mutedColor: string;
}> = ({value, label, progress, accent, textColor, mutedColor}) => {
  return (
    <div
      style={{
        padding: "14px 22px",
        borderRadius: 14,
        border: "1px solid rgba(239, 236, 230, 0.14)",
        backgroundColor: "rgba(27, 31, 29, 0.72)",
        backdropFilter: "blur(6px)",
        opacity: progress,
        transform: `translateY(${(1 - progress) * 20}px) scale(${0.96 + 0.04 * progress})`,
      }}
    >
      <div
        style={{
          fontSize: 28,
          fontWeight: 800,
          color: accent === textColor ? textColor : accent,
          letterSpacing: "-0.02em",
          lineHeight: 1.05,
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: "0.14em",
          color: mutedColor,
          marginTop: 4,
          fontFamily: "'JetBrains Mono', 'Consolas', monospace",
        }}
      >
        {label}
      </div>
    </div>
  );
};

const CornerBrackets: React.FC<{color: string; accent: string}> = ({
  color,
  accent,
}) => {
  const size = 26;
  const stroke = 2;
  const inset = 36;
  return (
    <>
      <div
        style={{
          position: "absolute",
          top: inset,
          left: inset,
          width: size,
          height: size,
          borderTop: `${stroke}px solid ${accent}`,
          borderLeft: `${stroke}px solid ${accent}`,
          opacity: 0.7,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: inset,
          left: inset,
          width: size,
          height: size,
          borderBottom: `${stroke}px solid ${color}`,
          borderLeft: `${stroke}px solid ${color}`,
          opacity: 0.45,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: inset,
          right: inset,
          width: size,
          height: size,
          borderBottom: `${stroke}px solid ${accent}`,
          borderRight: `${stroke}px solid ${accent}`,
          opacity: 0.7,
        }}
      />
    </>
  );
};
