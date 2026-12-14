import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#523f38",
          color: "#f4eeea",
          fontSize: 78,
          letterSpacing: 4,
          fontFamily: "serif",
        }}
      >
        RS
      </div>
    ),
    size,
  );
}
