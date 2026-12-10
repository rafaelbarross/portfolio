import { allPosts } from "content-collections";
import { DATA } from "@/data/resume";
import { ogLocale, ogSize, renderOgImage } from "@/lib/og-image";

export const alt = `Blog — ${DATA.name}`;
export const size = ogSize;
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = ogLocale(rawLocale);
  const post = allPosts.find(
    (p) => p._meta.path.replace(/\.mdx$/, "") === slug && p.locale === locale
  );

  if (!post) {
    return renderOgImage({ locale, showServices: true });
  }

  return renderOgImage({
    locale,
    eyebrow: `Blog · ${new Date(`${post.publishedAt.slice(0, 10)}T12:00:00`).toLocaleDateString(
      locale === "pt" ? "pt-BR" : "en-US",
      { day: "numeric", month: "short", year: "numeric" }
    )}`,
    title: post.title,
    subtitle: post.summary,
  });
}
