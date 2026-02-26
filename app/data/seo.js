export const lessons = [
  {
    slug: "how-search-engines-work",
    title: "How Search Engines Work",
    description:
      "Understand how crawlers discover pages, how indexing works, and what signals determine your ranking.",
    content: [
      {
        type: "paragraph",
        text: "Before you can optimize for search engines, you need to understand what they actually do. Google, Bing, and others operate in three stages: crawling, indexing, and ranking. Each stage is a filter. If your page fails at any stage, it simply won't appear in search results -- no matter how good your content is.",
      },
      {
        type: "heading",
        level: 2,
        text: "Crawling: How Search Engines Discover Pages",
      },
      {
        type: "paragraph",
        text: "Search engines use automated programs called crawlers (or spiders) to discover new and updated pages on the web. Googlebot, for example, starts with a list of known URLs and follows every link it finds. It also reads your sitemap.xml to discover pages that might not be linked from anywhere. If Googlebot can't reach a page -- because of broken links, JavaScript rendering issues, or robots.txt rules -- that page effectively doesn't exist to Google.",
      },
      {
        type: "callout",
        variant: "info",
        text: "Googlebot has a 'crawl budget' -- the number of pages it will crawl on your site in a given time window. Large sites with thousands of pages need to be strategic about which pages get crawled first.",
      },
      {
        type: "heading",
        level: 2,
        text: "Indexing: Making Sense of Your Content",
      },
      {
        type: "paragraph",
        text: "Once a page is crawled, the search engine processes its content and stores it in a massive database called the index. During indexing, Google analyzes the page title, meta description, headings, body text, images, and structured data. It tries to understand what the page is about and how it relates to other pages. Pages that are thin, duplicated, or blocked by noindex directives won't make it into the index.",
      },
      {
        type: "code",
        language: "html",
        code: '<!-- This tells search engines NOT to index this page -->\n<meta name="robots" content="noindex, nofollow">\n\n<!-- This is the default: index and follow all links -->\n<meta name="robots" content="index, follow">',
        caption: "Controlling indexing with the robots meta tag",
      },
      {
        type: "heading",
        level: 2,
        text: "Ranking: Deciding Who Shows Up First",
      },
      {
        type: "paragraph",
        text: "Ranking is where it gets competitive. Google uses hundreds of signals to determine the order of search results. The most important ones include: content relevance (does the page answer the query?), backlinks (do other reputable sites link to it?), page experience (is it fast, mobile-friendly, and secure?), and freshness (is the content up to date?). As a design engineer, you have direct control over page experience and content structure -- two powerful levers.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Content relevance -- Does the page match the user's search intent?",
          "Backlinks -- How many quality sites link to this page?",
          "Page experience -- Core Web Vitals, HTTPS, no intrusive interstitials",
          "Mobile-friendliness -- Does the page work well on phones?",
          "Freshness -- Is the content recently updated?",
          "Structured data -- Does the page provide machine-readable context?",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Rendering: The JavaScript Problem",
      },
      {
        type: "paragraph",
        text: "Modern web apps built with React, Vue, or Angular often render content on the client side. This creates a problem: when Googlebot first fetches your page, it may see an empty div and a bundle of JavaScript. Google does execute JavaScript, but it queues pages for rendering and processes them later -- sometimes days later. This delay means your content might not get indexed quickly, or at all if the rendering fails. Server-side rendering (SSR) or static site generation (SSG) solves this by delivering fully-rendered HTML to crawlers immediately.",
      },
      {
        type: "comparison",
        bad: {
          code: '<div id="root"></div>\n<script src="/bundle.js"></script>\n<!-- Content rendered only after JS executes -->',
          label: "Client-side only",
        },
        good: {
          code: '<div id="root">\n  <h1>10 Tips for Better SEO</h1>\n  <p>Search engine optimization starts with...</p>\n</div>\n<script src="/bundle.js"></script>\n<!-- Content visible in initial HTML -->',
          label: "Server-rendered HTML",
        },
        explanation:
          "Server-rendered pages give crawlers immediate access to your content without waiting for JavaScript execution. This leads to faster, more reliable indexing.",
      },
    ],
    quiz: [
      {
        type: "multiple-choice",
        question:
          "What is the correct order of how search engines process a web page?",
        options: [
          "Crawling, Indexing, Ranking",
          "Indexing, Crawling, Ranking",
          "Ranking, Crawling, Indexing",
          "Crawling, Ranking, Indexing",
        ],
        correct: 0,
        explanation:
          "Search engines first crawl (discover) a page, then index (process and store) its content, and finally rank it against other pages for relevant queries.",
      },
      {
        type: "explain-this",
        prompt:
          "Explain why a single-page application (SPA) with client-side rendering can have SEO problems, and what solutions exist.",
        keyPoints: [
          "Googlebot sees an empty HTML shell before JavaScript executes",
          "Google queues JavaScript rendering, causing delays in indexing",
          "SSR (server-side rendering) or SSG (static site generation) deliver full HTML to crawlers immediately",
        ],
      },
      {
        type: "code-review",
        code: '<meta name="robots" content="noindex">\n<title>Our Best Products</title>\n<meta name="description" content="Browse our top-selling products with great deals.">',
        question: "What's wrong with this code?",
        issues: [
          "The noindex directive tells search engines not to index this page at all",
          "The title and description are useless because the page will never appear in search results",
        ],
        betterVersion:
          '<meta name="robots" content="index, follow">\n<title>Our Best Products | Acme Store</title>\n<meta name="description" content="Browse our top-selling products with great deals.">',
      },
    ],
  },
  {
    slug: "technical-seo",
    title: "Technical SEO",
    description:
      "Master meta tags, canonical URLs, structured data with JSON-LD, robots.txt, and sitemaps.",
    content: [
      {
        type: "paragraph",
        text: "Technical SEO is the foundation that makes everything else work. You can write the best content in the world, but if your meta tags are wrong, your canonical URLs are misconfigured, or your structured data is invalid, search engines will struggle to understand and surface your pages. This lesson covers the critical technical elements every design engineer should know.",
      },
      {
        type: "heading",
        level: 2,
        text: "Meta Tags That Actually Matter",
      },
      {
        type: "paragraph",
        text: "There are dozens of meta tags, but only a handful genuinely affect SEO. The title tag is the single most important on-page SEO element -- it appears in search results and browser tabs. The meta description doesn't directly affect ranking but controls what users see in the snippet, which impacts click-through rate. The viewport meta tag is essential for mobile-friendliness. Everything else is secondary.",
      },
      {
        type: "code",
        language: "html",
        code: '<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>Complete Guide to Technical SEO | Refresh</title>\n  <meta name="description" content="Learn how to implement meta tags, canonical URLs, structured data, and sitemaps for better search engine visibility.">\n  <link rel="canonical" href="https://refresh.dev/guides/technical-seo">\n  <meta name="robots" content="index, follow">\n</head>',
        caption: "The essential meta tags for every page",
      },
      {
        type: "callout",
        variant: "tip",
        text: "Keep your title tag under 60 characters and your meta description under 155 characters. Google truncates anything longer, which looks sloppy in search results.",
      },
      {
        type: "heading",
        level: 2,
        text: "Canonical URLs: Solving Duplicate Content",
      },
      {
        type: "paragraph",
        text: "Canonical URLs tell search engines which version of a page is the 'official' one. This matters when the same content is accessible at multiple URLs -- for example, with and without trailing slashes, with query parameters, or across HTTP and HTTPS. Without a canonical tag, Google might index all versions and split your ranking authority between them. Always set an explicit canonical URL on every page.",
      },
      {
        type: "comparison",
        bad: {
          code: "<!-- No canonical tag -->\n<!-- These all show the same content: -->\n<!-- /products -->\n<!-- /products/ -->\n<!-- /products?ref=homepage -->\n<!-- Google sees 3 different pages -->",
          label: "Missing canonical",
        },
        good: {
          code: '<!-- On ALL versions of the page: -->\n<link rel="canonical" href="https://example.com/products">\n<!-- Google knows this is the single authoritative URL -->',
          label: "Explicit canonical",
        },
        explanation:
          "A canonical tag consolidates ranking signals to a single URL. Without it, search engines may treat URL variations as separate pages, diluting your authority.",
      },
      {
        type: "heading",
        level: 2,
        text: "Structured Data with JSON-LD",
      },
      {
        type: "paragraph",
        text: "Structured data helps search engines understand the meaning of your content, not just the text. Using JSON-LD (JavaScript Object Notation for Linked Data), you can tell Google that a page is an article, a product, a recipe, an FAQ, or a person. This enables rich results in search -- star ratings, FAQ dropdowns, breadcrumb trails, and more. Google recommends JSON-LD over microdata or RDFa.",
      },
      {
        type: "code",
        language: "json",
        code: '{\n  "@context": "https://schema.org",\n  "@type": "Article",\n  "headline": "Complete Guide to Technical SEO",\n  "author": {\n    "@type": "Person",\n    "name": "Jane Doe"\n  },\n  "datePublished": "2025-09-15",\n  "dateModified": "2026-01-20",\n  "description": "Learn how to implement technical SEO for modern web applications.",\n  "publisher": {\n    "@type": "Organization",\n    "name": "Refresh",\n    "logo": {\n      "@type": "ImageObject",\n      "url": "https://refresh.dev/logo.png"\n    }\n  }\n}',
        caption: "JSON-LD structured data for an article page",
      },
      {
        type: "heading",
        level: 2,
        text: "robots.txt and Sitemaps",
      },
      {
        type: "paragraph",
        text: "The robots.txt file lives at the root of your domain and tells crawlers which paths they're allowed to access. It's not a security mechanism -- it's a polite request. Use it to prevent crawlers from wasting time on admin pages, API routes, or duplicate content. A sitemap.xml file lists all the pages you want indexed, along with their last modified dates. Together, these two files guide crawlers efficiently through your site.",
      },
      {
        type: "code",
        language: "html",
        code: '# robots.txt\nUser-agent: *\nDisallow: /api/\nDisallow: /admin/\nDisallow: /preview/\nAllow: /\n\nSitemap: https://example.com/sitemap.xml',
        caption: "A practical robots.txt for a web application",
      },
      {
        type: "callout",
        variant: "warning",
        text: "Never put sensitive URLs in robots.txt. It's a public file -- anyone can read it. If a page shouldn't be accessed, protect it with authentication, not robots.txt.",
      },
    ],
    quiz: [
      {
        type: "multiple-choice",
        question: "What is the primary purpose of a canonical URL?",
        options: [
          "To redirect users to a different page",
          "To tell search engines which version of a page is the authoritative one",
          "To block search engines from indexing a page",
          "To improve page load speed",
        ],
        correct: 1,
        explanation:
          "A canonical URL tells search engines which URL should be considered the primary version when the same content exists at multiple URLs. This prevents duplicate content issues and consolidates ranking signals.",
      },
      {
        type: "code-review",
        code: '<head>\n  <title>Buy Shoes Online - Best Shoes - Cheap Shoes - Shoe Store - Shoes Sale - Discount Shoes</title>\n  <meta name="description" content="Shoes shoes shoes. We sell shoes. Buy shoes here. Best shoe store for shoes.">\n  <meta name="keywords" content="shoes, buy shoes, cheap shoes, shoe store">\n</head>',
        question: "What's wrong with this code?",
        issues: [
          "The title tag is keyword-stuffed -- it reads like spam and will likely be truncated or rewritten by Google",
          "The meta description is also keyword-stuffed and provides no useful information to searchers",
          "The keywords meta tag is completely ignored by Google since 2009 and is wasted space",
        ],
        betterVersion:
          '<head>\n  <title>Shop Running Shoes for Men & Women | SoleRunner</title>\n  <meta name="description" content="Browse our curated collection of running shoes from Nike, Adidas, and more. Free shipping on orders over $75.">\n</head>',
      },
      {
        type: "explain-this",
        prompt:
          "Explain what JSON-LD structured data is, why it matters for SEO, and where it should be placed in a web page.",
        keyPoints: [
          "JSON-LD is a script-based format for embedding structured data that helps search engines understand page content semantically",
          "It enables rich results in search (star ratings, FAQs, breadcrumbs, product info) which can significantly improve click-through rates",
          "It is placed inside a <script type='application/ld+json'> tag in the page head or body, and Google recommends it over microdata or RDFa",
        ],
      },
    ],
  },
  {
    slug: "content-and-on-page-seo",
    title: "Content & On-Page SEO",
    description:
      "Learn heading strategy, internal linking, URL structure, and content hierarchy for better rankings.",
    content: [
      {
        type: "paragraph",
        text: "On-page SEO is about structuring your content so that both humans and search engines can understand it easily. It's the bridge between great content and great visibility. A well-structured page with clear headings, smart internal links, and clean URLs will consistently outperform a wall of text -- even if the raw content quality is similar.",
      },
      {
        type: "heading",
        level: 2,
        text: "Heading Strategy: The H1 Through H6 Hierarchy",
      },
      {
        type: "paragraph",
        text: "Headings create an outline of your page. Search engines use them to understand the structure and relative importance of your content. Every page should have exactly one H1 that describes the main topic. H2s break the content into major sections. H3s subdivide those sections. Never skip levels (don't jump from H1 to H3) and never use headings just for visual styling -- that's what CSS is for.",
      },
      {
        type: "comparison",
        bad: {
          code: "<h1>Our Blog</h1>\n<h3>Why React is Great</h3>\n<h1>Read More Articles</h1>\n<h4>Tips for Beginners</h4>",
          label: "Broken heading hierarchy",
        },
        good: {
          code: "<h1>Frontend Development Blog</h1>\n<h2>Why React is Great</h2>\n<h3>Component-Based Architecture</h3>\n<h3>Virtual DOM Performance</h3>\n<h2>Tips for Beginners</h2>",
          label: "Proper heading hierarchy",
        },
        explanation:
          "Headings should form a logical outline. One H1 per page, H2s for main sections, H3s for subsections. Never skip levels or use multiple H1s.",
      },
      {
        type: "heading",
        level: 2,
        text: "URL Structure: Keep It Clean and Readable",
      },
      {
        type: "paragraph",
        text: "URLs are both a ranking signal and a user experience element. A good URL is short, descriptive, and uses hyphens to separate words. Avoid query parameters, session IDs, or meaningless numbers in your URLs. Users should be able to look at a URL and know what the page is about before clicking.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Use lowercase letters and hyphens: /blog/technical-seo-guide",
          "Keep URLs under 75 characters when possible",
          "Include your primary keyword naturally in the URL",
          "Avoid query parameters for content pages: /products/shoes not /products?id=42",
          "Use a flat hierarchy: /blog/post-title not /blog/2026/02/26/post-title",
          "Never change URLs without setting up 301 redirects",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Internal Linking: Your Secret Weapon",
      },
      {
        type: "paragraph",
        text: "Internal links are links from one page on your site to another. They do three critical things: they help crawlers discover pages, they distribute ranking authority (called 'link equity') throughout your site, and they help users navigate to related content. Every page should link to other relevant pages, and your most important pages should receive the most internal links. Use descriptive anchor text -- not 'click here'.",
      },
      {
        type: "code",
        language: "html",
        code: '<!-- Navigation provides site-wide internal links -->\n<nav aria-label="Main navigation">\n  <a href="/guides">Guides</a>\n  <a href="/tutorials">Tutorials</a>\n  <a href="/tools">Tools</a>\n</nav>\n\n<!-- Contextual links within content are the most valuable -->\n<p>\n  Before diving into on-page SEO, make sure you understand\n  <a href="/guides/technical-seo">the technical SEO fundamentals</a>\n  that make your content discoverable in the first place.\n</p>\n\n<!-- Related content links at the bottom of articles -->\n<section aria-label="Related articles">\n  <h2>Keep Learning</h2>\n  <a href="/guides/performance-seo">How Performance Affects SEO</a>\n  <a href="/guides/structured-data">Structured Data Guide</a>\n</section>',
        caption: "Three types of internal links every page should consider",
      },
      {
        type: "callout",
        variant: "tip",
        text: "Audit your internal links regularly. Orphan pages (pages with no internal links pointing to them) are hard for crawlers to discover and typically get less organic traffic.",
      },
      {
        type: "heading",
        level: 2,
        text: "Content Hierarchy and Semantic HTML",
      },
      {
        type: "paragraph",
        text: "Search engines reward pages that use semantic HTML correctly. An article should be wrapped in an <article> tag. Navigation goes in <nav>. Sidebars use <aside>. The main content lives in <main>. This isn't just good accessibility practice -- it helps search engines identify which part of your page is the primary content versus boilerplate elements like headers, footers, and sidebars.",
      },
      {
        type: "code",
        language: "html",
        code: '<body>\n  <header>\n    <nav aria-label="Main">...</nav>\n  </header>\n  <main>\n    <article>\n      <h1>Complete Guide to On-Page SEO</h1>\n      <p>Published <time datetime="2026-01-15">January 15, 2026</time></p>\n      <section>\n        <h2>Heading Strategy</h2>\n        <p>...</p>\n      </section>\n      <section>\n        <h2>URL Structure</h2>\n        <p>...</p>\n      </section>\n    </article>\n    <aside>\n      <h2>Related Guides</h2>\n      <ul>...</ul>\n    </aside>\n  </main>\n  <footer>...</footer>\n</body>',
        caption:
          "Semantic HTML structure that search engines can easily parse",
      },
      {
        type: "callout",
        variant: "info",
        text: "Google has confirmed that it uses the <main> element to identify the primary content of a page. Content outside <main> may be given less weight in ranking calculations.",
      },
    ],
    quiz: [
      {
        type: "multiple-choice",
        question:
          "What is the recommended approach for heading tags on a page?",
        options: [
          "Use multiple H1 tags for important sections",
          "One H1 per page, with H2s and H3s forming a logical hierarchy",
          "Only use H1 and H2 tags -- H3 through H6 are unnecessary",
          "Use heading tags based on visual size rather than content structure",
        ],
        correct: 1,
        explanation:
          "Each page should have exactly one H1 describing the main topic. H2s represent major sections, H3s subdivide those sections. This creates a logical document outline that search engines use to understand content structure.",
      },
      {
        type: "explain-this",
        prompt:
          "Explain why internal linking matters for SEO and what makes a good internal linking strategy.",
        keyPoints: [
          "Internal links help crawlers discover pages and understand site structure",
          "They distribute link equity (ranking authority) to important pages throughout your site",
          "Anchor text should be descriptive and relevant, not generic phrases like 'click here'",
        ],
      },
      {
        type: "code-review",
        code: '<div class="article">\n  <div class="title" style="font-size: 32px; font-weight: bold;">How to Learn JavaScript</div>\n  <div class="subtitle" style="font-size: 24px;">Chapter 1: Variables</div>\n  <div class="body">JavaScript variables are declared using let, const, or var...</div>\n  <a href="/blog">Click here</a> to see more posts.\n</div>',
        question: "What's wrong with this code?",
        issues: [
          "Using styled divs instead of proper heading tags (h1, h2) means search engines can't understand the content hierarchy",
          "No semantic HTML -- should use <article>, proper heading tags, and <p> tags for body text",
          "The anchor text 'Click here' is generic and provides no SEO value -- it should describe the destination",
        ],
        betterVersion:
          '<article>\n  <h1>How to Learn JavaScript</h1>\n  <h2>Chapter 1: Variables</h2>\n  <p>JavaScript variables are declared using let, const, or var...</p>\n  <p>Explore more <a href="/blog">JavaScript tutorials</a> on our blog.</p>\n</article>',
      },
    ],
  },
  {
    slug: "performance-as-seo",
    title: "Performance as SEO",
    description:
      "Understand how Core Web Vitals, mobile-first indexing, and page speed directly affect your search rankings.",
    content: [
      {
        type: "paragraph",
        text: "Performance isn't just a user experience concern -- it's a confirmed ranking factor. In 2021, Google rolled out the Page Experience update, making Core Web Vitals a part of its ranking algorithm. Slow sites lose rankings. This isn't a theory; it's measurable. As a design engineer, performance optimization is one of the most impactful things you can do for SEO because you have direct control over it.",
      },
      {
        type: "heading",
        level: 2,
        text: "Core Web Vitals: The Three Metrics That Matter",
      },
      {
        type: "paragraph",
        text: "Core Web Vitals are three specific metrics that Google uses to evaluate user experience. Largest Contentful Paint (LCP) measures loading performance -- how quickly the largest visible element renders. Interaction to Next Paint (INP) measures responsiveness -- how quickly the page responds to user input. Cumulative Layout Shift (CLS) measures visual stability -- how much the page layout shifts during loading. All three must be in the 'good' range for your page to get the full ranking benefit.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "LCP (Largest Contentful Paint): Should be under 2.5 seconds. Optimized by fast server response, efficient images, and minimal render-blocking resources.",
          "INP (Interaction to Next Paint): Should be under 200 milliseconds. Optimized by reducing main-thread work, breaking up long tasks, and minimizing JavaScript bundle size.",
          "CLS (Cumulative Layout Shift): Should be under 0.1. Optimized by setting explicit dimensions on images/embeds, avoiding dynamically injected content above the fold, and using CSS containment.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "LCP Optimization Strategies",
      },
      {
        type: "paragraph",
        text: "LCP is the metric most directly tied to perceived load speed. The LCP element is usually a hero image, a large heading, or a video poster. To optimize it, you need to ensure that element loads as fast as possible. Preload critical resources, use modern image formats like WebP or AVIF, and eliminate render-blocking CSS and JavaScript that delays the first paint.",
      },
      {
        type: "code",
        language: "html",
        code: '<head>\n  <!-- Preload the LCP image so the browser fetches it immediately -->\n  <link rel="preload" as="image" href="/hero.webp" fetchpriority="high">\n\n  <!-- Preconnect to third-party origins used above the fold -->\n  <link rel="preconnect" href="https://fonts.googleapis.com">\n  <link rel="preconnect" href="https://cdn.example.com" crossorigin>\n</head>\n<body>\n  <!-- Mark the LCP image with fetchpriority and avoid lazy loading -->\n  <img\n    src="/hero.webp"\n    alt="Design engineering workflow"\n    width="1200"\n    height="600"\n    fetchpriority="high"\n  >\n</body>',
        caption:
          "Preloading and prioritizing the LCP element for faster rendering",
      },
      {
        type: "heading",
        level: 2,
        text: "Preventing Layout Shifts (CLS)",
      },
      {
        type: "paragraph",
        text: "Layout shifts are jarring. They happen when elements change position after the page has started rendering -- usually because an image loaded without explicit dimensions, a font swap changed text size, or an ad slot expanded. Every layout shift that occurs without user interaction counts against your CLS score. The fix is almost always to reserve space for content before it loads.",
      },
      {
        type: "comparison",
        bad: {
          code: '<!-- No dimensions: causes layout shift when image loads -->\n<img src="/photo.jpg" alt="Team photo">\n\n<!-- Dynamically injected banner pushes content down -->\n<div id="promo-banner"></div>\n<script>\n  fetchPromo().then(html => {\n    document.getElementById("promo-banner").innerHTML = html;\n  });\n</script>',
          label: "Layout shift triggers",
        },
        good: {
          code: '<!-- Explicit dimensions reserve space in the layout -->\n<img src="/photo.jpg" alt="Team photo" width="800" height="450">\n\n<!-- Reserve space with min-height for dynamic content -->\n<div id="promo-banner" style="min-height: 80px;"></div>\n<script>\n  fetchPromo().then(html => {\n    document.getElementById("promo-banner").innerHTML = html;\n  });\n</script>',
          label: "Layout shift prevention",
        },
        explanation:
          "Always set explicit width and height attributes on images and reserve space for dynamic content. The browser can calculate the aspect ratio from the attributes and hold the space before the resource loads.",
      },
      {
        type: "heading",
        level: 2,
        text: "Mobile-First Indexing",
      },
      {
        type: "paragraph",
        text: "Google uses the mobile version of your page for indexing and ranking -- not the desktop version. This has been the default since 2023. If your mobile experience is degraded compared to desktop (hidden content, missing images, slower load times), your rankings will suffer across all devices. Responsive design isn't optional; it's the baseline expectation.",
      },
      {
        type: "callout",
        variant: "warning",
        text: "If you hide content on mobile with display:none or load fewer resources, Google may not index that content at all. Mobile-first indexing means the mobile version IS your primary version.",
      },
      {
        type: "heading",
        level: 2,
        text: "Measuring Performance for SEO",
      },
      {
        type: "paragraph",
        text: "Use Google's own tools to measure what Google measures. PageSpeed Insights gives you both lab data (simulated) and field data (from real Chrome users via the CrUX dataset). Lighthouse in Chrome DevTools provides detailed audits. The Search Console Core Web Vitals report shows which pages pass or fail. Fix the pages that get the most traffic first -- that's where improvement yields the biggest ranking benefit.",
      },
      {
        type: "code",
        language: "js",
        code: "// Use the web-vitals library to track Core Web Vitals in production\nimport { onLCP, onINP, onCLS } from 'web-vitals';\n\nfunction sendToAnalytics(metric) {\n  const body = JSON.stringify({\n    name: metric.name,\n    value: metric.value,\n    rating: metric.rating, // 'good', 'needs-improvement', or 'poor'\n    navigationType: metric.navigationType,\n  });\n  // Use sendBeacon so the request completes even if the page unloads\n  navigator.sendBeacon('/api/analytics/vitals', body);\n}\n\nonLCP(sendToAnalytics);\nonINP(sendToAnalytics);\nonCLS(sendToAnalytics);",
        caption: "Tracking Core Web Vitals with the web-vitals library",
      },
    ],
    quiz: [
      {
        type: "multiple-choice",
        question:
          "Which Core Web Vital metric measures how quickly the page responds to user interaction?",
        options: [
          "LCP (Largest Contentful Paint)",
          "CLS (Cumulative Layout Shift)",
          "INP (Interaction to Next Paint)",
          "TTFB (Time to First Byte)",
        ],
        correct: 2,
        explanation:
          "INP (Interaction to Next Paint) measures responsiveness by tracking the latency of all user interactions throughout the page lifecycle. It replaced FID (First Input Delay) as a Core Web Vital in 2024. TTFB is a useful metric but not one of the three Core Web Vitals.",
      },
      {
        type: "explain-this",
        prompt:
          "Explain what mobile-first indexing means and why it matters for design engineers building responsive websites.",
        keyPoints: [
          "Google uses the mobile version of your site as the primary version for indexing and ranking",
          "Content hidden on mobile (display:none, collapsed sections) may not be indexed at all",
          "Design engineers must ensure mobile and desktop have equivalent content, images, and structured data",
        ],
      },
      {
        type: "code-review",
        code: '<img src="/hero-banner.png" alt="Welcome to our site">\n<img src="/team-photo.png" alt="Our team" loading="eager">\n<img src="/product-1.png" alt="Product" loading="lazy">\n<img src="/product-2.png" alt="Product" loading="lazy">',
        question: "What's wrong with this code?",
        issues: [
          "No width and height attributes on any images, which causes layout shifts (poor CLS)",
          "Using PNG format instead of WebP or AVIF results in larger file sizes and slower LCP",
          "The hero banner image has no fetchpriority='high' attribute to prioritize it as the likely LCP element",
        ],
        betterVersion:
          '<img src="/hero-banner.webp" alt="Welcome to our site" width="1200" height="500" fetchpriority="high">\n<img src="/team-photo.webp" alt="Our team of 12 designers and engineers" width="800" height="450" loading="eager">\n<img src="/product-1.webp" alt="Wireless headphones in midnight blue" width="400" height="400" loading="lazy">\n<img src="/product-2.webp" alt="Portable speaker in forest green" width="400" height="400" loading="lazy">',
      },
    ],
  },
  {
    slug: "common-seo-mistakes",
    title: "Common SEO Mistakes",
    description:
      "Avoid the most frequent SEO pitfalls: SPA issues, client-side rendering problems, duplicate content, and broken links.",
    content: [
      {
        type: "paragraph",
        text: "Knowing what to do is only half the battle. Many design engineers unknowingly sabotage their SEO with common mistakes that are easy to make and hard to detect. This lesson covers the pitfalls that trip up even experienced developers -- from SPA rendering problems to subtle duplicate content issues that silently erode your rankings.",
      },
      {
        type: "heading",
        level: 2,
        text: "SPA Pitfalls: When JavaScript Breaks SEO",
      },
      {
        type: "paragraph",
        text: "Single-page applications built with React, Vue, or Angular are the biggest source of modern SEO problems. The core issue is that SPAs render content with JavaScript on the client side, but search engine crawlers work best with server-delivered HTML. Even though Googlebot can execute JavaScript, it does so in a separate rendering queue with a delayed timeline. Other search engines like Bing and DuckDuckGo have even less robust JavaScript rendering capabilities.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Hash-based routing (#/about) is invisible to crawlers -- they only see the base URL",
          "Client-side redirects via JavaScript may not be followed by crawlers",
          "Dynamic meta tags set by JavaScript may not be picked up during the initial crawl pass",
          "Lazy-loaded content that requires scroll or interaction may never be indexed",
          "API-dependent content that fails silently results in empty pages being indexed",
        ],
      },
      {
        type: "callout",
        variant: "warning",
        text: "If you're building a content-heavy site or marketing page with a JavaScript framework, always use SSR or SSG. Client-side-only rendering for public-facing, SEO-critical pages is a mistake you'll regret.",
      },
      {
        type: "heading",
        level: 2,
        text: "Client-Side Rendering Issues",
      },
      {
        type: "paragraph",
        text: "Even when using frameworks with SSR support (like Next.js or Nuxt), developers often accidentally break server rendering. Common causes include using browser-only APIs during render (window, document, localStorage), conditional rendering that differs between server and client (hydration mismatches), and data fetching that only happens in useEffect or onMounted hooks instead of server-side data fetching methods.",
      },
      {
        type: "code",
        language: "js",
        code: "// BAD: This content won't be in the server-rendered HTML\nfunction ProductPage() {\n  const [product, setProduct] = useState(null);\n\n  useEffect(() => {\n    fetch('/api/products/123')\n      .then(res => res.json())\n      .then(data => setProduct(data));\n  }, []);\n\n  if (!product) return <div>Loading...</div>;\n  return <h1>{product.name}</h1>;\n}\n\n// GOOD: Use server-side data fetching (Next.js example)\nexport async function getServerSideProps() {\n  const res = await fetch('https://api.example.com/products/123');\n  const product = await res.json();\n  return { props: { product } };\n}\n\nfunction ProductPage({ product }) {\n  return <h1>{product.name}</h1>;\n}",
        caption:
          "Server-side vs. client-side data fetching for SEO-critical pages",
      },
      {
        type: "heading",
        level: 2,
        text: "Duplicate Content: The Silent Ranking Killer",
      },
      {
        type: "paragraph",
        text: "Duplicate content confuses search engines. When the same content exists at multiple URLs, Google has to guess which one to show -- and it often guesses wrong. Common sources of duplication include: www vs non-www versions, HTTP vs HTTPS, trailing slash variations, pagination pages, filter/sort parameters that don't change the core content, and printer-friendly page versions.",
      },
      {
        type: "code",
        language: "html",
        code: "<!-- All of these might serve the same content: -->\n<!-- https://example.com/shoes -->\n<!-- https://www.example.com/shoes -->\n<!-- https://example.com/shoes/ -->\n<!-- https://example.com/shoes?color=all -->\n<!-- https://example.com/shoes?utm_source=twitter -->\n\n<!-- Fix: Set canonical on ALL variations -->\n<link rel=\"canonical\" href=\"https://example.com/shoes\">\n\n<!-- Fix: Redirect non-canonical versions at the server level -->\n<!-- In your server config or middleware: -->\n<!-- www.example.com/* -> 301 -> example.com/* -->\n<!-- http://* -> 301 -> https://* -->\n<!-- /shoes/ -> 301 -> /shoes -->",
        caption: "Identifying and fixing common duplicate content sources",
      },
      {
        type: "heading",
        level: 2,
        text: "Broken Links and Crawl Errors",
      },
      {
        type: "paragraph",
        text: "Broken links (404 errors) waste crawl budget and create a poor user experience. Internal broken links mean link equity is flowing into dead ends instead of valuable pages. External broken links signal that the site may be poorly maintained. Search engines interpret a high number of 404 errors as a quality signal -- and not a good one. Audit your links regularly and set up proper redirects when you remove or move pages.",
      },
      {
        type: "comparison",
        bad: {
          code: "<!-- Page was moved from /blog/old-post to /articles/new-post -->\n<!-- Old URL now returns 404 -->\n<!-- All backlinks to /blog/old-post are now wasted -->\n<!-- Internal links still point to the dead URL -->",
          label: "Broken after URL change",
        },
        good: {
          code: "// In your server configuration or framework:\n// Set up a 301 (permanent) redirect\n// /blog/old-post -> 301 -> /articles/new-post\n\n// Next.js example in next.config.js:\nmodule.exports = {\n  async redirects() {\n    return [\n      {\n        source: '/blog/old-post',\n        destination: '/articles/new-post',\n        permanent: true, // 301 redirect\n      },\n    ];\n  },\n};",
          label: "Proper redirect in place",
        },
        explanation:
          "When you move or rename a page, always set up a 301 redirect from the old URL to the new one. This preserves the backlink equity you've built and prevents users from hitting dead pages.",
      },
      {
        type: "heading",
        level: 2,
        text: "Other Mistakes to Watch For",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Missing or duplicate title tags across multiple pages",
          "Blocking CSS or JavaScript in robots.txt, preventing Google from rendering your page",
          "Using images for text content that search engines can't read",
          "Forgetting to add alt text to images -- it's both an accessibility and SEO issue",
          "Not setting up HTTPS -- Google has confirmed it as a ranking signal since 2014",
          "Ignoring the Search Console -- it's free and tells you exactly what problems Google sees",
        ],
      },
      {
        type: "callout",
        variant: "tip",
        text: "Set up automated monitoring for 404 errors, broken links, and Core Web Vitals regressions. Tools like Google Search Console, Lighthouse CI, and Sentry can alert you before SEO damage is done.",
      },
    ],
    quiz: [
      {
        type: "multiple-choice",
        question:
          "Why is hash-based routing (e.g., /#/about) problematic for SEO?",
        options: [
          "It makes the page load slower",
          "Search engine crawlers ignore everything after the # in a URL",
          "It prevents HTTPS from working",
          "It causes duplicate content issues",
        ],
        correct: 1,
        explanation:
          "The URL fragment (everything after #) is never sent to the server and is ignored by search engine crawlers. A URL like example.com/#/about is treated the same as example.com/ -- so all your 'pages' are seen as a single page.",
      },
      {
        type: "code-review",
        code: "function BlogPost() {\n  const [post, setPost] = useState(null);\n\n  useEffect(() => {\n    fetch(`/api/posts/${window.location.pathname.split('/').pop()}`)\n      .then(res => res.json())\n      .then(setPost);\n  }, []);\n\n  if (!post) return <p>Loading...</p>;\n\n  return (\n    <div>\n      <div style={{ fontSize: '2em', fontWeight: 'bold' }}>{post.title}</div>\n      <div>{post.body}</div>\n    </div>\n  );\n}",
        question: "What's wrong with this code?",
        issues: [
          "Data is fetched only on the client (useEffect) so the server-rendered HTML will only contain 'Loading...' -- search engines may never see the actual content",
          "Using window.location directly will crash during server-side rendering since window is not defined on the server",
          "Styled divs are used instead of semantic heading tags (h1) and paragraph tags (p), so search engines cannot identify the content hierarchy",
        ],
        betterVersion:
          "// Use server-side data fetching:\nexport async function getServerSideProps({ params }) {\n  const res = await fetch(`https://api.example.com/posts/${params.slug}`);\n  const post = await res.json();\n  return { props: { post } };\n}\n\nfunction BlogPost({ post }) {\n  return (\n    <article>\n      <h1>{post.title}</h1>\n      <p>{post.body}</p>\n    </article>\n  );\n}",
      },
      {
        type: "explain-this",
        prompt:
          "Explain what duplicate content is, how it hurts SEO, and what strategies you can use to prevent or fix it.",
        keyPoints: [
          "Duplicate content is when the same or very similar content exists at multiple different URLs, which confuses search engines about which version to rank",
          "It dilutes ranking authority (link equity) across multiple URLs instead of consolidating it on one canonical page",
          "Prevention strategies include canonical tags, 301 redirects for URL variations, consistent URL formatting, and using the rel=canonical header for paginated content",
        ],
      },
    ],
  },
];
