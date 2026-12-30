import { ImageResponse } from "next/og";
import { SITE_HOST } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Deez Nutz, a meme and gif arcade";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#12100f",
          color: "#f5eddd",
        }}
      >
        <div style={{ display: "flex", fontSize: 150, fontWeight: 800, lineHeight: 1 }}>DOWNLOAD</div>
        <div style={{ display: "flex", fontSize: 150, fontWeight: 800, lineHeight: 1, color: "#c6ff3d" }}>DEEZ NUTZ</div>
        <div style={{ display: "flex", fontSize: 32, color: "#b9ae98", marginTop: 40 }}>
          Meme templates, gifs, stickers and fresh reddit posts. Free, no login.
        </div>
        <div style={{ display: "flex", fontSize: 26, marginTop: 24, color: "#ff2e88" }}>{SITE_HOST}</div>
      </div>
    ),
    size,
  );
}
