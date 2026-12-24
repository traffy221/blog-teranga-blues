import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };

/** Image de partage : le titre posé au-dessus du clavier TÉRANGA / BLUES. */
export function ogImage(title: string) {
  const w = ogSize.width / 7;
  const lettre = { display: "flex", alignItems: "flex-end", justifyContent: "center" } as const;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#14503c",
          color: "#fcfcf8",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "52px 60px 40px",
          }}
        >
          <div style={{ fontSize: title.length > 60 ? 56 : 72, lineHeight: 1.08, letterSpacing: -2 }}>
            {title}
          </div>
          <div style={{ fontSize: 30, color: "#ff8f4f" }}>{site.name}</div>
        </div>
        <div style={{ height: 250, display: "flex", position: "relative" }}>
          {[..."TÉRANGA"].map((l, i) => (
            <div
              key={i}
              style={{
                ...lettre,
                width: w,
                height: 250,
                paddingBottom: 14,
                background: "#fcfcf8",
                borderRight: i < 6 ? "3px solid #14503c" : "none",
                color: "#14503c",
                fontSize: 78,
              }}
            >
              {l}
            </div>
          ))}
          {[..."BLUES"].map((l, i) => (
            <div
              key={l}
              style={{
                ...lettre,
                position: "absolute",
                top: 0,
                left: [1, 2, 4, 5, 6][i] * w - 50,
                width: 100,
                height: 138,
                paddingBottom: 6,
                background: "#14503c",
                color: "#ff8f4f",
                fontSize: 54,
              }}
            >
              {l}
            </div>
          ))}
        </div>
      </div>
    ),
    ogSize
  );
}
