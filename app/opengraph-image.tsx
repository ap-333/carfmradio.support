import { ImageResponse } from "next/og";
import { site } from "@/lib/config";
import { BrandMark } from "@/lib/brandMark";

export const alt = `${site.name} | Automotive radio subscription assistance`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "linear-gradient(135deg,#1a0b3d,#000000 60%)", color: "#F8FAFC" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <BrandMark scale={2} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 38, fontWeight: 800, letterSpacing: 2 }}>CAR FM RADIO</div>
            <div style={{ display: "flex", fontSize: 22, fontWeight: 700, letterSpacing: 10, color: "#ffc629" }}>SUPPORT</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 80, fontWeight: 800, lineHeight: 1.05 }}>Bring More Entertainment to Every Drive.</div>
          <div style={{ display: "flex", marginTop: 24, fontSize: 32, color: "#b6aecb" }}>Independent automotive radio subscription assistance</div>
        </div>
        <div style={{ display: "flex", background: "#ffc629", color: "#1a1200", fontSize: 34, fontWeight: 800, padding: "16px 36px", borderRadius: 999, alignSelf: "flex-start" }}>{site.phone.display}</div>
      </div>
    ),
    size,
  );
}

export const dynamic = "force-static";
