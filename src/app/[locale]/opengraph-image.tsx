import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { DATA } from "@/data/resume";

export const alt = `${DATA.name} — Full Stack Developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const COPY = {
  pt: {
    role: "Desenvolvedor Full Stack",
    headline: "Sistemas e apps sob medida para o seu negócio",
    services: [
      "Sites e landing pages",
      "Catálogos online",
      "Sistemas de gestão",
      "Painéis financeiros",
      "Apps mobile",
    ],
    cta: "Fale comigo",
  },
  en: {
    role: "Full Stack Developer",
    headline: "Custom web systems and apps for your business",
    services: [
      "Websites & landing pages",
      "Online catalogs",
      "Management systems",
      "Financial dashboards",
      "Mobile apps",
    ],
    cta: "Get in touch",
  },
} as const;

const C = {
  bg: "#0a0a0a",
  card: "#141414",
  border: "#262626",
  text: "#fafafa",
  muted: "#a3a3a3",
  accent: "#22c55e",
};

const font = (w: number) =>
  readFile(join(process.cwd(), `src/assets/Geist-${w}.ttf`));

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = locale === "pt" ? COPY.pt : COPY.en;

  const [regular, semibold, extrabold, avatar] = await Promise.all([
    font(400),
    font(600),
    font(800),
    readFile(join(process.cwd(), "public", DATA.avatarUrl)),
  ]);
  const avatarSrc = `data:image/png;base64,${avatar.toString("base64")}`;

  const phone = DATA.contact.tel.replace("+55 ", "");
  const site = DATA.url.replace(/^https?:\/\//, "");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: C.bg,
          backgroundImage:
            "radial-gradient(circle at 100% 0%, rgba(34,197,94,0.18), transparent 45%)",
          padding: "56px 64px",
          fontFamily: "Geist",
          color: C.text,
        }}
      >
        {/* Header: avatar + name */}
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <img
            src={avatarSrc}
            alt=""
            width={96}
            height={96}
            style={{ borderRadius: 999, border: `3px solid ${C.accent}` }}
          />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: -1 }}>
              {DATA.name}
            </div>
            <div style={{ fontSize: 26, color: C.muted, fontWeight: 400 }}>
              {t.role}
            </div>
          </div>
        </div>

        {/* Headline */}
        <div
          style={{
            display: "flex",
            marginTop: 40,
            fontSize: 56,
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: -2,
            maxWidth: 1000,
          }}
        >
          {t.headline}
        </div>

        {/* Services */}
        <div
          style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 28 }}
        >
          {t.services.map((s) => (
            <div
              key={s}
              style={{
                display: "flex",
                padding: "10px 20px",
                borderRadius: 999,
                border: `1px solid ${C.border}`,
                backgroundColor: C.card,
                fontSize: 24,
                fontWeight: 600,
              }}
            >
              {s}
            </div>
          ))}
        </div>

        {/* Contact */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: "auto",
            paddingTop: 24,
            borderTop: `1px solid ${C.border}`,
            gap: 24,
            fontSize: 22,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                display: "flex",
                padding: "8px 18px",
                borderRadius: 999,
                backgroundColor: C.accent,
                color: "#052e16",
                fontWeight: 800,
              }}
            >
              WhatsApp
            </div>
            <div style={{ fontWeight: 600 }}>{phone}</div>
          </div>
          <div style={{ display: "flex", color: C.muted, fontWeight: 400 }}>
            {DATA.contact.email}
          </div>
          <div style={{ display: "flex", fontWeight: 600 }}>{site}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist", data: regular, weight: 400, style: "normal" },
        { name: "Geist", data: semibold, weight: 600, style: "normal" },
        { name: "Geist", data: extrabold, weight: 800, style: "normal" },
      ],
    }
  );
}
