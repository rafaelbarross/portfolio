import { DATA } from "@/data/resume";
import { OG_COPY, ogLocale, ogSize, renderOgImage } from "@/lib/og-image";

export const alt = `Blog — ${DATA.name}`;
export const size = ogSize;
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = ogLocale((await params).locale);
  const t = OG_COPY[locale];
  return renderOgImage({
    locale,
    eyebrow: "Blog",
    title: t.blogTitle,
    subtitle: t.blogDescription,
  });
}
