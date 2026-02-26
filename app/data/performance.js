export const lessons = [
  {
    slug: "core-web-vitals",
    title: "Core Web Vitals",
    description:
      "Understand the three metrics Google uses to measure real-world user experience: LCP, INP, and CLS.",
    content: [
      {
        type: "paragraph",
        text: "Core Web Vitals are a set of three specific metrics that Google considers essential to delivering a great user experience on the web. They directly influence search rankings and represent the real-world experience your users have when they visit your pages. If you only learn three performance acronyms, make it these.",
      },
      {
        type: "heading",
        level: 2,
        text: "Largest Contentful Paint (LCP)",
      },
      {
        type: "paragraph",
        text: "LCP measures how long it takes for the largest visible element in the viewport to render. This is usually a hero image, a large heading block, or a video poster. Google considers an LCP of 2.5 seconds or less as 'good,' between 2.5s and 4s as 'needs improvement,' and anything above 4s as 'poor.' The single biggest lever you have for LCP is making sure that critical resource (usually an image) starts loading as early as possible.",
      },
      {
        type: "code",
        language: "html",
        code: `<!-- Preload your LCP image so the browser fetches it before it parses the full DOM -->
<head>
  <link
    rel="preload"
    as="image"
    href="/hero-banner.webp"
    fetchpriority="high"
  />
</head>

<body>
  <img
    src="/hero-banner.webp"
    alt="Product showcase"
    width="1200"
    height="600"
    fetchpriority="high"
  />
</body>`,
        caption:
          "Use rel='preload' and fetchpriority='high' on your LCP element to shave hundreds of milliseconds.",
      },
      {
        type: "heading",
        level: 2,
        text: "Interaction to Next Paint (INP)",
      },
      {
        type: "paragraph",
        text: "INP replaced First Input Delay (FID) in March 2024 because FID only measured the delay of the very first interaction and ignored everything after. INP measures the latency of every click, tap, and keyboard interaction throughout the entire page lifecycle, then reports the worst (or near-worst) one. An INP of 200ms or less is 'good,' 200-500ms 'needs improvement,' and above 500ms is 'poor.' Long-running JavaScript on the main thread is the primary cause of bad INP scores.",
      },
      {
        type: "comparison",
        bad: {
          code: `button.addEventListener("click", () => {
  // Blocks the main thread for ~300ms
  const items = generateReport(data);
  renderTable(items);
  updateCharts(items);
  syncToServer(items);
});`,
          label: "Avoid",
        },
        good: {
          code: `button.addEventListener("click", async () => {
  // Show immediate feedback
  showSpinner();

  // Yield to the browser between heavy tasks
  const items = generateReport(data);
  await scheduler.yield();

  renderTable(items);
  await scheduler.yield();

  updateCharts(items);
  syncToServer(items); // non-blocking fetch
});`,
          label: "Better",
        },
        explanation:
          "Break long tasks into smaller chunks and yield back to the browser so it can process the next paint. The scheduler.yield() API (or a setTimeout(0) fallback) lets the browser update the UI between chunks of work.",
      },
      {
        type: "heading",
        level: 2,
        text: "Cumulative Layout Shift (CLS)",
      },
      {
        type: "paragraph",
        text: "CLS measures visual stability. Every time a visible element shifts position unexpectedly after it has rendered, that counts as a layout shift. The score is calculated by multiplying the distance fraction by the impact fraction. A CLS of 0.1 or less is 'good.' The most common culprits are images without dimensions, dynamically injected content (ads, banners), and web fonts that cause a reflow when they swap in.",
      },
      {
        type: "code",
        language: "html",
        code: `<!-- Always set explicit width and height so the browser reserves space -->
<img
  src="/product.webp"
  alt="Wireless headphones"
  width="400"
  height="300"
  loading="lazy"
  decoding="async"
/>

<!-- For dynamic containers, use min-height to reserve space -->
<style>
  .ad-slot {
    min-height: 250px;
    background: #f0f0f0;
  }
</style>
<div class="ad-slot" id="top-banner"></div>`,
        caption:
          "Reserve space for images and dynamic content to prevent layout shifts.",
      },
      {
        type: "callout",
        variant: "tip",
        text: "Use the CSS aspect-ratio property as a modern alternative to the padding-top hack. For example: aspect-ratio: 16 / 9; works in all modern browsers and prevents CLS without requiring exact pixel dimensions.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "LCP target: <= 2.5 seconds (optimize critical resources and server response)",
          "INP target: <= 200 milliseconds (break up long tasks, minimize main thread work)",
          "CLS target: <= 0.1 (reserve space, use explicit dimensions, avoid late-injected content)",
          "All three metrics are measured on real user devices via the Chrome User Experience Report (CrUX)",
          "Google uses the 75th percentile of page loads to assess Core Web Vitals, not the average",
        ],
      },
    ],
    quiz: [
      {
        type: "multiple-choice",
        question:
          "What is considered a 'good' Largest Contentful Paint (LCP) score?",
        options: [
          "2.5 seconds or less",
          "4 seconds or less",
          "1 second or less",
          "100 milliseconds or less",
        ],
        correct: 0,
        explanation:
          "Google defines a good LCP as 2.5 seconds or less. Between 2.5s and 4s needs improvement, and above 4s is poor. LCP measures when the largest visible element finishes rendering in the viewport.",
      },
      {
        type: "explain-this",
        prompt:
          "Explain why Interaction to Next Paint (INP) replaced First Input Delay (FID) as a Core Web Vital.",
        keyPoints: [
          "FID only measured the delay of the very first user interaction, ignoring all subsequent interactions",
          "INP measures the latency of all interactions (clicks, taps, keyboard) throughout the entire page lifecycle",
          "INP reports the worst or near-worst interaction latency, giving a more realistic picture of responsiveness",
        ],
      },
      {
        type: "code-review",
        code: `<img src="/hero.png" alt="Hero" />

<div id="newsletter-popup"></div>

<script>
  setTimeout(() => {
    document.getElementById("newsletter-popup").innerHTML = \`
      <div style="padding: 40px; background: white;">
        <h2>Subscribe to our newsletter!</h2>
        <input type="email" placeholder="Enter email" />
      </div>
    \`;
  }, 2000);
</script>`,
        question:
          "This page has a poor CLS score. What layout shift issues can you identify?",
        issues: [
          "The hero image has no width or height attributes, so the browser cannot reserve space for it before the image loads",
          "The newsletter popup is injected after 2 seconds with no reserved space, pushing content below it downward",
        ],
        betterVersion: `<img src="/hero.webp" alt="Hero" width="1200" height="600" fetchpriority="high" />

<div id="newsletter-popup" style="min-height: 120px;"></div>

<script>
  setTimeout(() => {
    document.getElementById("newsletter-popup").innerHTML = \`
      <div style="padding: 40px; background: white;">
        <h2>Subscribe to our newsletter!</h2>
        <input type="email" placeholder="Enter email" />
      </div>
    \`;
  }, 2000);
</script>`,
      },
    ],
  },
  {
    slug: "asset-optimization",
    title: "Asset Optimization",
    description:
      "Optimize images, fonts, CSS, and JavaScript to dramatically reduce page weight and load times.",
    content: [
      {
        type: "paragraph",
        text: "The average web page is over 2MB, and images alone account for nearly half of that weight. Before you reach for complex caching strategies or edge computing, start with the fundamentals: ship fewer bytes. Asset optimization is the highest-ROI performance work you can do, and most of it is a one-time setup.",
      },
      {
        type: "heading",
        level: 2,
        text: "Image Optimization",
      },
      {
        type: "paragraph",
        text: "Modern image formats like WebP and AVIF can reduce file sizes by 25-50% compared to JPEG and PNG with no perceptible quality loss. Use the <picture> element to serve the best format each browser supports, and always provide responsive images with srcset so mobile users do not download desktop-sized files.",
      },
      {
        type: "code",
        language: "html",
        code: `<picture>
  <!-- AVIF: smallest file size, modern browsers -->
  <source
    type="image/avif"
    srcset="
      /img/hero-400.avif 400w,
      /img/hero-800.avif 800w,
      /img/hero-1200.avif 1200w
    "
    sizes="(max-width: 600px) 100vw, 80vw"
  />
  <!-- WebP fallback -->
  <source
    type="image/webp"
    srcset="
      /img/hero-400.webp 400w,
      /img/hero-800.webp 800w,
      /img/hero-1200.webp 1200w
    "
    sizes="(max-width: 600px) 100vw, 80vw"
  />
  <!-- JPEG fallback for older browsers -->
  <img
    src="/img/hero-800.jpg"
    alt="Product showcase"
    width="1200"
    height="600"
    loading="lazy"
    decoding="async"
  />
</picture>`,
        caption:
          "Serve AVIF first, WebP second, and JPEG as a fallback. Use srcset to deliver the right size for each viewport.",
      },
      {
        type: "callout",
        variant: "warning",
        text: "Do not lazy-load your LCP image. The loading='lazy' attribute defers fetching until the image is near the viewport, which delays your largest contentful paint. Only lazy-load images that are below the fold.",
      },
      {
        type: "heading",
        level: 2,
        text: "Font Optimization",
      },
      {
        type: "paragraph",
        text: "Custom web fonts are a common source of invisible text (FOIT) or layout shifts (FOUT). The font-display: swap property tells the browser to show a fallback font immediately and swap in the custom font once it loads, which eliminates invisible text. To go further, subset your fonts to include only the characters your site actually uses.",
      },
      {
        type: "code",
        language: "css",
        code: `/* Preload the font file in your HTML <head>:
   <link rel="preload" as="font" href="/fonts/Inter-Regular.woff2"
         type="font/woff2" crossorigin />
*/

@font-face {
  font-family: "Inter";
  src: url("/fonts/Inter-Regular.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
  /* Subset: only Latin characters + common punctuation */
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC,
    U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193,
    U+2212, U+2215, U+FEFF, U+FFFD;
}`,
        caption:
          "Combine font-display: swap with preloading and unicode-range subsetting for the fastest font loading.",
      },
      {
        type: "heading",
        level: 2,
        text: "CSS & JavaScript Minification",
      },
      {
        type: "paragraph",
        text: "Minification strips whitespace, comments, and shortens variable names in your CSS and JS files. Every modern bundler (Vite, webpack, esbuild) does this automatically in production builds. But minification is just the start; you should also make sure you are tree-shaking unused code and compressing your bundles with Brotli or gzip on the server.",
      },
      {
        type: "comparison",
        bad: {
          code: `// Importing the entire library just for one function
import _ from "lodash";

const sorted = _.sortBy(users, "name");`,
          label: "Avoid",
        },
        good: {
          code: `// Import only what you need for tree-shaking
import sortBy from "lodash/sortBy";

const sorted = sortBy(users, "name");`,
          label: "Better",
        },
        explanation:
          "Importing the full lodash library adds ~70KB to your bundle even if you only use one function. Named or path-based imports allow bundlers to tree-shake the unused code away.",
      },
      {
        type: "callout",
        variant: "info",
        text: "Brotli compression (br) typically reduces text-based assets by 15-20% more than gzip. Most CDNs and modern servers support Brotli out of the box. Check your response headers for 'Content-Encoding: br' to verify it is enabled.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Serve images in AVIF or WebP format with JPEG/PNG fallbacks",
          "Use srcset and sizes attributes to deliver responsive images",
          "Lazy-load below-the-fold images, but never lazy-load the LCP image",
          "Use font-display: swap and preload critical font files",
          "Subset fonts to include only the character sets you need",
          "Tree-shake imports and minify all CSS/JS in production",
          "Enable Brotli compression on your server or CDN",
        ],
      },
    ],
    quiz: [
      {
        type: "multiple-choice",
        question:
          "Which image format typically provides the smallest file size for photographic images in modern browsers?",
        options: ["JPEG", "PNG", "WebP", "AVIF"],
        correct: 3,
        explanation:
          "AVIF offers the best compression for photographic images, typically 25-50% smaller than WebP and 50-70% smaller than JPEG at comparable quality. It is supported in Chrome, Firefox, and Safari 16+.",
      },
      {
        type: "code-review",
        code: `<head>
  <link
    href="https://fonts.googleapis.com/css2?family=Roboto:wght@100;200;300;400;500;600;700;800;900&display=block"
    rel="stylesheet"
  />
</head>
<body>
  <img src="/images/hero-4k.png" alt="Hero" />
  <img src="/images/thumbnail.png" alt="Thumb" />
  <script src="https://cdn.jsdelivr.net/npm/lodash@4/lodash.min.js"></script>
</body>`,
        question:
          "This page loads slowly. Identify the asset optimization issues.",
        issues: [
          "Loading all 9 font weights when only a few are likely used, massively increasing font download size",
          "Using font-display: block causes invisible text (FOIT) while the font loads instead of showing a fallback immediately",
          "Hero image is an unoptimized 4K PNG with no responsive srcset, no modern format alternatives, and no explicit dimensions",
          "Loading the entire lodash library via a CDN script tag instead of importing only needed functions via a bundler",
        ],
        betterVersion: `<head>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link
    href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap"
    rel="stylesheet"
  />
  <link rel="preload" as="image" href="/images/hero-1200.avif" />
</head>
<body>
  <picture>
    <source type="image/avif" srcset="/images/hero-800.avif 800w, /images/hero-1200.avif 1200w" sizes="100vw" />
    <img src="/images/hero-800.jpg" alt="Hero" width="1200" height="600" fetchpriority="high" />
  </picture>
  <img src="/images/thumbnail.webp" alt="Thumb" width="300" height="200" loading="lazy" />
  <!-- Use a bundler with tree-shaking instead of a global script -->
</body>`,
      },
      {
        type: "explain-this",
        prompt:
          "Explain the difference between lazy loading and eager loading for images, and when each should be used.",
        keyPoints: [
          "Eager loading (the default) fetches images immediately as the HTML is parsed, which is correct for above-the-fold images, especially the LCP element",
          "Lazy loading (loading='lazy') defers fetching until the image is near the viewport, saving bandwidth for below-the-fold images",
          "Lazy loading the LCP image is a common mistake that hurts performance because it delays the largest visible element from rendering",
        ],
      },
    ],
  },
  {
    slug: "loading-strategies",
    title: "Loading Strategies",
    description:
      "Master code splitting, dynamic imports, resource hints, and streaming SSR to load only what you need, when you need it.",
    content: [
      {
        type: "paragraph",
        text: "The fastest code is code you never send to the browser. Loading strategies are about controlling when and how resources are fetched so users get a fast initial load without sacrificing functionality. The core principle: load the critical path first, defer everything else.",
      },
      {
        type: "heading",
        level: 2,
        text: "Code Splitting & Dynamic Imports",
      },
      {
        type: "paragraph",
        text: "Code splitting breaks your JavaScript bundle into smaller chunks that are loaded on demand. Instead of shipping one massive bundle.js, you create separate chunks for each route or feature. Dynamic imports using import() return a promise and tell your bundler to create a separate chunk for that module.",
      },
      {
        type: "code",
        language: "js",
        code: `// Route-based code splitting in React
import { lazy, Suspense } from "react";

// Each of these becomes a separate chunk
const Home = lazy(() => import("./pages/Home"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Settings = lazy(() => import("./pages/Settings"));

function App() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </Suspense>
  );
}`,
        caption:
          "React.lazy() with Suspense is the simplest way to code-split by route. Each page is fetched only when the user navigates to it.",
      },
      {
        type: "code",
        language: "js",
        code: `// Feature-based dynamic import: load heavy libraries only when needed
async function openEditor() {
  showLoadingState();

  // This 250KB library is only loaded when the user clicks "Edit"
  const { EditorJS } = await import("@editorjs/editorjs");

  const editor = new EditorJS({
    holder: "editor-container",
    tools: { /* ... */ },
  });

  hideLoadingState();
}

document.getElementById("edit-btn").addEventListener("click", openEditor);`,
        caption:
          "Load heavy third-party libraries on interaction, not on page load.",
      },
      {
        type: "heading",
        level: 2,
        text: "Resource Hints: preload, prefetch, preconnect",
      },
      {
        type: "paragraph",
        text: "Resource hints let you tell the browser about resources it will need before it discovers them naturally. Use them strategically: preload for resources needed in the current page load, prefetch for resources likely needed in the next navigation, and preconnect to establish early connections to critical third-party origins.",
      },
      {
        type: "code",
        language: "html",
        code: `<head>
  <!-- preconnect: establish connection to third-party origin early -->
  <link rel="preconnect" href="https://api.example.com" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />

  <!-- preload: fetch critical resources for THIS page immediately -->
  <link rel="preload" as="font" href="/fonts/Inter.woff2"
        type="font/woff2" crossorigin />
  <link rel="preload" as="image" href="/hero.avif" />
  <link rel="preload" as="script" href="/js/critical-app.js" />

  <!-- prefetch: fetch resources for the NEXT likely navigation -->
  <link rel="prefetch" href="/js/dashboard-chunk.js" />
  <link rel="prefetch" href="/api/user/profile" />
</head>`,
        caption:
          "preconnect saves DNS + TCP + TLS time. preload fetches now for this page. prefetch fetches at low priority for future navigations.",
      },
      {
        type: "callout",
        variant: "warning",
        text: "Do not preload everything. Each preload competes for bandwidth with other critical resources. Only preload resources that are essential for the initial render: your LCP image, critical fonts, and above-the-fold scripts. Overusing preload can actually hurt performance.",
      },
      {
        type: "heading",
        level: 2,
        text: "Streaming Server-Side Rendering (SSR)",
      },
      {
        type: "paragraph",
        text: "Traditional SSR waits for the entire page to render on the server before sending any HTML to the browser. Streaming SSR sends HTML in chunks as it becomes available, so the browser can start parsing and rendering immediately. React 18's renderToPipeableStream and frameworks like Next.js App Router use this by default.",
      },
      {
        type: "code",
        language: "js",
        code: `// Next.js App Router: streaming SSR with Suspense boundaries
// app/dashboard/page.tsx

import { Suspense } from "react";
import { Header } from "./Header";
import { MetricsPanel } from "./MetricsPanel";
import { ActivityFeed } from "./ActivityFeed";

export default function DashboardPage() {
  return (
    <>
      {/* Header streams immediately */}
      <Header />

      {/* MetricsPanel streams as soon as its data resolves */}
      <Suspense fallback={<MetricsSkeleton />}>
        <MetricsPanel />
      </Suspense>

      {/* ActivityFeed can arrive later without blocking the rest */}
      <Suspense fallback={<FeedSkeleton />}>
        <ActivityFeed />
      </Suspense>
    </>
  );
}`,
        caption:
          "Each Suspense boundary is a streaming checkpoint. The browser renders each section as the server finishes it, not all at once.",
      },
      {
        type: "callout",
        variant: "tip",
        text: "Combine streaming SSR with selective hydration. React 18 can hydrate Suspense boundaries independently, meaning a user can interact with the header while the activity feed is still loading and hydrating in the background.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Split code by route so each page only loads its own JavaScript",
          "Use dynamic import() for heavy features triggered by user interaction",
          "preconnect to critical third-party domains you know you will need",
          "preload resources required for the current page's initial render",
          "prefetch resources for the most likely next navigation",
          "Use streaming SSR with Suspense boundaries for fast Time to First Byte",
        ],
      },
    ],
    quiz: [
      {
        type: "multiple-choice",
        question:
          "What is the difference between <link rel='preload'> and <link rel='prefetch'>?",
        options: [
          "preload fetches at high priority for the current page; prefetch fetches at low priority for future navigations",
          "preload is for scripts only; prefetch is for images only",
          "They are identical but prefetch has better browser support",
          "preload is asynchronous; prefetch is synchronous",
        ],
        correct: 0,
        explanation:
          "preload tells the browser 'I need this resource for the current page, fetch it now at high priority.' prefetch tells the browser 'I might need this resource for a future navigation, fetch it when you have idle time at low priority.'",
      },
      {
        type: "explain-this",
        prompt:
          "Explain how streaming SSR improves Time to First Byte (TTFB) and user-perceived performance compared to traditional SSR.",
        keyPoints: [
          "Traditional SSR waits for the entire HTML document to be generated on the server before sending anything, resulting in a long TTFB",
          "Streaming SSR sends HTML chunks to the browser as they become available, so the browser can start parsing and rendering the first content immediately",
          "With Suspense boundaries, fast parts of the page (header, shell) render instantly while slower parts (data-dependent sections) stream in later without blocking the initial render",
        ],
      },
      {
        type: "code-review",
        code: `import React from "react";
import { Chart } from "chart.js/auto";       // 60KB
import { PDFViewer } from "@react-pdf/renderer"; // 200KB
import { marked } from "marked";              // 40KB

function ArticlePage({ article }) {
  return (
    <div>
      <h1>{article.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: marked(article.body) }} />
      {article.hasChart && <Chart data={article.chartData} />}
      <button onClick={() => showPDF(article.id)}>Download PDF</button>
    </div>
  );
}`,
        question:
          "This page bundles several heavy libraries. What loading strategy issues can you identify?",
        issues: [
          "chart.js, @react-pdf/renderer, and marked are all eagerly imported even though the chart is conditional and the PDF is only needed on button click",
          "All three libraries are bundled into the main chunk instead of being dynamically imported, adding ~300KB to the initial page load",
        ],
        betterVersion: `import React, { lazy, Suspense } from "react";

const LazyChart = lazy(() => import("./LazyChart"));

function ArticlePage({ article }) {
  const [htmlContent, setHtmlContent] = React.useState("");

  React.useEffect(() => {
    import("marked").then(({ marked }) => {
      setHtmlContent(marked(article.body));
    });
  }, [article.body]);

  async function handleDownloadPDF() {
    const { generatePDF } = await import("./pdfGenerator");
    generatePDF(article.id);
  }

  return (
    <div>
      <h1>{article.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
      {article.hasChart && (
        <Suspense fallback={<div>Loading chart...</div>}>
          <LazyChart data={article.chartData} />
        </Suspense>
      )}
      <button onClick={handleDownloadPDF}>Download PDF</button>
    </div>
  );
}`,
      },
    ],
  },
  {
    slug: "runtime-performance",
    title: "Runtime Performance",
    description:
      "Avoid layout thrashing, optimize paint operations, and use requestAnimationFrame, debounce, and throttle to keep interactions smooth at 60fps.",
    content: [
      {
        type: "paragraph",
        text: "Loading performance gets your page to the screen fast, but runtime performance keeps it feeling fast while the user interacts with it. A janky scroll, a stuttering animation, or a button that takes 300ms to respond will make users feel like your app is broken, even if it loaded in under a second. The goal is 60 frames per second, which means you have roughly 16ms to complete each frame's work.",
      },
      {
        type: "heading",
        level: 2,
        text: "Layout Thrashing",
      },
      {
        type: "paragraph",
        text: "Layout thrashing happens when you repeatedly read a layout property (like offsetHeight or getBoundingClientRect) and then write to the DOM in a tight loop. Each read forces the browser to synchronously recalculate layout to give you an accurate value, and each write invalidates that layout. This read-write-read-write cycle is one of the most common causes of janky UI.",
      },
      {
        type: "comparison",
        bad: {
          code: `// Layout thrashing: reads and writes interleaved in a loop
const items = document.querySelectorAll(".card");

items.forEach((item) => {
  // READ: forces layout recalculation
  const height = item.offsetHeight;
  // WRITE: invalidates layout
  item.style.height = height + 20 + "px";
  // Next iteration's READ forces layout AGAIN
});`,
          label: "Avoid",
        },
        good: {
          code: `// Batch reads, then batch writes
const items = document.querySelectorAll(".card");

// READ phase: collect all measurements first
const heights = Array.from(items).map((item) => item.offsetHeight);

// WRITE phase: apply all changes after
items.forEach((item, i) => {
  item.style.height = heights[i] + 20 + "px";
});`,
          label: "Better",
        },
        explanation:
          "Batch all DOM reads together, then batch all DOM writes together. This way the browser only recalculates layout once instead of once per element. For complex cases, use the fastdom library or requestAnimationFrame to separate read and write phases.",
      },
      {
        type: "heading",
        level: 2,
        text: "Paint Optimization with CSS",
      },
      {
        type: "paragraph",
        text: "Not all CSS properties are equal. Changing width or top triggers layout, paint, and compositing. Changing background-color skips layout but still triggers paint. Changing transform or opacity only triggers compositing, which is handled by the GPU and is extremely fast. For animations, always prefer transform and opacity over properties that trigger layout or paint.",
      },
      {
        type: "code",
        language: "css",
        code: `/* BAD: animating 'left' triggers layout on every frame */
.slide-in-bad {
  position: absolute;
  left: -200px;
  transition: left 0.3s ease;
}
.slide-in-bad.active {
  left: 0;
}

/* GOOD: animating 'transform' only triggers compositing (GPU-accelerated) */
.slide-in-good {
  transform: translateX(-200px);
  transition: transform 0.3s ease;
  will-change: transform;
}
.slide-in-good.active {
  transform: translateX(0);
}`,
        caption:
          "Use transform instead of positional properties (top, left, right, bottom) for animations. The difference is dramatic on low-end devices.",
      },
      {
        type: "heading",
        level: 2,
        text: "requestAnimationFrame",
      },
      {
        type: "paragraph",
        text: "requestAnimationFrame (rAF) schedules a callback to run right before the browser's next repaint, perfectly synchronized with the display's refresh rate. Never use setInterval or setTimeout for visual updates. They are not synchronized with the browser's render cycle and will produce dropped frames.",
      },
      {
        type: "code",
        language: "js",
        code: `// Smooth scroll-linked animation using requestAnimationFrame
let ticking = false;

function updateParallax() {
  const scrollY = window.scrollY;
  const hero = document.querySelector(".hero-bg");
  // transform is compositing-only, very fast
  hero.style.transform = \`translateY(\${scrollY * 0.5}px)\`;
  ticking = false;
}

window.addEventListener("scroll", () => {
  if (!ticking) {
    requestAnimationFrame(updateParallax);
    ticking = true;
  }
});`,
        caption:
          "The 'ticking' flag ensures we only schedule one rAF per frame, preventing redundant work if the scroll event fires multiple times between frames.",
      },
      {
        type: "heading",
        level: 2,
        text: "Debounce & Throttle",
      },
      {
        type: "paragraph",
        text: "Debounce delays execution until a burst of events stops (useful for search inputs). Throttle limits execution to once per time interval (useful for scroll and resize handlers). Both prevent excessive function calls that can overwhelm the main thread.",
      },
      {
        type: "code",
        language: "js",
        code: `// Debounce: waits until the user stops typing for 300ms
function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

const searchInput = document.getElementById("search");
searchInput.addEventListener(
  "input",
  debounce((e) => {
    fetchSearchResults(e.target.value);
  }, 300)
);

// Throttle: runs at most once every 200ms
function throttle(fn, limit) {
  let lastCall = 0;
  return (...args) => {
    const now = Date.now();
    if (now - lastCall >= limit) {
      lastCall = now;
      fn(...args);
    }
  };
}

window.addEventListener(
  "resize",
  throttle(() => {
    recalculateLayout();
  }, 200)
);`,
        caption:
          "Debounce for inputs and search; throttle for scroll, resize, and mousemove handlers.",
      },
      {
        type: "callout",
        variant: "tip",
        text: "For scroll-driven animations in modern browsers, consider the new CSS scroll-timeline and animation-timeline properties. They run entirely on the compositor thread and cannot cause jank, no JavaScript required.",
      },
    ],
    quiz: [
      {
        type: "multiple-choice",
        question:
          "Which CSS properties should you prefer for animations to achieve the best performance?",
        options: [
          "width and height",
          "margin and padding",
          "transform and opacity",
          "top, right, bottom, and left",
        ],
        correct: 2,
        explanation:
          "transform and opacity only trigger the compositing step, which is GPU-accelerated and extremely fast. All other options trigger layout recalculation and/or paint, which are much more expensive and can cause jank at 60fps.",
      },
      {
        type: "explain-this",
        prompt:
          "Explain what layout thrashing is and how it impacts runtime performance in the browser.",
        keyPoints: [
          "Layout thrashing occurs when code repeatedly reads a layout property (offsetHeight, getBoundingClientRect, etc.) and then writes to the DOM in a loop",
          "Each read of a layout property forces the browser to synchronously recalculate layout to return an accurate value, which is expensive",
          "The fix is to batch all DOM reads together first, then perform all DOM writes together, so the browser only recalculates layout once",
        ],
      },
      {
        type: "code-review",
        code: `const box = document.getElementById("animated-box");
let position = 0;

setInterval(() => {
  position += 2;
  box.style.left = position + "px";
  box.style.top = Math.sin(position / 50) * 100 + "px";
}, 10);`,
        question:
          "This animation code will produce janky results on many devices. What are the performance issues?",
        issues: [
          "Using setInterval instead of requestAnimationFrame means the updates are not synchronized with the browser's repaint cycle, causing dropped and uneven frames",
          "Animating 'left' and 'top' triggers layout recalculation on every frame, which is far more expensive than using transform (compositor-only)",
        ],
        betterVersion: `const box = document.getElementById("animated-box");
let position = 0;

function animate() {
  position += 2;
  const yOffset = Math.sin(position / 50) * 100;
  box.style.transform = \`translate(\${position}px, \${yOffset}px)\`;
  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);`,
      },
    ],
  },
  {
    slug: "measuring-and-monitoring",
    title: "Measuring & Monitoring",
    description:
      "Use Lighthouse, WebPageTest, Chrome DevTools, and Real User Metrics to find, diagnose, and track performance regressions.",
    content: [
      {
        type: "paragraph",
        text: "You cannot improve what you do not measure. Performance optimization without data is guesswork. The tools covered in this lesson let you establish baselines, identify bottlenecks, and catch regressions before your users do. The key distinction: lab tools (Lighthouse, WebPageTest) test under controlled conditions, while field tools (CrUX, RUM) measure what real users actually experience.",
      },
      {
        type: "heading",
        level: 2,
        text: "Lighthouse",
      },
      {
        type: "paragraph",
        text: "Lighthouse is Google's automated auditing tool built into Chrome DevTools. It simulates a mid-tier mobile device on a throttled 4G connection and scores your page on Performance, Accessibility, Best Practices, and SEO. The Performance score is a weighted composite of metrics including First Contentful Paint, Largest Contentful Paint, Total Blocking Time, Cumulative Layout Shift, and Speed Index.",
      },
      {
        type: "code",
        language: "js",
        code: `// Run Lighthouse programmatically in CI to catch regressions
// lighthouse-ci.config.js
module.exports = {
  ci: {
    collect: {
      url: [
        "http://localhost:3000/",
        "http://localhost:3000/dashboard",
        "http://localhost:3000/products",
      ],
      numberOfRuns: 3, // Run 3 times and take the median
    },
    assert: {
      assertions: {
        "categories:performance": ["error", { minScore: 0.9 }],
        "first-contentful-paint": ["warn", { maxNumericValue: 1500 }],
        "largest-contentful-paint": ["error", { maxNumericValue: 2500 }],
        "cumulative-layout-shift": ["error", { maxNumericValue: 0.1 }],
        "total-blocking-time": ["warn", { maxNumericValue: 300 }],
      },
    },
    upload: {
      target: "temporary-public-storage",
    },
  },
};`,
        caption:
          "Lighthouse CI runs performance audits in your CI pipeline and fails the build if metrics regress past your thresholds.",
      },
      {
        type: "callout",
        variant: "warning",
        text: "Lighthouse scores vary between runs because of CPU throttling simulation and network variability. Always run Lighthouse at least 3 times and use the median result. Never make performance decisions based on a single Lighthouse run.",
      },
      {
        type: "heading",
        level: 2,
        text: "WebPageTest",
      },
      {
        type: "paragraph",
        text: "WebPageTest is a free tool that tests your page from real browsers in real locations around the world. Unlike Lighthouse, it gives you a waterfall chart of every network request, a filmstrip view showing exactly what the user sees at each point in time, and detailed metrics for both first and repeat views. It is the gold standard for diagnosing loading performance issues.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Waterfall chart: reveals which resources block rendering and which load in parallel",
          "Filmstrip view: shows the visual progress of the page at 100ms intervals",
          "First View vs Repeat View: shows the impact of browser caching on load times",
          "Connection view: reveals how many TCP connections are opened and when",
          "Custom scripting: automate multi-step interactions like login flows before testing",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Chrome DevTools Performance Tab",
      },
      {
        type: "paragraph",
        text: "The Performance tab in Chrome DevTools records a timeline of everything the browser does: JavaScript execution, layout calculations, paint operations, and compositing. It is the most powerful tool for diagnosing runtime performance issues like janky scrolling, slow interactions, and long tasks that block the main thread.",
      },
      {
        type: "code",
        language: "js",
        code: `// Use the Performance API to measure specific operations in your code
// These markers appear in the DevTools Performance timeline

performance.mark("data-fetch-start");

const data = await fetch("/api/dashboard-metrics").then((r) => r.json());

performance.mark("data-fetch-end");
performance.measure("Dashboard API Call", "data-fetch-start", "data-fetch-end");

performance.mark("render-start");

renderDashboard(data);

performance.mark("render-end");
performance.measure("Dashboard Render", "render-start", "render-end");

// Log measurements
const measures = performance.getEntriesByType("measure");
measures.forEach((m) => {
  console.log(\`\${m.name}: \${m.duration.toFixed(1)}ms\`);
});`,
        caption:
          "performance.mark() and performance.measure() create custom entries visible in the DevTools Performance tab, making it easy to pinpoint slow operations.",
      },
      {
        type: "heading",
        level: 2,
        text: "Real User Metrics (RUM)",
      },
      {
        type: "paragraph",
        text: "Lab tools tell you how your site could perform; RUM tells you how it actually performs for real users on real devices and networks. The web-vitals library from Google makes it easy to collect Core Web Vitals from every page load and send them to your analytics platform.",
      },
      {
        type: "code",
        language: "js",
        code: `// Collect Core Web Vitals from real users using the web-vitals library
import { onLCP, onINP, onCLS } from "web-vitals";

function sendToAnalytics(metric) {
  const payload = {
    name: metric.name,          // "LCP", "INP", or "CLS"
    value: metric.value,        // The metric value
    rating: metric.rating,      // "good", "needs-improvement", or "poor"
    delta: metric.delta,         // Change since last report
    id: metric.id,              // Unique ID for this page load
    navigationType: metric.navigationType, // "navigate", "reload", etc.
    url: window.location.href,
  };

  // Use sendBeacon so it does not get cancelled on page unload
  navigator.sendBeacon("/api/vitals", JSON.stringify(payload));
}

onLCP(sendToAnalytics);
onINP(sendToAnalytics);
onCLS(sendToAnalytics);`,
        caption:
          "The web-vitals library reports the same Core Web Vitals that Google measures in CrUX. Use navigator.sendBeacon to ensure data is sent even when the user navigates away.",
      },
      {
        type: "callout",
        variant: "info",
        text: "Google's Chrome User Experience Report (CrUX) provides 28-day rolling real user data for any origin with enough traffic. Access it via PageSpeed Insights, BigQuery, or the CrUX API. It is the same data Google uses for search ranking, so it is the definitive source of truth for your Core Web Vitals.",
      },
    ],
    quiz: [
      {
        type: "multiple-choice",
        question:
          "What is the key difference between lab performance data and field (RUM) performance data?",
        options: [
          "Lab data is faster because it uses better hardware",
          "Lab data is collected under controlled, simulated conditions; field data reflects real user experiences on real devices",
          "Field data is only available for sites with over 1 million visits",
          "Lab data measures Core Web Vitals but field data does not",
        ],
        correct: 1,
        explanation:
          "Lab tools like Lighthouse run under controlled conditions (specific device, network, location). Field/RUM data comes from real users on real devices, networks, and locations. Both are valuable: lab data for debugging, field data for understanding actual user experience.",
      },
      {
        type: "explain-this",
        prompt:
          "Explain why you should use navigator.sendBeacon() instead of fetch() when reporting performance metrics.",
        keyPoints: [
          "navigator.sendBeacon() is designed for sending data when the user is leaving the page (unload, visibilitychange, pagehide)",
          "Regular fetch() requests can be cancelled by the browser when the page is unloading, meaning you lose performance data for page navigations",
          "sendBeacon() is non-blocking and guaranteed to be queued by the browser even during page teardown, ensuring no data is lost",
        ],
      },
      {
        type: "code-review",
        code: `// Performance monitoring setup
if (process.env.NODE_ENV === "production") {
  window.addEventListener("load", () => {
    const lcp = performance.getEntriesByType("largest-contentful-paint");
    const fid = performance.getEntriesByType("first-input");
    const cls = performance.getEntriesByType("layout-shift");

    fetch("/api/metrics", {
      method: "POST",
      body: JSON.stringify({
        lcp: lcp[0]?.startTime,
        fid: fid[0]?.processingStart - fid[0]?.startTime,
        cls: cls.reduce((sum, entry) => sum + entry.value, 0),
      }),
    });
  });
}`,
        question:
          "This RUM collection code has several issues that will produce unreliable data. What are they?",
        issues: [
          "LCP and CLS can change after the load event fires (e.g., late images, dynamic content), so collecting them at load time misses the final values",
          "Using fetch() instead of navigator.sendBeacon() means metric reports will be cancelled if the user navigates away before the request completes",
          "Manually calculating metrics from PerformanceObserver entries is error-prone; the web-vitals library handles edge cases and matches CrUX methodology",
        ],
        betterVersion: `import { onLCP, onINP, onCLS } from "web-vitals";

function sendMetric(metric) {
  navigator.sendBeacon(
    "/api/metrics",
    JSON.stringify({
      name: metric.name,
      value: metric.value,
      rating: metric.rating,
      id: metric.id,
    })
  );
}

onLCP(sendMetric);
onINP(sendMetric);
onCLS(sendMetric);`,
      },
    ],
  },
];
