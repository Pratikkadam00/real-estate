import { ImageResponse } from "next/og";

export const alt = "Veloriq | Real Estate Revenue Operations";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#050505",
          backgroundImage:
            "radial-gradient(880px 520px at 0% 0%, rgba(0,87,255,0.28), transparent 60%), radial-gradient(720px 420px at 100% 100%, rgba(255,255,255,0.07), transparent 60%)",
          color: "#ffffff"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 56,
              height: 56,
              borderRadius: 12,
              border: "1.5px solid rgba(255,255,255,0.18)",
              backgroundColor: "rgba(0,87,255,0.16)",
              fontSize: 30,
              fontWeight: 700,
              color: "#E5E5E5"
            }}
          >
            V
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              letterSpacing: 6,
              color: "rgba(229,229,229,0.85)"
            }}
          >
            VELORIQ
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              display: "flex",
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.05,
              maxWidth: 980
            }}
          >
            The Operating Layer for Elite Real Estate.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              lineHeight: 1.4,
              color: "rgba(229,229,229,0.72)",
              maxWidth: 880
            }}
          >
            Same-minute lead response, buyer recovery, and CRM governance for premium brokerages.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 28,
            fontSize: 24,
            color: "rgba(229,229,229,0.78)"
          }}
        >
          <div style={{ display: "flex", color: "#4d8dff" }}>0.4s avg response</div>
          <div style={{ display: "flex" }}>12.4x tracked ROI</div>
          <div style={{ display: "flex" }}>veloriq.co</div>
        </div>
      </div>
    ),
    size
  );
}
