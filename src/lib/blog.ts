import "server-only";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { supabasePublic, publicReadFailed } from "@/lib/supabase-public";
import type { BlogPostData } from "@/types/blog";

type BlogPostRow = {
  title: string;
  title_ru: string | null;
  title_en: string | null;
  title_zh?: string | null;
  slug: string;
  excerpt: string | null;
  excerpt_ru: string | null;
  excerpt_en: string | null;
  excerpt_zh?: string | null;
  content: string;
  content_ru: string | null;
  content_en: string | null;
  content_zh?: string | null;
  category: string;
  read_time: number | null;
  tags: string[] | null;
  cover_image: string | null;
  published: boolean;
  featured: boolean;
  published_at: string | null;
  created_at: string;
  updated_at?: string | null;
  views: number | null;
};

const READ_TIME_UNIT: Record<string, string> = { uz: "daqiqa", ru: "минут", en: "min", zh: "分钟" };
const DATE_LOCALE: Record<string, string> = { uz: "uz-UZ", ru: "ru-RU", en: "en-US", zh: "zh-CN" };

/** Tarjima bo'lsa — shu tildagi matn, bo'lmasa o'zbekcha asl matn. */
function localize(base: string, tr: Record<string, string | null | undefined>, locale: string) {
  return (locale !== "uz" && tr[locale]) || base;
}

function mapRow(row: BlogPostRow, locale: string): BlogPostData {
  return {
    slug: row.slug,
    category: row.category,
    title: localize(row.title, { ru: row.title_ru, en: row.title_en, zh: row.title_zh }, locale),
    excerpt: localize(row.excerpt ?? "", { ru: row.excerpt_ru, en: row.excerpt_en, zh: row.excerpt_zh }, locale),
    content: localize(row.content, { ru: row.content_ru, en: row.content_en, zh: row.content_zh }, locale),
    date: new Date(row.published_at ?? row.created_at).toLocaleDateString(DATE_LOCALE[locale] ?? "uz-UZ", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
    publishedAt: new Date(row.published_at ?? row.created_at).toISOString(),
    updatedAt: new Date(row.updated_at ?? row.published_at ?? row.created_at).toISOString(),
    readTime: `${row.read_time ?? 5} ${READ_TIME_UNIT[locale] ?? READ_TIME_UNIT.uz}`,
    tags: row.tags ?? [],
    image: row.cover_image,
    views: row.views ?? 0,
    locales: availableLocales(row),
  };
}

/** Maqola qaysi tillarda to'liq mavjud: uz har doim, ru/en/zh — matni tarjima qilingan bo'lsa. */
export function availableLocales(row: {
  content_ru?: string | null;
  content_en?: string | null;
  content_zh?: string | null;
}): string[] {
  const out = ["uz"];
  if (row.content_ru && row.content_ru.trim()) out.push("ru");
  if (row.content_en && row.content_en.trim()) out.push("en");
  if (row.content_zh && row.content_zh.trim()) out.push("zh");
  return out;
}

/** Shu tilda to'liq matni bor e'lon qilingan maqolalar (tarjimasizlar ru/en ro'yxatida ko'rinmaydi). */
export async function getPublishedBlogPosts(locale: string): Promise<BlogPostData[]> {
  const { data, error } = await supabasePublic
    .from("blog_posts")
    .select("*")
    .eq("published", true)
    .order("featured", { ascending: false })
    .order("published_at", { ascending: false });
  if (error) publicReadFailed(error, "blog_posts list");
  if (!data) return [];
  return data
    .map((row) => mapRow(row as BlogPostRow, locale))
    .filter((post) => post.locales.includes(locale));
}

export async function getBlogPostBySlug(locale: string, slug: string): Promise<BlogPostData | null> {
  const { data, error } = await supabasePublic
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  // maybeSingle: topilmasa — error emas, data=null (404); xato — haqiqiy nosozlik.
  if (error) publicReadFailed(error, `blog_posts/${slug}`);
  if (!data) return null;
  return mapRow(data as BlogPostRow, locale);
}

export async function incrementBlogPostViews(slug: string): Promise<void> {
  const { data } = await supabaseAdmin.from("blog_posts").select("views").eq("slug", slug).single();
  const current = (data as { views: number | null } | null)?.views ?? 0;
  await supabaseAdmin.from("blog_posts").update({ views: current + 1 }).eq("slug", slug);
}
