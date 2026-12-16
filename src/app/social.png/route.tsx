import { ImageResponse } from "next/og";
import { profile as p } from "@/data";
export const dynamic = "force-static";
export function GET() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 96,
        width: "100%",
        height: "100%",
        background: "#0B1120",
        color: "#8EBBFF",
        fontSize: 40,
      }}
    >
      {p.location}
      <div style={{ color: "#F1F5F9", fontSize: 152, display: "flex" }}>
        {p.name}.
      </div>
      {p.role}
    </div>,
  );
}
