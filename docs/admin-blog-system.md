# Admin & blog system

Written for: whoever maintains this site next (including future you).

The blog is written through a password-protected admin area at `/admin` and
stored in MongoDB. There is **no separate backend to run or deploy**: the admin
pages are Next.js pages and the write endpoints are Next.js route handlers,
which become serverless functions on Vercel alongside the rest of the site.

## Why not query MongoDB straight from the browser

A browser cannot hold a database credential: anything shipped to the client is
public, and MongoDB Atlas retired its HTTP Data API in 2025. So every database
call happens in a server component or a route handler, and the browser only
ever talks to this site's own `/api/admin/*` endpoints. That keeps the
connection string, the Cloudinary secret and the admin password on the server
while still requiring no infrastructure of your own.

## Signing in

| | |
|---|---|
| Login page | `/admin/login` |
| Credentials | `ADMIN_EMAIL` and `ADMIN_PASSWORD` environment variables |
| Session | A signed, `httpOnly` cookie (`wm_admin_session`), valid 12 hours |
| Guard | [src/proxy.js](../src/proxy.js) blocks `/admin/*` and `/api/admin/*` |

There is one admin, and no user table — the credentials are the environment
variables, so there is nothing in the database worth stealing. Changing
`ADMIN_SESSION_SECRET` immediately signs out every session.

`src/proxy.js` is Next.js 16's name for what used to be `middleware.js`;
having both files is a build error, so there is only the one.

## Writing an article

`/admin` lists every post with its status, and `/admin/blogs/new` opens the
editor. The editor is organised around the blocks the article renderer already
understands, rather than a free-form text box:

- **Content** — lead paragraph, Key Takeaways box, body, FAQs, sources, closing CTA
- **SEO & Meta** — meta title and description with length guidance and a search preview, slug, excerpt, category, tags
- **Media & Author** — cover image, alt text, author, read time, publication date, featured flag

The body is Markdown. The buttons above it insert the custom blocks
(`:::takeaways`, `:::tip`, `:::warning`, `:::steps`, `:::grid`, `:::casestudy`,
`:::faq`, `:::cta`, `:::sources`, comparison tables) at the cursor. **Preview**
renders the draft through the same `ArticleClientView` the live blog uses, so
there is no second renderer to drift out of step.

**Save draft** stores the post but keeps it off the public blog. **Publish**
makes it live and revalidates `/blog`, the article URL, the home page and the
sitemap, so a new post appears without a redeploy.

### How the fields become one document

The editor's sections are composed into a single Markdown string by
`composeCmsSections()` and split back apart by `parseCmsSections()` in
[src/utils/cmsSectionParser.js](../src/utils/cmsSectionParser.js). All 20
existing posts were verified to survive a load-and-save with no change to their
headings, blocks, FAQ count or word count, so editing an old post is safe.

## Cover images

Images go to Cloudinary. The browser asks `/api/admin/upload-signature` for a
short-lived signature and then uploads **directly** to Cloudinary, so the API
secret stays server-side and the image never passes through a serverless
function (avoiding the 4.5 MB request limit). Files land in
`webmavien/blog/`. A plain URL can still be pasted instead of uploading.

New Cloudinary accounts or other image hosts must be added to
`images.remotePatterns` in [next.config.mjs](../next.config.mjs), or
`next/image` will refuse to optimise them.

## Data flow and caching

```
/admin editor ──► /api/admin/posts ──► MongoDB `blogs` collection
                                            │
                       src/lib/blogs.js ◄───┘  (cached, tag: "blogs")
                                            │
         /blog, /blog/[slug], /blog/category, sitemap, llms.txt
```

- [src/lib/blogs.js](../src/lib/blogs.js) is the **public** read layer: published posts only, cached, and it falls back to the bundled `src/data/blogs.json` if MongoDB is unreachable or the collection is empty. The blog cannot go dark because of a database outage.
- [src/lib/blogAdmin.js](../src/lib/blogAdmin.js) is the **admin** layer: never cached, drafts included.
- [src/lib/blogSchema.js](../src/lib/blogSchema.js) is the single definition of a post's shape, used by both.

`src/data/blogs.json` is now a **fallback and seed**, not the source of truth.
It is not updated when you publish from `/admin`.

## Environment variables

See [.env.example](../.env.example). Set every one of them in the Vercel
project as well as in `.env.local`.

Never prefix the admin credentials or the Cloudinary secret with
`NEXT_PUBLIC_` — that prefix inlines a value into the JavaScript bundle, where
every visitor can read it.

In MongoDB Atlas → **Network Access**, allow `0.0.0.0/0`. Vercel's serverless
functions do not have fixed IP addresses, so an IP allowlist will block them.

## Seeding the database

```bash
npm run migrate:blogs -- --dry-run     # report what would change
npm run migrate:blogs                  # insert posts missing from the database
npm run migrate:blogs -- --overwrite   # also update posts already there
```

Matched on slug, safe to re-run, and it never deletes anything. Use
`--overwrite` when `src/data/blogs.json` in git is newer than the database.
