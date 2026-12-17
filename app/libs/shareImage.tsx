import { ImageResponse } from "next/server";
import { SITE_NAME } from "./site";

export const SHARE_IMAGE_SIZE = { width: 1200, height: 630 };

/** The link-preview card: wordmark, tagline and line on the ube panel. */
export const renderShareImage = () =>
  new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background: "#4A1F73",
          color: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: 78,
              height: 140,
              borderRadius: 999,
              background: "#E07A35",
              transform: "rotate(35deg)",
              marginRight: 36,
            }}
          />
          <div
            style={{
              fontSize: 190,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 1,
            }}
          >
            {SITE_NAME.toLowerCase()}
          </div>
        </div>
        <div
          style={{
            marginTop: 40,
            fontSize: 60,
            fontWeight: 700,
            color: "#F4C9A6",
          }}
        >
          Ano&apos;ng chika?
        </div>
        <div style={{ marginTop: 16, fontSize: 36, color: "#D9C9E8" }}>
          Catch up with your people, live.
        </div>
      </div>
    ),
    SHARE_IMAGE_SIZE
  );
