-- Xitoycha (zh) tarjimalar uchun blog_posts ustunlari (2026-12-21).
-- Faqat yangi ustun qo'shadi, mavjud ma'lumotga tegmaydi.
alter table public.blog_posts
  add column if not exists title_zh text,
  add column if not exists excerpt_zh text,
  add column if not exists content_zh text;
