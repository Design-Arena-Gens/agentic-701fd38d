import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpengraphImage() {
  const { width, height } = size;

  return new ImageResponse(
    (
      <div
        style={{
          width,
          height,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: 40,
          background:
            "radial-gradient(circle at 20% 20%, #2b2dff 0%, #111027 35%, #06050f 70%)",
          color: "white",
          fontFamily: "Geist, sans-serif",
        }}
      >
        <div
          style={{
            width: 280,
            height: 280,
            position: "relative",
            transform: "rotate(12deg)",
            display: "flex",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 32,
              background:
                "linear-gradient(140deg, rgba(58,255,212,0.85) 0%, rgba(255,77,196,0.8) 48%, rgba(98,111,255,0.9) 100%)",
              filter: "blur(18px)",
              opacity: 0.9,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 30,
              borderRadius: "32% 68% 60% 40% / 38% 46% 54% 62%",
              background:
                "linear-gradient(135deg, rgba(89,255,236,0.9), rgba(184,116,255,0.9))",
              boxShadow:
                "0 25px 45px rgba(64, 92, 255, 0.35), inset 0 6px 22px rgba(255,255,255,0.35)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "10%",
              width: 160,
              height: 160,
              transform: "translateX(-50%) rotate(-12deg)",
              borderRadius: "30%",
              background:
                "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.8), rgba(76,132,255,0.05))",
              border: "1px solid rgba(255,255,255,0.2)",
            }}
          />
        </div>
        <div
          style={{
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <span
            style={{
              fontSize: 24,
              letterSpacing: "0.4em",
              textTransform: "uppercase",
              opacity: 0.65,
            }}
          >
            NovaSynth
          </span>
          <span
            style={{
              fontSize: 60,
              fontWeight: 700,
              letterSpacing: -1,
            }}
          >
            Digital Trend Scout
          </span>
          <span
            style={{
              fontSize: 24,
              opacity: 0.7,
              maxWidth: 640,
            }}
          >
            Igniting creator imagination with neon precision, music insight, and
            future-forward storytelling.
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
