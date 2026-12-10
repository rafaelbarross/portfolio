import { DATA } from "@/data/resume";
import { ogLocale, ogSize, renderOgImage } from "@/lib/og-image";

export const alt = `${DATA.name} — Full Stack Developer`;
export const size = ogSize;
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return renderOgImage({ locale: ogLocale(locale), showServices: true });
}
