import { ImageResponse } from "next/og";

export const alt = "PatternB Board｜投稿は消える。だから、今の仕事だけが並ぶ。";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const genres = ["デザイン", "写真", "レッスン", "コンサル", "ライティング"];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#faf8f4",
          color: "#14161c",
          fontFamily: "sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 18,
            height: 630,
            background: "#c4502e",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -150,
            top: -170,
            width: 460,
            height: 460,
            borderRadius: 999,
            background: "rgba(196,80,46,0.12)",
            display: "flex",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            padding: "64px 76px 58px 88px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                fontSize: 34,
                fontWeight: 800,
                letterSpacing: 1,
              }}
            >
              <span>PatternB</span>
              <span style={{ color: "#c4502e" }}>Board</span>
              <span
                style={{
                  fontSize: 22,
                  fontWeight: 700,
                  color: "#ffffff",
                  background: "#14161c",
                  borderRadius: 999,
                  padding: "8px 18px",
                }}
              >
                パターンB掲示板
              </span>
            </div>
            <div
              style={{
                marginTop: 58,
                fontSize: 72,
                lineHeight: 1.28,
                fontWeight: 900,
                letterSpacing: -2,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <span>投稿は消える。</span>
              <span>だから、今の仕事だけが並ぶ。</span>
            </div>
            <div
              style={{
                marginTop: 30,
                fontSize: 30,
                lineHeight: 1.55,
                color: "rgba(20,22,28,0.68)",
                fontWeight: 600,
              }}
            >
              プロフィール × ジャンル別スレッド掲示板
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
            <div style={{ display: "flex", gap: 12 }}>
              {genres.map((genre) => (
                <span
                  key={genre}
                  style={{
                    background: "#ffffff",
                    border: "2px solid rgba(20,22,28,0.14)",
                    borderRadius: 999,
                    padding: "10px 22px",
                    fontSize: 25,
                    fontWeight: 800,
                  }}
                >
                  {genre}
                </span>
              ))}
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderTop: "2px solid rgba(20,22,28,0.12)",
                paddingTop: 24,
                fontSize: 24,
                fontWeight: 700,
                color: "rgba(20,22,28,0.62)",
              }}
            >
              <span>ゲスト1時間／会員8時間で自動削除</span>
              <span style={{ color: "#c4502e" }}>pattern-b-gold.vercel.app</span>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
