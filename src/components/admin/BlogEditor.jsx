'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Eye,
  FileText,
  HelpCircle,
  Image as ImageIcon,
  LayoutGrid,
  Lightbulb,
  Link2,
  ListOrdered,
  Loader2,
  Plus,
  Save,
  Search,
  Send,
  Sparkles,
  Table,
  Tag,
  Target,
  Trash2,
  Trophy,
  User,
  Wand2,
  X,
  Zap,
} from 'lucide-react';
import ImageUploadField from '@/components/admin/ImageUploadField';
import ArticlePreviewModal from '@/components/admin/ArticlePreviewModal';
import { BLOG_SNIPPETS } from '@/utils/articleParser';
import {
  DEFAULT_CTA,
  composeCmsSections,
  createEmptyFaqSlots,
  parseCmsSections,
} from '@/utils/cmsSectionParser';
import { BLOG_CATEGORIES, DEFAULT_AUTHOR, estimateReadTime, slugify } from '@/lib/blogSchema';

const TABS = [
  { id: 'content', label: 'Content', icon: FileText },
  { id: 'seo', label: 'SEO & Meta', icon: Search },
  { id: 'media', label: 'Media & Author', icon: ImageIcon },
];

// One icon per insertable block, keyed by its id in BLOG_SNIPPETS.
const SNIPPET_ICONS = {
  takeaways: Zap,
  table: Table,
  tip: Lightbulb,
  warning: AlertTriangle,
  steps: ListOrdered,
  grid: LayoutGrid,
  casestudy: Trophy,
  faq: HelpCircle,
  cta: Target,
  sources: BookOpen,
};

const inputClass =
  'mt-2 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-neutral-400 focus:bg-white';

function emptyForm() {
  return {
    slug: '',
    title: '',
    metaTitle: '',
    metaDescription: '',
    excerpt: '',
    breadcrumbTitle: '',
    category: BLOG_CATEGORIES[0],
    tagsText: '',
    featured: false,
    imageUrl: '',
    altText: '',
    schemaCaption: '',
    author: DEFAULT_AUTHOR.author,
    authorRole: DEFAULT_AUTHOR.authorRole,
    authorBio: DEFAULT_AUTHOR.authorBio,
    readTime: '',
    chatGptLink: '',
    language: 'en',
    alternateSlug: '',
    status: 'draft',
    createdAt: '',
  };
}

function emptyCms() {
  return {
    summary: '',
    takeawaysHeading: 'Key Takeaways: Executive Summary',
    takeawaysLead: '',
    takeaways: ['', '', ''],
    body: '',
    resources: [''],
    standDate: '',
    faqs: createEmptyFaqSlots(8),
    cta: { ...DEFAULT_CTA },
  };
}

function formFromPost(post) {
  return {
    slug: post.slug || '',
    title: post.title || '',
    metaTitle: post.metaTitle || '',
    metaDescription: post.metaDescription || '',
    excerpt: post.excerpt || '',
    breadcrumbTitle: post.breadcrumbTitle || '',
    category: post.category || '',
    tagsText: (post.tags || []).join(', '),
    featured: Boolean(post.featured),
    imageUrl: post.imageUrl || '',
    altText: post.altText || '',
    schemaCaption: post.schemaCaption || '',
    author: post.author || DEFAULT_AUTHOR.author,
    authorRole: post.authorRole || DEFAULT_AUTHOR.authorRole,
    authorBio: post.authorBio || DEFAULT_AUTHOR.authorBio,
    readTime: post.readTime || '',
    chatGptLink: post.chatGptLink || '',
    language: post.language === 'de' ? 'de' : 'en',
    alternateSlug: post.alternateSlug || '',
    status: post.status || 'published',
    createdAt: post.createdAt || '',
  };
}

export default function BlogEditor({ post = null }) {
  const router = useRouter();
  const isEdit = Boolean(post?.slug);
  const originalSlug = post?.slug || '';

  const [form, setForm] = useState(() => (post ? formFromPost(post) : emptyForm()));
  const [cms, setCms] = useState(() =>
    post?.content ? { ...emptyCms(), ...parseCmsSections(post.content) } : emptyCms()
  );
  const [tab, setTab] = useState('content');
  const [slugTouched, setSlugTouched] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);
  const [errors, setErrors] = useState([]);
  const [dirty, setDirty] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const bodyRef = useRef(null);

  const setField = useCallback((key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
    setDirty(true);
  }, []);

  const setCmsField = useCallback((key, value) => {
    setCms((current) => ({ ...current, [key]: value }));
    setDirty(true);
  }, []);

  // Keep the slug in step with the title until it is edited by hand.
  useEffect(() => {
    if (slugTouched) return;
    setForm((current) => ({ ...current, slug: slugify(current.title) }));
  }, [form.title, slugTouched]);

  // Warn before losing unsaved work.
  useEffect(() => {
    if (!dirty) return undefined;
    const handler = (event) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [dirty]);

  const composedContent = useMemo(() => composeCmsSections(cms), [cms]);
  const autoReadTime = useMemo(() => estimateReadTime(composedContent), [composedContent]);
  const wordCount = useMemo(
    () => composedContent.trim().split(/\s+/).filter(Boolean).length,
    [composedContent]
  );

  const tags = useMemo(
    () =>
      form.tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    [form.tagsText]
  );

  const previewPost = useMemo(
    () => ({
      ...form,
      tags,
      readTime: form.readTime || autoReadTime,
      read_time: `${form.readTime || autoReadTime} Min. Read`,
      image_url: form.imageUrl,
      title: form.title || 'Untitled article',
      metaTitle: form.metaTitle || form.title,
      altText: form.altText || form.title,
      breadcrumbTitle: form.breadcrumbTitle || form.title,
      createdAt: form.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      content: composedContent,
    }),
    [form, tags, autoReadTime, composedContent]
  );

  /** Inserts a snippet at the caret in the body textarea. */
  const insertSnippet = (snippet) => {
    const textarea = bodyRef.current;
    const current = cms.body || '';
    if (!textarea) {
      setCmsField('body', `${current}\n${snippet}`);
      return;
    }
    const start = textarea.selectionStart ?? current.length;
    const end = textarea.selectionEnd ?? current.length;
    const next = `${current.slice(0, start)}${snippet}${current.slice(end)}`;
    setCmsField('body', next);
    requestAnimationFrame(() => {
      textarea.focus();
      const caret = start + snippet.length;
      textarea.setSelectionRange(caret, caret);
    });
  };

  const save = async (status) => {
    setSaving(true);
    setMessage(null);
    setErrors([]);

    const payload = {
      ...form,
      slug: slugify(form.slug || form.title),
      tags,
      readTime: form.readTime || autoReadTime,
      status,
      content: composedContent,
      createdAt: form.createdAt || undefined,
    };
    delete payload.tagsText;

    try {
      const url = isEdit
        ? `/api/admin/posts/${encodeURIComponent(originalSlug)}`
        : '/api/admin/posts';
      const response = await fetch(url, {
        method: isEdit ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setErrors(data.errors || []);
        setMessage({ type: 'error', text: data.error || 'The article could not be saved.' });
        return;
      }

      setDirty(false);
      setField('status', status);
      setMessage({
        type: 'success',
        text:
          status === 'published'
            ? 'Published. The live blog has been refreshed.'
            : 'Draft saved. It is not visible on the live blog.',
      });

      const savedSlug = data.post?.slug || payload.slug;
      if (!isEdit || savedSlug !== originalSlug) {
        router.replace(`/admin/blogs/${encodeURIComponent(savedSlug)}`);
      }
      router.refresh();
    } catch {
      setMessage({ type: 'error', text: 'Could not reach the server. Your work is still here.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="pb-24">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 transition hover:text-neutral-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All articles
          </Link>
          <h1 className="mt-2 truncate text-2xl font-semibold tracking-tight text-neutral-900">
            {isEdit ? form.title || 'Untitled article' : 'New article'}
          </h1>
          <p className="mt-1 text-xs text-neutral-500">
            {wordCount.toLocaleString('en-GB')} words · about {form.readTime || autoReadTime} min
            read
            {form.slug
              ? ` · ${form.language === 'de' ? '/de/blog/' : '/blog/'}${form.slug}`
              : ''}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPreviewOpen(true)}
            className="flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2.5 text-sm font-medium text-neutral-700 transition hover:border-neutral-400"
          >
            <Eye className="h-4 w-4" />
            Preview
          </button>
          <button
            type="button"
            onClick={() => save('draft')}
            disabled={saving}
            className="flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2.5 text-sm font-medium text-neutral-700 transition hover:border-neutral-400 disabled:opacity-60"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Save draft
          </button>
          <button
            type="button"
            onClick={() => save('published')}
            disabled={saving}
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-neutral-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-95 disabled:opacity-60"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            {isEdit && form.status === 'published' ? 'Update live article' : 'Publish'}
          </button>
        </div>
      </div>

      {/* Feedback */}
      {message ? (
        <div
          role="status"
          className={`mt-5 flex items-start gap-2.5 rounded-xl px-4 py-3 text-sm ${
            message.type === 'success'
              ? 'border border-emerald-200 bg-emerald-50 text-emerald-800'
              : 'border border-red-200 bg-red-50 text-red-800'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          )}
          <div>
            <p>{message.text}</p>
            {errors.length > 1 ? (
              <ul className="mt-1.5 list-inside list-disc text-xs">
                {errors.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            ) : null}
          </div>
          <button
            type="button"
            onClick={() => setMessage(null)}
            className="ml-auto rounded p-0.5 opacity-60 hover:opacity-100"
            aria-label="Dismiss"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : null}

      {/* Title and slug */}
      <div className="mt-6 rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
        <label className="block text-sm font-medium text-neutral-800" htmlFor="post-title">
          Article title
        </label>
        <input
          id="post-title"
          value={form.title}
          onChange={(e) => setField('title', e.target.value)}
          placeholder="How to Choose a Software Development Agency in the UK"
          className="mt-2 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-lg font-semibold outline-none transition focus:border-neutral-400 focus:bg-white"
        />
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Link2 className="h-3.5 w-3.5 text-neutral-400" />
          <span className="text-xs text-neutral-500">
            {form.language === 'de' ? '/de/blog/' : '/blog/'}
          </span>
          <input
            value={form.slug}
            onChange={(e) => {
              setSlugTouched(true);
              setField('slug', e.target.value);
            }}
            onBlur={(e) => setField('slug', slugify(e.target.value))}
            placeholder="url-slug"
            className="min-w-[200px] flex-1 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-1.5 font-mono text-xs outline-none transition focus:border-neutral-400 focus:bg-white"
          />
          {isEdit && form.slug !== originalSlug ? (
            <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-medium text-amber-800">
              Renaming the slug changes the article&apos;s URL
            </span>
          ) : null}
        </div>

        <div className="mt-4 grid gap-4 border-t border-neutral-100 pt-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-neutral-700" htmlFor="post-language">
              Language
            </label>
            <select
              id="post-language"
              value={form.language}
              onChange={(e) => setField('language', e.target.value === 'de' ? 'de' : 'en')}
              className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm outline-none transition focus:border-neutral-400 focus:bg-white"
            >
              <option value="en">English (/blog/...)</option>
              <option value="de">German (/de/blog/...)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-neutral-700" htmlFor="post-alternate-slug">
              Linked {form.language === 'de' ? 'English' : 'German'} article slug (optional, for hreflang)
            </label>
            <input
              id="post-alternate-slug"
              value={form.alternateSlug}
              onChange={(e) => setField('alternateSlug', e.target.value)}
              onBlur={(e) =>
                setField('alternateSlug', e.target.value ? slugify(e.target.value) : '')
              }
              placeholder={form.language === 'de' ? 'english-article-slug' : 'german-article-slug'}
              className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 font-mono text-xs outline-none transition focus:border-neutral-400 focus:bg-white"
            />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex gap-1 overflow-x-auto rounded-xl bg-neutral-100 p-1">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`flex shrink-0 items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition ${
              tab === id
                ? 'bg-white text-neutral-900 shadow-sm'
                : 'text-neutral-500 hover:text-neutral-800'
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>

      <div className="mt-5">
        {tab === 'content' ? (
          <ContentTab
            cms={cms}
            setCms={setCms}
            setCmsField={setCmsField}
            bodyRef={bodyRef}
            insertSnippet={insertSnippet}
            setDirty={setDirty}
          />
        ) : null}

        {tab === 'seo' ? <SeoTab form={form} setField={setField} tags={tags} /> : null}

        {tab === 'media' ? (
          <MediaTab form={form} setField={setField} autoReadTime={autoReadTime} />
        ) : null}
      </div>

      {previewOpen ? (
        <ArticlePreviewModal post={previewPost} onClose={() => setPreviewOpen(false)} />
      ) : null}
    </div>
  );
}

/* ── Shared pieces ──────────────────────────────────────────── */

function Section({ title, hint, icon: Icon, children, action }) {
  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-sm font-semibold text-neutral-900">
            {Icon ? <Icon className="h-4 w-4 text-red-600" /> : null}
            {title}
          </h2>
          {hint ? <p className="mt-1 text-xs text-neutral-500">{hint}</p> : null}
        </div>
        {action}
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Field({ label, hint, children, action }) {
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <label className="block text-sm font-medium text-neutral-800">{label}</label>
        {action}
      </div>
      {children}
      {hint ? <p className="mt-1.5 text-xs text-neutral-500">{hint}</p> : null}
    </div>
  );
}

function CharCount({ value, ideal, max }) {
  const length = (value || '').length;
  const tone =
    length === 0
      ? 'text-neutral-400'
      : length > max
        ? 'text-red-600'
        : length >= ideal[0] && length <= ideal[1]
          ? 'text-emerald-600'
          : 'text-amber-600';
  return (
    <span className={`text-xs font-medium ${tone}`}>
      {length} / {max} characters
    </span>
  );
}

/* ── Content tab ────────────────────────────────────────────── */

function ContentTab({ cms, setCms, setCmsField, bodyRef, insertSnippet, setDirty }) {
  const updateList = (key, index, value) => {
    setCms((current) => {
      const next = [...(current[key] || [])];
      next[index] = value;
      return { ...current, [key]: next };
    });
    setDirty(true);
  };

  const addToList = (key, blank = '') => {
    setCms((current) => ({ ...current, [key]: [...(current[key] || []), blank] }));
    setDirty(true);
  };

  const removeFromList = (key, index) => {
    setCms((current) => {
      const next = (current[key] || []).filter((_, i) => i !== index);
      return { ...current, [key]: next.length ? next : [''] };
    });
    setDirty(true);
  };

  const updateFaq = (index, field, value) => {
    setCms((current) => {
      const next = [...(current.faqs || [])];
      next[index] = { ...next[index], [field]: value };
      return { ...current, faqs: next };
    });
    setDirty(true);
  };

  const filledFaqs = (cms.faqs || []).filter((f) => f?.q?.trim() || f?.a?.trim()).length;

  return (
    <div className="space-y-5">
      <Section
        title="Lead paragraph"
        icon={Sparkles}
        hint="The opening answer, before the first heading. Aim for a direct, quotable answer in 40–60 words — this is what Google and AI assistants lift."
      >
        <textarea
          value={cms.summary}
          onChange={(e) => setCmsField('summary', e.target.value)}
          rows={4}
          placeholder="To choose a software development agency in the UK, look for relevant case studies, senior engineers, a written scope…"
          className="w-full resize-y rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm leading-relaxed outline-none transition focus:border-neutral-400 focus:bg-white"
        />
      </Section>

      <Section
        title="Key Takeaways box"
        icon={CheckCircle2}
        hint="Rendered as the checkmark box at the top of the article. Markdown works, so **bold** the lead-in of each bullet."
        action={
          <button
            type="button"
            onClick={() => addToList('takeaways')}
            className="flex items-center gap-1.5 rounded-lg border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-700 hover:border-neutral-400"
          >
            <Plus className="h-3.5 w-3.5" />
            Add bullet
          </button>
        }
      >
        <input
          value={cms.takeawaysHeading}
          onChange={(e) => setCmsField('takeawaysHeading', e.target.value)}
          placeholder="Key Takeaways: Executive Summary"
          className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-2.5 text-sm font-medium outline-none transition focus:border-neutral-400 focus:bg-white"
        />
        <textarea
          value={cms.takeawaysLead}
          onChange={(e) => setCmsField('takeawaysLead', e.target.value)}
          rows={2}
          placeholder="Optional intro line above the bullets"
          className="mt-2 w-full resize-y rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-2.5 text-sm outline-none transition focus:border-neutral-400 focus:bg-white"
        />
        <ul className="mt-3 space-y-2">
          {(cms.takeaways || []).map((item, index) => (
            <li key={index} className="flex items-start gap-2">
              <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
              <textarea
                value={item}
                onChange={(e) => updateList('takeaways', index, e.target.value)}
                rows={2}
                placeholder="**Core Insight:** Summarize the primary takeaway in one sentence."
                className="w-full resize-y rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-neutral-400 focus:bg-white"
              />
              <button
                type="button"
                onClick={() => removeFromList('takeaways', index)}
                className="mt-1.5 rounded-lg p-2 text-neutral-400 transition hover:bg-red-50 hover:text-red-600"
                aria-label="Remove bullet"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        title="Article body"
        icon={FileText}
        hint="Markdown, plus the blocks below. Click a block to insert it at the cursor."
      >
        <div className="mb-3 flex flex-wrap gap-1.5">
          {BLOG_SNIPPETS.map((snippet) => {
            const Icon = SNIPPET_ICONS[snippet.id] || FileText;
            return (
              <button
                key={snippet.id}
                type="button"
                onClick={() => insertSnippet(snippet.snippet)}
                title={snippet.description}
                className="group flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-neutral-50 px-2.5 py-1.5 text-xs font-medium text-neutral-700 transition hover:border-red-300 hover:bg-red-50 hover:text-red-700"
              >
                <Icon className="h-3.5 w-3.5 text-neutral-400 transition-colors group-hover:text-red-600" />
                {snippet.label}
              </button>
            );
          })}
        </div>
        <textarea
          ref={bodyRef}
          value={cms.body}
          onChange={(e) => setCmsField('body', e.target.value)}
          rows={26}
          spellCheck
          placeholder={'## What Should UK Businesses Look For?\n\nWrite the article here…'}
          className="w-full resize-y rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 font-mono text-[13px] leading-relaxed outline-none transition focus:border-neutral-400 focus:bg-white"
        />
        <p className="mt-2 text-xs text-neutral-500">
          Use <code className="rounded bg-neutral-100 px-1">##</code> for the main sections — they
          become the table of contents and the heading anchors.
        </p>
      </Section>

      <Section
        title="FAQs"
        icon={HelpCircle}
        hint="Rendered as accordions and emitted as FAQPage structured data. Leave a pair blank to skip it."
      >
        <p className="mb-3 text-xs font-medium text-neutral-500">{filledFaqs} of 8 filled in</p>
        <div className="space-y-3">
          {(cms.faqs || []).map((faq, index) => (
            <div key={index} className="rounded-xl border border-neutral-200 bg-neutral-50/60 p-3">
              <div className="flex items-center gap-2">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-[10px] font-bold text-white">
                  {index + 1}
                </span>
                <input
                  value={faq?.q || ''}
                  onChange={(e) => updateFaq(index, 'q', e.target.value)}
                  placeholder="Question"
                  className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm font-medium outline-none transition focus:border-neutral-400"
                />
              </div>
              <textarea
                value={faq?.a || ''}
                onChange={(e) => updateFaq(index, 'a', e.target.value)}
                rows={2}
                placeholder="Answer — lead with the direct answer in the first sentence."
                className="mt-2 w-full resize-y rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-neutral-400"
              />
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Sources & references"
        icon={Link2}
        hint="One per line as “Title | https://url”. Shown as the E-E-A-T reference list at the end."
        action={
          <button
            type="button"
            onClick={() => addToList('resources')}
            className="flex items-center gap-1.5 rounded-lg border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-700 hover:border-neutral-400"
          >
            <Plus className="h-3.5 w-3.5" />
            Add source
          </button>
        }
      >
        <ul className="space-y-2">
          {(cms.resources || []).map((item, index) => (
            <li key={index} className="flex items-center gap-2">
              <input
                value={item}
                onChange={(e) => updateList('resources', index, e.target.value)}
                placeholder="Google Search Central — Structured Data | https://developers.google.com/search/docs"
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-neutral-400 focus:bg-white"
              />
              <button
                type="button"
                onClick={() => removeFromList('resources', index)}
                className="rounded-lg p-2 text-neutral-400 transition hover:bg-red-50 hover:text-red-600"
                aria-label="Remove source"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-3">
          <label className="block text-xs font-medium text-neutral-600">
            Last reviewed (optional)
          </label>
          <input
            value={cms.standDate}
            onChange={(e) => setCmsField('standDate', e.target.value)}
            placeholder="December 2026"
            className="mt-1.5 w-full max-w-xs rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-neutral-400 focus:bg-white"
          />
        </div>
      </Section>

      <Section
        title="Closing call to action"
        icon={Send}
        hint="The banner at the end of the article. Describe the offer by what the reader gets, not by price."
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            value={cms.cta?.heading || ''}
            onChange={(e) => setCmsField('cta', { ...cms.cta, heading: e.target.value })}
            placeholder={DEFAULT_CTA.heading}
            className="rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-neutral-400 focus:bg-white sm:col-span-2"
          />
          <textarea
            value={cms.cta?.description || ''}
            onChange={(e) => setCmsField('cta', { ...cms.cta, description: e.target.value })}
            rows={2}
            placeholder={DEFAULT_CTA.description}
            className="resize-y rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-neutral-400 focus:bg-white sm:col-span-2"
          />
          <input
            value={cms.cta?.buttonText || ''}
            onChange={(e) => setCmsField('cta', { ...cms.cta, buttonText: e.target.value })}
            placeholder="Book Free Strategy Call"
            className="rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-neutral-400 focus:bg-white"
          />
          <input
            value={cms.cta?.buttonLink || ''}
            onChange={(e) => setCmsField('cta', { ...cms.cta, buttonLink: e.target.value })}
            placeholder="/contact"
            className="rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 font-mono text-xs outline-none transition focus:border-neutral-400 focus:bg-white"
          />
        </div>
      </Section>
    </div>
  );
}

/* ── SEO tab ────────────────────────────────────────────────── */

function SeoTab({ form, setField, tags }) {
  return (
    <div className="space-y-5">
      <Section title="Search appearance" icon={Search}>
        <div className="space-y-5">
          <Field
            label="Meta title"
            hint="Shown in search results. Falls back to the article title when empty."
            action={<CharCount value={form.metaTitle} ideal={[40, 60]} max={70} />}
          >
            <input
              value={form.metaTitle}
              onChange={(e) => setField('metaTitle', e.target.value)}
              placeholder={form.title}
              className={inputClass}
            />
          </Field>

          <Field
            label="Meta description"
            hint="The snippet under the title. Lead with the answer, not with the brand."
            action={<CharCount value={form.metaDescription} ideal={[120, 158]} max={320} />}
          >
            <textarea
              value={form.metaDescription}
              onChange={(e) => setField('metaDescription', e.target.value)}
              rows={3}
              className={`${inputClass} resize-y`}
            />
          </Field>

          <Field label="Excerpt" hint="Used on the blog listing cards and in related-article links.">
            <textarea
              value={form.excerpt}
              onChange={(e) => setField('excerpt', e.target.value)}
              rows={3}
              placeholder="Falls back to the meta description."
              className={`${inputClass} resize-y`}
            />
          </Field>

          {/* An approximation of the Google result, so truncation is visible
              before publishing. */}
          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-neutral-400">
              Search preview
            </p>
            <p className="text-xs text-neutral-600">
              webmavien.com › blog › {form.slug || 'your-slug'}
            </p>
            <p className="mt-1 line-clamp-1 text-base text-blue-700">
              {form.metaTitle || form.title || 'Your article title'}
            </p>
            <p className="mt-1 line-clamp-2 text-sm text-neutral-600">
              {form.metaDescription || form.excerpt || 'Your meta description appears here.'}
            </p>
          </div>
        </div>
      </Section>

      <Section title="Classification" icon={Tag}>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Category" hint="Drives the /blog/category pages.">
            <input
              value={form.category}
              onChange={(e) => setField('category', e.target.value)}
              list="blog-categories"
              placeholder="SaaS & MVP Development"
              className={inputClass}
            />
            <datalist id="blog-categories">
              {BLOG_CATEGORIES.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
          </Field>

          <Field label="Breadcrumb title" hint="A short label for the breadcrumb trail.">
            <input
              value={form.breadcrumbTitle}
              onChange={(e) => setField('breadcrumbTitle', e.target.value)}
              placeholder={form.title}
              className={inputClass}
            />
          </Field>

          <div className="sm:col-span-2">
            <Field label="Tags" hint="Comma separated. These are the target keywords.">
              <input
                value={form.tagsText}
                onChange={(e) => setField('tagsText', e.target.value)}
                placeholder="mvp development company uk, hire react developers uk"
                className={inputClass}
              />
            </Field>
            {tags.length ? (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs text-neutral-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}
          </div>

          <Field label="Schema caption" hint="Optional image caption for structured data.">
            <input
              value={form.schemaCaption}
              onChange={(e) => setField('schemaCaption', e.target.value)}
              className={inputClass}
            />
          </Field>

          <Field label="ChatGPT share link" hint="Optional. Shown as an AI-citation reference.">
            <input
              value={form.chatGptLink}
              onChange={(e) => setField('chatGptLink', e.target.value)}
              placeholder="https://chatgpt.com/share/…"
              className={inputClass}
            />
          </Field>
        </div>
      </Section>
    </div>
  );
}

/* ── Media & author tab ─────────────────────────────────────── */

function MediaTab({ form, setField, autoReadTime }) {
  return (
    <div className="space-y-5">
      <Section
        title="Cover image"
        icon={ImageIcon}
        hint="Used on the listing card, the article header and the social preview."
      >
        <ImageUploadField
          value={form.imageUrl}
          onChange={(url) => setField('imageUrl', url)}
          label="Image"
        />
        <div className="mt-4">
          <Field
            label="Alt text"
            hint="Describe the image for screen readers and image search. Falls back to the title."
          >
            <input
              value={form.altText}
              onChange={(e) => setField('altText', e.target.value)}
              placeholder={form.title}
              className={inputClass}
            />
          </Field>
        </div>
      </Section>

      <Section title="Author" icon={User}>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Name">
            <input
              value={form.author}
              onChange={(e) => setField('author', e.target.value)}
              className={inputClass}
            />
          </Field>
          <Field label="Role">
            <input
              value={form.authorRole}
              onChange={(e) => setField('authorRole', e.target.value)}
              className={inputClass}
            />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Bio" hint="Shown in the author box and used for author structured data.">
              <textarea
                value={form.authorBio}
                onChange={(e) => setField('authorBio', e.target.value)}
                rows={3}
                className={`${inputClass} resize-y`}
              />
            </Field>
          </div>
        </div>
      </Section>

      <Section title="Publishing" icon={Wand2}>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Read time (minutes)"
            hint={`Left empty it is estimated from the article: ${autoReadTime} min.`}
            action={
              <button
                type="button"
                onClick={() => setField('readTime', autoReadTime)}
                className="text-xs font-medium text-red-600 hover:underline"
              >
                Use {autoReadTime}
              </button>
            }
          >
            <input
              value={form.readTime}
              onChange={(e) => setField('readTime', e.target.value.replace(/[^\d]/g, ''))}
              inputMode="numeric"
              placeholder={autoReadTime}
              className={inputClass}
            />
          </Field>

          <Field
            label="Publication date"
            hint="Leave empty on a new article to use today. Changing it reorders the blog."
          >
            <input
              type="date"
              value={form.createdAt ? form.createdAt.slice(0, 10) : ''}
              onChange={(e) =>
                setField(
                  'createdAt',
                  e.target.value ? new Date(`${e.target.value}T09:00:00Z`).toISOString() : ''
                )
              }
              className={inputClass}
            />
          </Field>

          <div className="sm:col-span-2">
            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-neutral-200 bg-neutral-50 p-4">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setField('featured', e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-red-600"
              />
              <span>
                <span className="block text-sm font-medium text-neutral-900">
                  Feature this article
                </span>
                <span className="mt-0.5 block text-xs text-neutral-500">
                  Featured posts are highlighted at the top of the blog listing.
                </span>
              </span>
            </label>
          </div>
        </div>
      </Section>
    </div>
  );
}
