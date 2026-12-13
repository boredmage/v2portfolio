import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { FIGURE_IT_OUT } from "@/lib/constants";

// The image shown when /figure-it-out is shared: the hero of the page.
export const alt = `${FIGURE_IT_OUT.TITLE} ${FIGURE_IT_OUT.TAGLINE.join(" ")}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
// Render once at build time. Without this the image is generated per request.
export const dynamic = "force-static";

const firaCode = await readFile(
  join(process.cwd(), "assets/fonts/FiraCode-Regular.ttf")
);

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background: "#0F172B",
          fontFamily: "Fira Code",
        }}
      >
        <div style={{ fontSize: 31, color: "#7083a0" }}>
          {`// ${FIGURE_IT_OUT.KICKER}`}
        </div>
        <div
          style={{
            marginTop: 18,
            fontSize: 80,
            lineHeight: 1.25,
            whiteSpace: "nowrap",
            color: "#F8FAFC",
          }}
        >
          {FIGURE_IT_OUT.TITLE}
        </div>
        <div
          style={{
            marginTop: 27,
            display: "flex",
            flexDirection: "column",
            fontSize: 36,
            lineHeight: 1.45,
            color: "#7c86ff",
          }}
        >
          {FIGURE_IT_OUT.TAGLINE.map((line, index) => (
            // Lines after the first are indented to sit under the text, not the ">".
            <div key={line} style={{ whiteSpace: "pre" }}>
              {`${index === 0 ? ">" : " "} ${line}`}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Fira Code", data: firaCode, style: "normal", weight: 400 },
      ],
    }
  );
}
