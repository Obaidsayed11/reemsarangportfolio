import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { portfolio } from "@/content/portfolio";

export const alt = `${portfolio.person.name} — ${portfolio.person.role} portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const portrait = await readFile(join(process.cwd(), "public", portfolio.person.portrait.src));
  const portraitSrc = `data:image/jpeg;base64,${portrait.toString("base64")}`;
  const { person } = portfolio;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f4eeea", color: "#2b2421" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 72px", flex: 1 }}>
          <div style={{ fontSize: 20, letterSpacing: 8, textTransform: "uppercase", color: "#6b5e52" }}>
            {`${person.role} · ${person.specialisms[0]}`}
          </div>
          <div style={{ fontSize: 92, lineHeight: 1, marginTop: 28, textTransform: "uppercase", fontFamily: "serif" }}>
            {person.name.split(" ").slice(0, 2).join(" ")}
          </div>
          <div style={{ fontSize: 92, lineHeight: 1, fontStyle: "italic", color: "#523f38", fontFamily: "serif" }}>
            {person.name.split(" ").slice(2).join(" ")}
          </div>
          <div style={{ width: 80, height: 2, background: "#523f38", marginTop: 40 }} />
        </div>
        <div style={{ display: "flex", width: 420, height: "100%", background: "#eae2dd", alignItems: "flex-end", justifyContent: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={portraitSrc}
            alt=""
            width={330}
            height={540}
            style={{ objectFit: "cover", borderTopLeftRadius: 165, borderTopRightRadius: 165 }}
          />
        </div>
      </div>
    ),
    size,
  );
}
