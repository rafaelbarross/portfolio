import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { DATA } from "@/data/resume";

export const ogSize = { width: 1200, height: 630 };

type Locale = "en" | "pt";

export const OG_COPY = {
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
    blogTitle: "Artigos sobre desenvolvimento de software",
    blogDescription:
      "Pensamentos sobre desenvolvimento de software, vida e muito mais.",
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
    blogTitle: "Articles on software development",
    blogDescription: "My thoughts on software development, life, and more.",
  },
} as const;

export const ogLocale = (locale: string): Locale =>
  locale === "en" ? "en" : "pt";

const C = {
  bg: "#0a0a0a",
  card: "#141414",
  border: "#262626",
  text: "#fafafa",
  muted: "#a3a3a3",
  accent: "#22c55e",
};

const asset = (path: string) => readFile(join(process.cwd(), path));

interface OgImageProps {
  locale: Locale;
  /** Small label above the title (e.g. "Blog"). */
  eyebrow?: string;
  /** Main text. Defaults to the services headline. */
  title?: string;
  /** Secondary text under the title. */
  subtitle?: string;
  /** Show the services chips (home only). */
  showServices?: boolean;
}

export async function renderOgImage({
  locale,
  eyebrow,
  title,
  subtitle,
  showServices = false,
}: OgImageProps) {
  const t = OG_COPY[locale];

  const [regular, semibold, extrabold, avatar] = await Promise.all([
    asset("src/assets/Geist-400.ttf"),
    asset("src/assets/Geist-600.ttf"),
    asset("src/assets/Geist-800.ttf"),
    asset(join("public", DATA.avatarUrl)),
  ]);
  const avatarSrc = `data:image/png;base64,${avatar.toString("base64")}`;

  const phone = DATA.contact.tel.replace("+55 ", "");
  const site = DATA.url.replace(/^https?:\/\//, "");
  const heading = title ?? t.headline;
  const headingSize = heading.length > 60 ? 48 : 56;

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
          {/* eslint-disable-next-line @next/next/no-img-element -- rendered by ImageResponse, not the browser */}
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

        {eyebrow && (
          <div
            style={{
              display: "flex",
              marginTop: 36,
              fontSize: 24,
              fontWeight: 600,
              color: C.accent,
              textTransform: "uppercase",
              letterSpacing: 2,
            }}
          >
            {eyebrow}
          </div>
        )}

        {/* Title */}
        <div
          style={{
            display: "flex",
            marginTop: eyebrow ? 12 : 40,
            fontSize: headingSize,
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: -2,
            maxWidth: 1050,
          }}
        >
          {heading}
        </div>

        {subtitle && (
          <div
            style={{
              display: "block",
              marginTop: 20,
              fontSize: 26,
              lineHeight: 1.4,
              color: C.muted,
              maxWidth: 1000,
              lineClamp: 2,
            }}
          >
            {subtitle}
          </div>
        )}

        {showServices && (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
              marginTop: 28,
            }}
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
        )}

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
      ...ogSize,
      fonts: [
        { name: "Geist", data: regular, weight: 400, style: "normal" },
        { name: "Geist", data: semibold, weight: 600, style: "normal" },
        { name: "Geist", data: extrabold, weight: 800, style: "normal" },
      ],
    }
  );
}
