// Dedicated service landing pages (/services/[slug]).
// Each page targets one search intent. Keep metaTitle <= 60 chars and
// metaDescription <= 155 chars. Never add price figures (see project rules).

export const services = [
  {
    slug: "mvp-development",
    name: "MVP Development",
    metaTitle: "MVP Development Company for Startups | WebMavien",
    metaDescription:
      "MVP development company for startups. We scope, design and launch revenue-ready MVPs in 21 days with React, Next.js or Bubble.io. You own all the code.",
    kicker: "MVP Development Company for Startups",
    heading: "Launch Your MVP in",
    headingAccent: "21 Days",
    subheading:
      "From idea to a product real customers can use and pay for, built by senior engineers with a money-back guarantee.",
    intro:
      "WebMavien is an MVP development company that helps founders turn a validated idea into a working product in about 21 days. We scope the one workflow customers will pay for, design it, build it in React, Next.js or Bubble.io, and launch it with analytics, so you learn from real users instead of guessing.",
    highlights: [
      "Scope and launch date agreed in writing before we start",
      "Senior engineers only, no juniors learning on your budget",
      "React, Next.js or Bubble.io, chosen for your goals",
      "100% code and account ownership on delivery",
    ],
    deliverables: [
      { title: "Product Scoping", desc: "We cut your feature list to the core workflow a paying customer needs, with written acceptance criteria." },
      { title: "UX & UI Design", desc: "Wireframes and a clean interface for the main user journey, reviewed with you before build." },
      { title: "Full-Stack Build", desc: "Front end, back end, database, authentication and the integrations your MVP depends on." },
      { title: "Payments & Subscriptions", desc: "Stripe checkout and subscriptions when you charge from day one." },
      { title: "Analytics & Launch", desc: "Deployment, monitoring, analytics and SEO basics so you can measure traction from launch day." },
      { title: "Handover & Support", desc: "Source code, documentation and accounts handed over, plus post-launch support." },
    ],
    stack: ["React", "Next.js", "Node.js", "Bubble.io", "PostgreSQL", "MongoDB", "Stripe", "Vercel"],
    caseStudies: ["zola", "campuna", "fivup-ai"],
    guides: [
      "mvp-development-agency-for-startups-21-days",
      "vibe-coded-app-to-production",
      "startup-mvp-scoping-and-bubble-to-nextjs-migration",
    ],
    faqs: [
      { q: "How long does it take to build an MVP?", a: "Most focused MVPs launch in about 21 days. Larger scopes with several integrations take 21 to 28 days. We agree the timeline in writing before the build starts." },
      { q: "What should be included in an MVP?", a: "Only what a customer needs to complete the core job and pay for it: sign-up, the main workflow, payments if you charge from day one, and basic analytics. Everything else waits for version two." },
      { q: "Should my MVP be built with Bubble.io or React?", a: "Bubble.io is usually faster for validating workflows and marketplaces. React and Next.js are better when SEO, performance, complex logic or investor due diligence matter. We recommend one on your free strategy call." },
      { q: "Do I own the code of my MVP?", a: "Yes. You receive full ownership of the source code, design files, database and every account we set up." },
      { q: "How much does MVP development cost?", a: "It depends on your scope, integrations and stack. After a free strategy call we send a written scope, timeline and tailored quote." },
    ],
  },
  {
    slug: "bubble-io-development",
    name: "Bubble.io Development",
    metaTitle: "Bubble.io Development Agency | WebMavien",
    metaDescription:
      "Bubble.io development agency building SaaS MVPs, marketplaces and internal tools in 21 days, with clean data design, Stripe and API integrations.",
    kicker: "Bubble.io Development Agency",
    heading: "No-Code Apps Built",
    headingAccent: "Like Real Software",
    subheading:
      "SaaS MVPs, marketplaces and business tools on Bubble.io, engineered for performance, clean data and growth.",
    intro:
      "WebMavien is a Bubble.io development agency that builds SaaS MVPs, two-sided marketplaces and internal business tools on Bubble.io in about 21 days. We design the data model, privacy rules and workflows like a software engineering team, so your app stays fast, secure and easy to extend, and can migrate to custom code later if you need it.",
    highlights: [
      "Launch on Bubble.io in about 21 days",
      "Clean database design and privacy rules from day one",
      "Stripe, OpenAI and third-party API integrations",
      "A clear path to React and Next.js when you outgrow no-code",
    ],
    deliverables: [
      { title: "Bubble.io SaaS MVPs", desc: "Subscription products with user accounts, roles, dashboards and Stripe billing." },
      { title: "Marketplaces", desc: "Listings, search, bookings, reviews and split payments for two-sided platforms." },
      { title: "AI-Powered Apps", desc: "OpenAI workflows connected through the API Connector with structured outputs." },
      { title: "Internal Tools & Portals", desc: "Client portals, CRMs and operations dashboards that replace spreadsheets." },
      { title: "Performance Optimisation", desc: "Faster pages and lower workload usage through better data structure and workflows." },
      { title: "Bubble to Code Migration", desc: "A phased move to React and Next.js when SEO, scale or costs require it." },
    ],
    stack: ["Bubble.io", "API Connector", "Stripe", "OpenAI", "Zapier / Make", "Xano", "Next.js (marketing sites)"],
    caseStudies: ["campuna", "zola", "fintalio"],
    guides: [
      "react-vs-bubble-io-for-saas-mvp-2026",
      "startup-mvp-scoping-and-bubble-to-nextjs-migration",
      "two-sided-marketplace-development-guide",
    ],
    faqs: [
      { q: "Is Bubble.io good for building a SaaS or marketplace?", a: "Yes. Bubble.io is well suited to validating SaaS workflows, marketplaces and internal tools quickly. It is less suited to products that depend heavily on SEO, very large data volumes or complex real-time features." },
      { q: "How long does a Bubble.io app take to build?", a: "Most focused Bubble.io MVPs launch in about 21 days. Marketplaces with payments and more complex workflows can take up to 28 days." },
      { q: "Can a Bubble.io app scale?", a: "Bubble.io apps can serve many users when the data model, privacy rules and workflows are designed well. When performance, platform costs or SEO become limits, we migrate to React and Next.js in phases." },
      { q: "Can you fix or improve an existing Bubble.io app?", a: "Yes. We audit existing apps, fix slow workflows and data structure problems, tighten privacy rules and add new features." },
      { q: "Do I own my Bubble.io app?", a: "Yes. The app is built in your own Bubble.io account and you keep full ownership of it, its data and all connected accounts." },
    ],
  },
  {
    slug: "custom-crm-development",
    crossLink: {
      before: "Still running your pipeline from a workbook?",
      anchor: "convert Excel to a web app",
      href: "/services/convert-excel-to-web-app",
      after: "first, then grow into a full CRM.",
    },
    name: "Custom CRM Development",
    metaTitle: "Custom CRM Development Company | WebMavien",
    metaDescription:
      "Custom CRM development for growing teams: pipelines, client portals, automation and integrations built around your process, with no per-seat licences.",
    kicker: "Custom CRM Development Company",
    heading: "A CRM Built Around",
    headingAccent: "How You Work",
    subheading:
      "Replace spreadsheets, scattered tools and rising per-seat licences with one system your team actually uses.",
    intro:
      "WebMavien builds custom CRMs for growing businesses whose process no longer fits spreadsheets or off-the-shelf tools like HubSpot and Salesforce. We combine your customer records, pipelines, client portal, automations and reports in one system designed around your workflow, with no per-seat licence fees and full ownership of your data.",
    highlights: [
      "Built around your real sales and operations process",
      "No per-seat licences as your team grows",
      "Client and partner portals included where needed",
      "Integrations with email, calendars, WhatsApp, Stripe and accounting tools",
    ],
    deliverables: [
      { title: "Unified Customer Record", desc: "Contacts, conversations, deals, bookings, documents and payments in one profile." },
      { title: "Pipelines & Workflows", desc: "Stages, tasks and approvals that match how your team actually sells and delivers." },
      { title: "Client & Partner Portals", desc: "Secure logins where customers upload files, book slots, approve work and track progress." },
      { title: "Automation", desc: "Lead routing, reminders, follow-ups, invoices and review requests that run on their own." },
      { title: "Reporting Dashboards", desc: "Live pipeline, revenue and team metrics without manual spreadsheet exports." },
      { title: "Data Migration", desc: "Clean import of contacts, deals and history from spreadsheets, HubSpot or Salesforce." },
    ],
    stack: ["React", "Next.js", "Node.js", "Bubble.io", "PostgreSQL", "Google Workspace / Microsoft 365", "WhatsApp Business", "Stripe", "Xero / QuickBooks"],
    caseStudies: ["zola", "united-mercy", "cvb-office"],
    guides: [
      "custom-crm-development-vs-hubspot-salesforce-cost",
      "when-to-build-custom-crm-workflows-automation",
    ],
    faqs: [
      { q: "When is a custom CRM better than HubSpot or Salesforce?", a: "When your workflows do not fit standard deal stages, you need a client portal, or per-seat licences and add-on tools keep growing. Small teams with standard sales processes are often better served by off-the-shelf CRMs." },
      { q: "How long does it take to build a custom CRM?", a: "A focused first version with customer records, pipelines, automations and one portal or integration typically takes about 3 to 6 weeks." },
      { q: "Can you migrate our data from HubSpot, Salesforce or spreadsheets?", a: "Yes. We export, clean and import contacts, companies, deals, notes and activity history so your team starts with complete records." },
      { q: "Can a custom CRM integrate with our existing tools?", a: "Yes. Common integrations include Gmail, Outlook, Google Calendar, Slack, WhatsApp, Stripe and accounting tools such as Xero and QuickBooks." },
      { q: "Do we own the CRM and our data?", a: "Yes. Your company owns the source code, database and infrastructure, with no licence fees per user." },
    ],
  },
  {
    slug: "business-process-automation",
    crossLink: {
      before: "If the process you want to automate lives in a spreadsheet, you can",
      anchor: "convert Excel to a web app",
      href: "/services/convert-excel-to-web-app",
      after: "as the first step.",
    },
    name: "Business Process Automation",
    metaTitle: "Business Process Automation Services | WebMavien",
    metaDescription:
      "Business process automation that removes manual data entry: connected tools, automated workflows, AI document processing and live reports, built fast.",
    kicker: "Business Process Automation Services",
    heading: "Automate the Work",
    headingAccent: "That Slows You Down",
    subheading:
      "Connect your tools, remove manual data entry and let routine work run itself, so your team can focus on customers.",
    intro:
      "WebMavien builds business process automation for teams that lose hours to copying data between tools, chasing approvals and building reports by hand. We map your workflows, connect the apps you already use, add AI where it saves real time, and deliver reliable automations and internal tools that run without anyone remembering to do them.",
    highlights: [
      "Workflows mapped and automated around how your team really works",
      "Connects the tools you already use instead of replacing them",
      "AI for reading documents, emails and forms where it saves time",
      "Monitoring and alerts so automations never fail silently",
    ],
    deliverables: [
      { title: "Workflow Automation", desc: "Lead routing, approvals, onboarding steps, reminders and follow-ups that run automatically." },
      { title: "Tool Integrations", desc: "Connect CRMs, spreadsheets, accounting, email, calendars and messaging apps through their APIs." },
      { title: "AI Document Processing", desc: "Extract data from invoices, forms, emails and PDFs and send it to the right system." },
      { title: "Automated Reporting", desc: "Live dashboards and scheduled reports instead of weekly spreadsheet exports." },
      { title: "Internal Tools", desc: "Simple portals and admin tools that replace fragile spreadsheets and manual checklists." },
      { title: "Automation Rescue", desc: "Audit and rebuild unreliable Zapier or Make automations into stable, monitored workflows." },
    ],
    stack: ["Node.js", "Next.js", "Bubble.io", "Zapier / Make", "n8n", "OpenAI", "Google Workspace / Microsoft 365", "Slack", "Xero / QuickBooks"],
    caseStudies: ["zola", "fintalio"],
    guides: [
      "ai-agents-business-process-automation",
      "when-to-build-custom-crm-workflows-automation",
      "custom-crm-development-vs-hubspot-salesforce-cost",
    ],
    faqs: [
      { q: "What business processes can be automated?", a: "Repetitive, rule-based work is the best fit: lead routing, data entry between tools, approvals, reminders, invoicing, onboarding steps, document processing and reporting." },
      { q: "Do I need to replace my existing software?", a: "Usually not. We connect the tools you already use through their APIs and only build new software where a gap or spreadsheet is slowing your team down." },
      { q: "Should I use Zapier and Make or a custom automation?", a: "No-code tools such as Zapier and Make are great for simple, low-volume workflows. Custom automations are better when workflows are complex, business-critical, high-volume or need proper error handling and monitoring." },
      { q: "How long does an automation project take?", a: "Focused automations can go live within days. A larger set of connected workflows or an internal tool typically takes about 2 to 4 weeks, delivered in milestones." },
      { q: "What happens if an automation fails?", a: "We build in error handling, retries, logging and alerts, so failures are caught and fixed quickly instead of going unnoticed." },
    ],
  },
  {
    slug: "nextjs-ecommerce-development",
    name: "Next.js E-Commerce Development",
    metaTitle: "Next.js E-Commerce Development Agency | WebMavien",
    metaDescription:
      "Next.js e-commerce agency building fast custom and headless stores with Apple Pay, Stripe, Product schema and strong Core Web Vitals for higher sales.",
    kicker: "Next.js E-Commerce Development Agency",
    heading: "Online Stores Built",
    headingAccent: "to Convert",
    subheading:
      "Fast custom and headless storefronts that rank, load instantly on mobile and turn visitors into customers.",
    intro:
      "WebMavien is a Next.js e-commerce agency that builds fast custom and headless online stores for growing brands. We design mobile-first storefronts with express wallet checkout, complete Product structured data and strong Core Web Vitals, so your store ranks better in search and converts more of the traffic you already pay for.",
    highlights: [
      "Fast mobile pages that pass Core Web Vitals",
      "Apple Pay, Google Pay and Stripe express checkout",
      "Custom or headless Shopify on a Next.js front end",
      "Technical SEO and Product schema built in",
    ],
    deliverables: [
      { title: "Custom Storefronts", desc: "Distinctive Next.js stores designed around your brand, products and buying journey." },
      { title: "Headless Shopify", desc: "Keep Shopify's admin and checkout with a faster, fully custom Next.js front end." },
      { title: "Checkout Optimisation", desc: "Guest checkout, wallet payments, clear delivery costs and shorter forms." },
      { title: "E-Commerce SEO", desc: "Clean URLs, Product and Breadcrumb schema, crawlable categories and fast pages." },
      { title: "Order Automation", desc: "Automatic confirmations, stock updates and delivery integrations." },
      { title: "Migrations", desc: "Move from Shopify themes, WooCommerce or social DM selling without losing SEO." },
    ],
    stack: ["Next.js", "React", "Node.js", "Shopify Storefront API", "Stripe", "Apple Pay / Google Pay", "MongoDB", "Vercel"],
    caseStudies: ["pure-clay"],
    guides: [
      "agentic-commerce-ai-shopping-agents-guide",
      "shopify-vs-custom-nextjs-ecommerce-2026",
      "ecommerce-seo-and-checkout-conversion-optimization",
    ],
    faqs: [
      { q: "Is Next.js good for e-commerce?", a: "Yes. Next.js supports fast server-rendered and static pages, image optimisation and full control over metadata and structured data, which improve both conversion rates and search rankings." },
      { q: "Should I use Shopify or a custom Next.js store?", a: "Shopify is great for launching quickly with standard products. A custom or headless Next.js store makes sense when speed, SEO control, custom product logic or app fees start limiting growth." },
      { q: "What is headless Shopify?", a: "Headless Shopify uses Shopify for products, inventory, orders and checkout while a separate Next.js front end renders the storefront through Shopify's Storefront API." },
      { q: "Can you migrate my store without losing SEO?", a: "Yes. We map and redirect every product, collection and content URL, carry over metadata and structured data, and monitor Search Console after launch." },
      { q: "How long does it take to build a custom online store?", a: "A focused custom or headless storefront typically launches in about 3 to 6 weeks, depending on catalogue size, integrations and checkout requirements." },
    ],
  },
  {
    slug: "ai-saas-development",
    name: "AI SaaS Development",
    metaTitle: "AI SaaS Development Company | WebMavien",
    metaDescription:
      "AI SaaS development company building defensible AI products: RAG on your data, structured AI workflows, integrations and Stripe billing, in weeks.",
    kicker: "AI SaaS Development Company",
    heading: "AI Products Customers",
    headingAccent: "Keep Paying For",
    subheading:
      "Not another chatbot wrapper: AI workflows grounded in your customers' data, built to retain users and protect margins.",
    intro:
      "WebMavien is an AI SaaS development company that builds AI products around a real workflow, not a chat box. We combine retrieval over your customers' data, structured AI outputs, integrations with the tools they already use and cost controls that protect your margins, and we launch a focused AI MVP in about 21 to 28 days.",
    highlights: [
      "Retrieval-augmented generation (RAG) on your customers' data",
      "Structured, validated AI outputs instead of plain chat",
      "OpenAI, Anthropic or Google models, swappable by design",
      "Usage tracking and cost controls from day one",
    ],
    deliverables: [
      { title: "AI MVPs", desc: "A focused AI product built around one painful, repeated job for one type of customer." },
      { title: "RAG Pipelines", desc: "Document ingestion, embeddings and vector search with pgvector or a vector database." },
      { title: "AI Workflow Automation", desc: "Multi-step workflows that extract, decide, write back and notify." },
      { title: "AI Features in Existing Products", desc: "Add summarisation, classification, drafting or search to your current app." },
      { title: "Billing & Usage Limits", desc: "Stripe subscriptions with per-plan usage limits that match model costs." },
      { title: "Evaluation & Monitoring", desc: "Test sets, quality checks and cost dashboards so results stay reliable." },
    ],
    stack: ["Next.js", "Node.js", "OpenAI", "Anthropic", "PostgreSQL + pgvector", "Bubble.io", "Stripe", "Vercel"],
    caseStudies: ["fintalio", "fivup-ai"],
    guides: [
      "how-to-build-ai-saas-mvp-in-21-days",
      "ai-wrapper-vs-defensible-ai-saas-2026",
      "ai-agents-business-process-automation",
    ],
    faqs: [
      { q: "How long does it take to build an AI SaaS MVP?", a: "A focused AI SaaS MVP with retrieval, one structured workflow, one integration and billing typically launches in about 21 to 28 days." },
      { q: "What makes an AI product defensible?", a: "Proprietary context from your customers' data, structured workflows that complete a job, deep integrations with existing tools and unit economics that stay profitable as usage grows." },
      { q: "Do I need to train my own AI model?", a: "Usually not. Hosted models combined with retrieval over your data and well-designed structured outputs are enough for most products. Custom training only makes sense later, with proprietary data and a proven use case." },
      { q: "Which AI models do you use?", a: "We work with OpenAI, Anthropic and Google models and design products so models can be swapped or mixed as quality and pricing change." },
      { q: "How do you keep AI costs under control?", a: "We cache repeated requests, route simple tasks to smaller models, limit context to relevant data, set usage caps per plan and track cost per customer." },
    ],
  },
  {
    slug: "react-nextjs-development",
    name: "React & Next.js Development",
    metaTitle: "React & Next.js Development Agency | WebMavien",
    metaDescription:
      "React and Next.js development agency building fast, SEO-friendly websites and web apps in 21 days, with clean code you own and strong Core Web Vitals.",
    kicker: "React & Next.js Development Agency",
    heading: "Fast Websites & Apps",
    headingAccent: "Built in Next.js",
    subheading:
      "Custom-coded React and Next.js websites, SaaS platforms and dashboards that load fast, rank well and scale.",
    intro:
      "WebMavien is a React and Next.js development agency building custom websites, SaaS platforms and web applications for startups and growing businesses. Every project is custom-coded, server-rendered for SEO and tuned for Core Web Vitals, and you receive a clean, documented codebase that any React developer can extend.",
    highlights: [
      "Custom code, no page builders or bloated themes",
      "Server rendering and structured data for SEO and AI search",
      "Core Web Vitals tuned for mobile",
      "Clean, documented code you fully own",
    ],
    deliverables: [
      { title: "Marketing Websites", desc: "Fast, conversion-focused company websites with a CMS or content files your team can edit." },
      { title: "SaaS Platforms", desc: "Multi-tenant apps with authentication, roles, dashboards and Stripe billing." },
      { title: "Web Applications", desc: "Portals, dashboards and internal tools with real-time features and integrations." },
      { title: "API & Back End", desc: "Node.js APIs, databases, background jobs and third-party integrations." },
      { title: "Performance & SEO", desc: "Server rendering, image optimisation, metadata and schema for search and AI engines." },
      { title: "Rebuilds & Migrations", desc: "Move from WordPress, page builders or Bubble.io to Next.js without losing rankings." },
    ],
    stack: ["React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS", "PostgreSQL", "MongoDB", "Vercel"],
    caseStudies: ["pure-clay", "cvb-insurance"],
    guides: [
      "vibe-coded-app-to-production",
      "react-vs-bubble-io-for-saas-mvp-2026",
      "multi-tenant-saas-stripe-billing-architecture",
    ],
    faqs: [
      { q: "Why choose Next.js for a website or web app?", a: "Next.js combines React with server rendering, static generation, routing and API routes, which gives fast pages, strong SEO and one codebase for front end and back end." },
      { q: "How long does a React or Next.js website take?", a: "A focused business website or web app typically launches in about 21 days. Larger platforms with many integrations take longer and are delivered in milestones." },
      { q: "Can you migrate my WordPress site to Next.js?", a: "Yes. We rebuild the site in Next.js, move your content, keep or redirect every URL and carry over metadata so you keep your search rankings." },
      { q: "Will my team be able to update the website?", a: "Yes. We set up a content management option that fits your team, from a headless CMS to simple content files." },
      { q: "Do I own the code?", a: "Yes. You receive the full source code, documentation and access to every account on delivery." },
    ],
  },
  {
    slug: "marketplace-development",
    name: "Marketplace Development",
    metaTitle: "Marketplace Development Company | WebMavien",
    metaDescription:
      "Marketplace development company building two-sided platforms with listings, bookings, reviews and Stripe Connect split payments, launched in weeks.",
    kicker: "Two-Sided Marketplace Development Company",
    heading: "Marketplaces Where",
    headingAccent: "Both Sides Win",
    subheading:
      "Listings, search, bookings, reviews and split payments, built so buyers and sellers have a reason to stay.",
    intro:
      "WebMavien builds two-sided marketplaces that connect buyers and sellers, or customers and service providers. We launch with the five modules every marketplace needs (accounts, listings and search, booking or ordering, split payments and reviews) on Bubble.io or Next.js, with Stripe Connect handling seller onboarding and payouts.",
    highlights: [
      "The five core marketplace modules in your first release",
      "Stripe Connect split payments and seller payouts",
      "Trust features that reduce platform leakage",
      "Bubble.io for speed or Next.js for SEO and scale",
    ],
    deliverables: [
      { title: "Buyer & Seller Accounts", desc: "Separate onboarding flows, verification and public profiles." },
      { title: "Listings & Search", desc: "Listing creation with photos and availability, plus filters by location, category, date or price." },
      { title: "Bookings & Orders", desc: "Instant booking, request-to-book, quotes or cart checkout, depending on your model." },
      { title: "Split Payments", desc: "Stripe Connect payments, platform fees, refunds and automated payouts." },
      { title: "Reviews & Messaging", desc: "Two-way reviews, on-platform messaging and notifications that build trust." },
      { title: "Admin & Moderation", desc: "Tools to approve listings, resolve disputes and view transactions." },
    ],
    stack: ["Bubble.io", "Next.js", "Node.js", "Stripe Connect", "PostgreSQL", "Google Maps", "Algolia / search"],
    caseStudies: ["campuna", "united-mercy"],
    guides: [
      "two-sided-marketplace-development-guide",
      "react-vs-bubble-io-for-saas-mvp-2026",
    ],
    faqs: [
      { q: "What features does a marketplace MVP need?", a: "Accounts and profiles for both sides, listings with search, a booking or ordering flow, split payments and payouts, and reviews and messaging, plus a simple admin panel." },
      { q: "How do marketplace payments work?", a: "Most marketplaces use Stripe Connect, which collects the buyer's payment, deducts the platform fee and pays the seller's connected account, while handling seller verification and payouts." },
      { q: "How long does it take to build a marketplace?", a: "A focused marketplace MVP with the five core modules typically takes about 4 to 8 weeks, depending on payment complexity and integrations." },
      { q: "Should I build my marketplace on Bubble.io or Next.js?", a: "Bubble.io is a strong choice for validating a marketplace quickly. Next.js is better when SEO for listing pages, performance and complex logic are central to growth." },
      { q: "How do you stop buyers and sellers going around the platform?", a: "By giving both sides value they only get on the platform: payment protection, reviews that count only for on-platform transactions, useful seller tools and contact details revealed after booking." },
    ],
  },
  {
    slug: "convert-excel-to-web-app",
    name: "Excel to Web App Development",
    metaTitle: "Convert Excel to Web App | Custom Spreadsheet Software | WebMavien",
    metaDescription:
      "We turn your Excel spreadsheets into secure web apps with logins, forms, live dashboards and automation. Fixed price, full code ownership.",
    kicker: "Excel to Web App Development",
    heading: "Convert Your Excel Spreadsheet Into a",
    headingAccent: "Custom Web App",
    subheading:
      "Your business runs on spreadsheets, but they slow you down. We turn them into a secure web app with logins, simple forms, live dashboards and automation, built around how your team really works.",
    intro:
      "WebMavien converts the spreadsheets your business depends on into secure, custom web applications. Your sheets become proper database tables, your formulas become business rules, and your team gets logins, guided forms and live dashboards in the browser. We import your existing data, run the new app alongside the old file until you trust it, and hand over full ownership of the code.",
    // Two hero actions and a trust line, as set out in the brief.
    heroCta: { text: "Get a Free Spreadsheet Review", link: "/contact" },
    heroSecondary: { text: "See How It Works", link: "#process" },
    heroTrust: "100+ web apps built since 2020 · Fixed-price milestones · You own the code",
    timeline: "3–8 weeks",
    processHeading: "How We Convert Your Spreadsheet",
    highlights: [
      "Built around the workflow your spreadsheet already describes",
      "Your existing data imported and cleaned before launch",
      "Role-based logins, so prices, salaries and margins stay private",
      "Full code ownership, with no per-user software fees",
    ],
    // Section 2 of the brief: the problem, as six cards.
    problems: {
      heading: "Is Your Spreadsheet Holding Your Business Back?",
      items: [
        { title: "Version chaos", desc: "Many copies emailed around, and nobody knows which one is right." },
        { title: "Hours of copy-paste", desc: "Staff move data by hand every week." },
        { title: "Hidden mistakes", desc: "One wrong formula breaks your totals." },
        { title: "No access control", desc: "Everyone can see prices, salaries and margins." },
        { title: "Slow and fragile", desc: "Big files crash, and only one person knows how it works." },
        { title: "No customer access", desc: "Clients cannot log in to see their orders or status." },
      ],
    },
    // Section 3: what you get instead. Also feeds the Service schema catalogue.
    deliverablesHeading: "What You Get Instead",
    deliverables: [
      { title: "Secure Logins With Roles", desc: "Separate access for owner, manager, staff and customer, so each person sees only what they should." },
      { title: "Smart Forms", desc: "Dropdowns, required fields and validation that stop bad data before it is saved." },
      { title: "Live Dashboards and Reports", desc: "Totals and status that are always current, with no weekly rebuild by hand." },
      { title: "Automatic Emails and Invoices", desc: "Reminders, status updates and invoices sent by the app instead of by someone remembering." },
      { title: "Customer or Partner Portal", desc: "Optional logins so clients can check their own orders, bookings or job status." },
      { title: "Works on Any Device", desc: "Any modern browser, on desktop, tablet or phone, with nothing to install." },
      { title: "Full Change History", desc: "A log of who changed what and when, so a wrong edit is never a mystery." },
      { title: "Export to Excel or CSV", desc: "Your team and your accountant can still pull the data into a spreadsheet whenever they need it." },
    ],
    // Section 4: a six-step process specific to a spreadsheet conversion.
    processSteps: [
      { week: "Step 1", title: "Map your spreadsheet", desc: "We go through every sheet, column and formula to understand what the file actually does." },
      { week: "Step 2", title: "Find the core workflow", desc: "We identify the one process that matters most, so the first release solves a real problem." },
      { week: "Step 3", title: "Design the database and user roles", desc: "Sheets become related tables, and we agree who is allowed to see and change each part." },
      { week: "Step 4", title: "Design simple screens", desc: "Clear forms and dashboards for each role, reviewed with you before any code is written." },
      { week: "Step 5", title: "Build the app and import your data", desc: "We build the app and bring your existing spreadsheet records across, cleaned and checked." },
      { week: "Step 6", title: "Launch side by side, then switch off the old file", desc: "Both run together until you trust the app, then the spreadsheet is retired for good." },
    ],
    // Section 5: the same comparison as the guide this page links to.
    comparison: {
      heading: "Excel vs Custom Web App",
      intro: "The same comparison we use in our guide to turning a spreadsheet into a web app.",
      columns: ["Feature", "Excel Spreadsheet", "Custom Web App"],
      rows: [
        ["Working together", 'Shared files, version clashes, "who changed this?"', "Everyone works on the same live data"],
        ["Access control", "Whole file or nothing", "Each role sees only its own screens and data"],
        ["Data entry", "Free typing in any cell", "Forms with dropdowns and checks that stop bad data"],
        ["Reports", "Built by hand, often weekly", "Live dashboards, always up to date"],
        ["Automation", "Manual copy-paste, macros that break", "Automatic emails, reminders, invoices and status updates"],
        ["Mobile use", "Hard to use on a phone", "Works in any browser, on any device"],
        ["History", "Hard to see who changed what", "Full log of every change"],
      ],
    },
    // Section 6: who it is for.
    audience: {
      heading: "Built for Businesses That Run on Spreadsheets",
      intro: "If one of these is currently a workbook, it is a good candidate for conversion.",
      items: [
        { title: "Order and inventory tracking", desc: "Stock levels, suppliers and order status in one place instead of several tabs." },
        { title: "Bookings and scheduling", desc: "Appointments, resources and availability without double-booking." },
        { title: "Client and project tracking", desc: "Every client, project and deadline visible to the people who need it." },
        { title: "Quotes and invoicing", desc: "Quotes that become invoices, numbered and sent automatically." },
        { title: "Field service jobs", desc: "Jobs assigned, updated from a phone on site and closed off with photos or notes." },
        { title: "Internal approvals", desc: "Requests that move through the right people, with a record of each decision." },
      ],
    },
    // Section 7: pricing, stated without figures, per project rules.
    pricing: {
      heading: "Fixed Price, Clear Milestones",
      body: "Every project is fixed price. Before we start, you get a written proposal with the scope, timeline and price for each milestone. No hourly surprises. You fully own the code.",
    },
    finalCta: {
      heading: "Send Us Your Spreadsheet",
      body: "Share your spreadsheet and how your team uses it. We'll reply with a clear plan and a fixed-price proposal.",
      buttonText: "Get a Free Spreadsheet Review",
    },
    stack: ["React", "Next.js", "Node.js", "PostgreSQL", "MongoDB", "Prisma", "Tailwind CSS", "Vercel", "SheetJS"],
    // No case studies are listed: the brief asked for no client proof on this page.
    caseStudies: [],
    guides: ["turn-excel-spreadsheet-into-web-app", "excel-crm-vs-custom-crm"],
    faqs: [
      { q: "Can you turn my Excel spreadsheet into a web app?", a: "Yes. Your sheets become database tables, your formulas become business rules, and your team gets logins, forms and dashboards in the browser. We import your existing data so nothing is lost." },
      { q: "How long does it take?", a: "A focused app with one main workflow often takes 3 to 8 weeks. Bigger systems with several roles or a customer portal take longer." },
      { q: "Will I lose my data?", a: "No. We clean and import your existing spreadsheet data before launch." },
      { q: "Do I own the code?", a: "Yes. You get full code ownership when the project is done." },
      { q: "Is this better than a no-code tool?", a: "No-code tools are fine for small internal tools, but you pay per user and are limited by the platform. A custom web app has no per-user software fees and grows with your business." },
      { q: "Can I still export to Excel?", a: "Yes. We add CSV/Excel export so your team or accountant can still use spreadsheets when needed." },
    ],
  },
  {
    slug: "cloud-vps-deployment",
    name: "Cloud & VPS Deployment",
    metaTitle: "Cloud & VPS Deployment Services (Vercel, Render, Hostinger) | WebMavien",
    metaDescription:
      "Production deployment on non-VPS cloud platforms (Vercel, Render) and VPS servers (Hostinger, Strato, IONOS, Hetzner) with SSL, CI/CD and full ownership.",
    kicker: "Cloud, VPS & Managed Hosting Deployment",
    heading: "Production Deployment on",
    headingAccent: "Cloud & VPS",
    subheading:
      "Whether you prefer serverless cloud hosting like Vercel and Render or a dedicated VPS on Hostinger, Strato, or IONOS, we configure fast, secure infrastructure you own 100%.",
    intro:
      "Choosing and configuring the right hosting stack is critical for speed, EU/US data compliance, and predictable operating costs. WebMavien handles end-to-end deployment for both non-VPS managed platforms (Vercel, Render, Cloudflare, Railway) and Linux VPS servers (Hostinger, Strato, IONOS, Hetzner, DigitalOcean, AWS) — including reverse proxies, SSL, automated CI/CD, database backups, and domain/DNS setup directly in your own accounts.",
    highlights: [
      "Non-VPS managed cloud: Vercel, Render, Cloudflare, Railway & Netlify",
      "VPS & European/US hosting: Hostinger, Strato, IONOS, Hetzner & AWS",
      "Automated GitHub CI/CD, Docker, Nginx, PM2, SSL & zero-downtime releases",
      "100% account ownership — deployed directly under your billing and credentials",
    ],
    deliverables: [
      { title: "Non-VPS Managed Cloud", desc: "Serverless and PaaS deployments on Vercel, Render, Railway, and Cloudflare with edge caching and preview environments." },
      { title: "VPS Server Provisioning", desc: "Hardened Ubuntu/Debian VPS setup on Hostinger, Strato, IONOS, Hetzner, or DigitalOcean with Nginx, PM2, and Docker." },
      { title: "Automated CI/CD Pipelines", desc: "GitHub Actions and push-to-deploy workflows so updates ship reliably without manual SSH steps." },
      { title: "Domains, DNS & SSL", desc: "Custom domain routing, Cloudflare DNS, automated Let's Encrypt SSL certificates, and HTTP/2+ security headers." },
      { title: "Database & Storage Hosting", desc: "Managed or self-hosted PostgreSQL, MongoDB, Redis, and Cloudinary/S3 media storage with automated backups." },
      { title: "Monitoring & Handover", desc: "Uptime alerts, log management, firewall hardening, and full root/account handover documentation." },
    ],
    stack: ["Vercel", "Render", "Hostinger VPS", "Strato", "IONOS", "Hetzner", "Docker", "Nginx", "Cloudflare", "GitHub Actions"],
    caseStudies: ["campuna", "cvb-office", "zola"],
    guides: [
      "vibe-coded-app-to-production",
      "how-to-choose-web-development-agency",
    ],
    faqs: [
      { q: "What is the difference between non-VPS (Vercel, Render) and VPS hosting (Hostinger, Strato, IONOS)?", a: "Non-VPS platforms like Vercel and Render manage scaling, SSL, and deployments automatically with minimal server maintenance. VPS providers like Hostinger, Strato, and IONOS give you a dedicated virtual server with predictable flat monthly costs, full Linux root control, and EU/German data residency options." },
      { q: "Can you deploy Next.js, Node.js, or full-stack apps to Hostinger, Strato, or IONOS?", a: "Yes. We regularly deploy Next.js, React, Node.js, and Python/Docker backends on Hostinger VPS, Strato, and IONOS servers using Nginx reverse proxies, PM2 or Docker Compose, automated SSL, and GitHub CI/CD." },
      { q: "Do we keep ownership of our hosting and domain accounts?", a: "Always. Everything is provisioned inside your own Vercel, Render, Hostinger, Strato, IONOS, or cloud accounts so you never face agency lock-in." },
      { q: "Can you migrate an existing app from Vercel/Render to a VPS (or vice versa)?", a: "Yes. We handle zero-downtime migrations between managed cloud platforms and VPS providers, including databases, environment variables, DNS cutover, and SSL." },
    ],
  },
];

export function getServiceBySlug(slug) {
  return services.find((s) => s.slug === slug) || null;
}
