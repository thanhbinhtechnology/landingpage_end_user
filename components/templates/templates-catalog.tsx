'use client';

import { useMemo, useState, useCallback } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, Loader2, Search } from 'lucide-react';
import PageShell from '@/components/layout/page-shell';
import TemplateCard from '@/components/templates/template-card';
import SoftButton from '@/components/ui/SoftButton';
import { TEMPLATE_CATEGORIES, filterTemplatesList } from '@/lib/templates';
import type { Template, TemplateCategory } from '@/lib/types';
import { fadeUp, viewportOnce } from '@/lib/motion';
import type { CardTemplatesResult } from '@/lib/api/card-templates';

interface TemplatesCatalogProps {
  initialTemplates: Template[];
  initialPage: number;
  totalRecords: number;
  totalPages: number;
}

export default function TemplatesCatalog({
  initialTemplates,
  initialPage,
  totalRecords,
  totalPages,
}: TemplatesCatalogProps) {
  const [templates, setTemplates] = useState<Template[]>(initialTemplates);
  const [page, setPage] = useState(initialPage);
  const [loadingMore, setLoadingMore] = useState(false);
  const [activeCategory, setActiveCategory] = useState<TemplateCategory>('all');
  const [search, setSearch] = useState('');

  const hasMore = page < totalPages;

  const filtered = useMemo(() => {
    const byCategory = filterTemplatesList(templates, activeCategory);
    const q = search.trim().toLowerCase();
    if (!q) return byCategory;
    return byCategory.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q),
    );
  }, [activeCategory, search, templates]);

  const loadMore = useCallback(async () => {
    if (!hasMore || loadingMore) return;
    setLoadingMore(true);
    try {
      const nextPage = page + 1;
      const res = await fetch(`/api/card-templates?page=${nextPage}&limit=12`);
      if (!res.ok) throw new Error('load failed');
      const data = (await res.json()) as CardTemplatesResult;
      setTemplates((prev) => {
        const ids = new Set(prev.map((t) => t.id));
        const merged = [...prev];
        for (const item of data.templates) {
          if (!ids.has(item.id)) merged.push(item);
        }
        return merged;
      });
      setPage(data.page);
    } catch {
      /* keep current list */
    } finally {
      setLoadingMore(false);
    }
  }, [hasMore, loadingMore, page]);

  return (
    <PageShell>
      <main className="pt-28 pb-20">
        <section className="px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto mb-14">
          <motion.nav
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 text-sm text-on-surface-variant mb-8"
          >
            <Link href="/" className="hover:text-brand-primary transition-colors">
              Trang chủ
            </Link>
            <ChevronRight size={14} className="opacity-40" />
            <span className="text-brand-primary font-semibold">Mẫu thiệp</span>
          </motion.nav>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <span className="badge-soft text-brand-primary mb-6">Kho mẫu thiệp</span>
            <h1 className="font-sans text-4xl md:text-5xl lg:text-6xl font-bold text-obsidian leading-[1.08] tracking-tight mb-6">
              Mẫu thiệp cưới online{' '}
              <span className="font-serif italic text-brand-primary font-medium">đẹp nhất</span>
            </h1>
            <p className="font-sans text-lg text-on-surface-variant leading-relaxed opacity-80">
              Chọn mẫu phù hợp phong cách đám cưới của bạn — tùy chỉnh miễn phí, gửi lời mời chỉ với một đường link.
            </p>
          </motion.div>
        </section>

        <section className="px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto mb-12">
          <div className="flex flex-col lg:flex-row gap-5 lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {TEMPLATE_CATEGORIES.map((cat) => (
                <motion.button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                    activeCategory === cat.id
                      ? 'bg-brand-primary text-white shadow-soft-md'
                      : 'bg-white/80 text-on-surface-variant border border-slate-200/80 hover:border-brand-primary/30 hover:text-brand-primary shadow-soft-sm'
                  }`}
                >
                  {cat.label}
                </motion.button>
              ))}
            </div>

            <div className="relative w-full lg:max-w-sm">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/50 pointer-events-none"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm mẫu thiệp..."
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white/90 border border-slate-200/80 shadow-soft-sm font-sans text-sm text-obsidian placeholder:text-on-surface-variant/50 focus:outline-none focus:border-brand-primary/40 focus:ring-2 focus:ring-brand-primary/10 transition-all"
              />
            </div>
          </div>

          <p className="mt-5 font-sans text-sm text-on-surface-variant/70">
            Hiển thị <strong className="text-obsidian">{filtered.length}</strong>
            {totalRecords > 0 ? (
              <>
                {' '}
                / <strong className="text-obsidian">{totalRecords}</strong> mẫu thiệp
              </>
            ) : (
              ' mẫu thiệp'
            )}
          </p>
        </section>

        <section className="px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeCategory}-${search}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 md:gap-10"
            >
              {filtered.length > 0 ? (
                filtered.map((template, index) => (
                  <TemplateCard key={template.id} template={template} index={index} />
                ))
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="col-span-full py-20 text-center rounded-[2rem] bg-white/60 border border-white/80 shadow-soft-md"
                >
                  <p className="font-sans text-on-surface-variant mb-4">
                    {templates.length === 0
                      ? 'Chưa tải được danh sách mẫu. Vui lòng thử tải lại trang.'
                      : 'Không tìm thấy mẫu phù hợp. Thử từ khóa hoặc danh mục khác nhé.'}
                  </p>
                  {templates.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearch('');
                        setActiveCategory('all');
                      }}
                      className="text-brand-primary font-semibold text-sm hover:underline"
                    >
                      Xóa bộ lọc
                    </button>
                  )}
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>

          {hasMore && (
            <div className="mt-14 flex justify-center">
              <motion.button
                type="button"
                onClick={loadMore}
                disabled={loadingMore}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-white/90 border border-slate-200/80 shadow-soft-md font-semibold text-sm text-brand-primary hover:bg-brand-primary hover:text-white transition-colors disabled:opacity-60"
              >
                {loadingMore ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Đang tải...
                  </>
                ) : (
                  'Xem thêm mẫu'
                )}
              </motion.button>
            </div>
          )}
        </section>

        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="px-6 md:px-12 lg:px-20 max-w-[900px] mx-auto mt-24 text-center"
        >
          <div className="rounded-[2.5rem] bg-white/80 backdrop-blur-md border border-white/60 shadow-soft-xl p-10 md:p-14">
            <h2 className="font-sans text-2xl md:text-3xl font-bold text-obsidian mb-4">
              Chưa tìm được mẫu ưng ý?
            </h2>
            <p className="font-sans text-on-surface-variant opacity-75 mb-8 max-w-md mx-auto">
              Bắt đầu từ mẫu gần nhất rồi tùy chỉnh ảnh, chữ và màu sắc theo ý bạn.
            </p>
            <SoftButton variant="primary" href="/">
              Tạo thiệp miễn phí
            </SoftButton>
          </div>
        </motion.section>
      </main>
    </PageShell>
  );
}
