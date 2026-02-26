export const lessons = [
  // ─────────────────────────────────────────────
  // Lesson 1: ARIA Roles & Properties
  // ─────────────────────────────────────────────
  {
    slug: "aria-roles-and-properties",
    title: "ARIA Roles & Properties",
    description:
      "When to reach for ARIA, when to step back and let semantic HTML do the work, and how landmark roles and live regions actually function.",
    content: [
      {
        type: "paragraph",
        text: "ARIA (Accessible Rich Internet Applications) is a set of attributes you add to HTML elements to communicate meaning to assistive technology. It does not change how an element looks or behaves in the browser.it only changes what the accessibility tree reports. That distinction is the single most important thing to understand before writing a single aria- attribute.",
      },
      {
        type: "heading",
        level: 2,
        text: "The First Rule of ARIA",
      },
      {
        type: "callout",
        variant: "warning",
        text: "If you can use a native HTML element or attribute with the semantics and behavior you require already built in, do so. Do not repurpose an element and add ARIA to make it accessible when a native element already exists. A <button> is always better than a <div role=\"button\">.",
      },
      {
        type: "paragraph",
        text: "ARIA exists to bridge gaps.custom widgets, dynamic content, and situations where HTML alone falls short. It is not a replacement for semantic markup. Every time you add role, aria-label, or aria-expanded to an element, you are taking on responsibility that the browser would have handled for free with the right native element.",
      },
      {
        type: "heading",
        level: 2,
        text: "Landmark Roles",
      },
      {
        type: "paragraph",
        text: "Landmark roles let screen reader users jump between major sections of a page. Most of the time, semantic HTML elements already provide these roles automatically. Here is the mapping you need to know:",
      },
      {
        type: "comparison",
        bad: {
          code: "<div role=\"banner\">\n  <div role=\"navigation\">\n    <a href=\"/\">Home</a>\n    <a href=\"/about\">About</a>\n  </div>\n</div>\n<div role=\"main\">\n  <div role=\"region\" aria-label=\"Featured\">\n    ...\n  </div>\n</div>\n<div role=\"contentinfo\">\n  <p>&copy; 2026</p>\n</div>",
          label: "Avoid.ARIA on generic divs",
        },
        good: {
          code: "<header>\n  <nav aria-label=\"Primary\">\n    <a href=\"/\">Home</a>\n    <a href=\"/about\">About</a>\n  </nav>\n</header>\n<main>\n  <section aria-label=\"Featured\">\n    ...\n  </section>\n</main>\n<footer>\n  <p>&copy; 2026</p>\n</footer>",
          label: "Better.semantic elements with implicit roles",
        },
        explanation:
          "The semantic HTML version carries the same accessibility information with less code and zero risk of role misuse. You only need explicit role attributes when no native element maps to the role you need.",
      },
      {
        type: "heading",
        level: 2,
        text: "Live Regions",
      },
      {
        type: "paragraph",
        text: "Live regions are how you tell a screen reader \"something just changed on the page, announce it.\" Without them, dynamic updates.toast notifications, form validation errors, chat messages.are completely invisible to users who cannot see the screen.",
      },
      {
        type: "code",
        language: "html",
        code: "<!-- Polite: waits for the screen reader to finish current speech -->\n<div aria-live=\"polite\" aria-atomic=\"true\" class=\"sr-status\">\n  <!-- JS injects status messages here -->\n</div>\n\n<!-- Assertive: interrupts immediately.use sparingly -->\n<div aria-live=\"assertive\" role=\"alert\">\n  <!-- Critical errors only -->\n</div>",
        caption:
          "Live region containers should exist in the DOM on page load. Injecting both the container and the message at the same time is unreliable across screen readers.",
      },
      {
        type: "callout",
        variant: "tip",
        text: "A common pattern is to have a single visually-hidden live region at the bottom of your <body> that acts as an announcement channel. Your JavaScript pushes text into it whenever the user needs to hear something. This avoids scattering aria-live across your components.",
      },
      {
        type: "heading",
        level: 3,
        text: "Key ARIA States and Properties",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "aria-expanded: communicates whether a collapsible section (accordion, dropdown) is open or closed. Must be toggled in sync with the visual state.",
          "aria-hidden=\"true\": removes an element and all its children from the accessibility tree entirely. Use it for decorative content or duplicated visuals.never on content a user needs.",
          "aria-describedby: links an element to a longer description elsewhere in the DOM. Great for input fields with help text or error messages.",
          "aria-current=\"page\": marks the current page link in a navigation. Screen readers announce it as \"current page\" so users know where they are.",
          "aria-controls: declares a relationship between a trigger and the element it controls. Support is inconsistent, but it is still good practice for discoverability.",
        ],
      },
    ],
    quiz: [
      {
        type: "multiple-choice",
        question:
          "You need a clickable element that submits a form. Which approach is most accessible?",
        options: [
          "<button type=\"submit\">Send</button>",
          "<div role=\"button\" tabindex=\"0\" onclick=\"submit()\">Send</div>",
          "<a href=\"#\" role=\"button\" onclick=\"submit()\">Send</a>",
          "<span aria-label=\"Send\" onclick=\"submit()\">Send</span>",
        ],
        correct: 0,
        explanation:
          "A native <button> provides keyboard interaction (Enter and Space), form submission behavior, and the correct role.all for free. The ARIA alternatives require you to manually re-implement focus, keyboard handling, and form integration.",
      },
      {
        type: "explain-this",
        prompt:
          "Explain what aria-live=\"polite\" does and when you would use it instead of aria-live=\"assertive\".",
        keyPoints: [
          "aria-live=\"polite\" queues the announcement and waits until the screen reader finishes its current speech before reading the new content.",
          "aria-live=\"assertive\" interrupts whatever the screen reader is currently saying, which can be disorienting if overused.",
          "Use \"polite\" for non-urgent updates like status messages, search result counts, or saved confirmations. Reserve \"assertive\" for critical alerts like session timeouts or destructive error states.",
        ],
      },
      {
        type: "code-review",
        code: "<div class=\"modal\" role=\"dialog\">\n  <div class=\"modal-header\">\n    <span class=\"close-icon\" onclick=\"closeModal()\">&times;</span>\n  </div>\n  <div class=\"modal-body\">\n    <h3>Delete account</h3>\n    <p>This action cannot be undone.</p>\n    <div role=\"button\" onclick=\"deleteAccount()\">Confirm</div>\n  </div>\n</div>",
        question: "What accessibility issues exist in this modal?",
        issues: [
          "The dialog has no accessible label.it needs aria-labelledby pointing to the heading or an aria-label.",
          "The close button is a <span> with no role, no keyboard support, and no accessible name. It should be a <button> with an aria-label like \"Close dialog\".",
          "The confirm action is a <div role=\"button\"> with no tabindex and no keyboard event handler. It should be a native <button>.",
          "There is no focus management.when the modal opens, focus should move into it, and when it closes, focus should return to the trigger element.",
        ],
        betterVersion:
          "<div class=\"modal\" role=\"dialog\" aria-labelledby=\"modal-title\" aria-modal=\"true\">\n  <div class=\"modal-header\">\n    <button type=\"button\" class=\"close-btn\" aria-label=\"Close dialog\" onclick=\"closeModal()\">\n      &times;\n    </button>\n  </div>\n  <div class=\"modal-body\">\n    <h3 id=\"modal-title\">Delete account</h3>\n    <p>This action cannot be undone.</p>\n    <button type=\"button\" class=\"btn-danger\" onclick=\"deleteAccount()\">Confirm</button>\n  </div>\n</div>",
      },
    ],
  },

  // ─────────────────────────────────────────────
  // Lesson 2: Keyboard Navigation
  // ─────────────────────────────────────────────
  {
    slug: "keyboard-navigation",
    title: "Keyboard Navigation",
    description:
      "Focus management, logical tab order, skip links, and focus trapping.the mechanics that make interfaces usable without a mouse.",
    content: [
      {
        type: "paragraph",
        text: "Every interactive element on your page must be reachable and operable with a keyboard alone. This is not an edge case.it covers screen reader users, people with motor impairments, power users who prefer the keyboard, and anyone with a temporarily broken trackpad. If you build for the keyboard first, mouse and touch support come almost for free.",
      },
      {
        type: "heading",
        level: 2,
        text: "Tab Order and tabindex",
      },
      {
        type: "paragraph",
        text: "The browser determines tab order from the DOM order of focusable elements. Links, buttons, inputs, selects, and textareas are focusable by default. Everything else is not. The tabindex attribute lets you adjust this, but most values are a mistake.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "tabindex=\"0\".puts an element into the natural tab order based on its DOM position. Use this when you need a non-interactive element to be focusable (e.g., a custom widget).",
          "tabindex=\"-1\".makes an element focusable via JavaScript (.focus()) but removes it from the tab order. Essential for focus management in SPAs and modals.",
          "tabindex=\"1\" or higher.forces an element to the front of the tab order regardless of DOM position. Almost always a bad idea. It creates confusing, unpredictable navigation. Avoid it.",
        ],
      },
      {
        type: "callout",
        variant: "info",
        text: "If you find yourself reaching for positive tabindex values, it is a sign that your DOM order does not match your visual order. Fix the HTML structure or CSS layout instead.that benefits everyone, not just keyboard users.",
      },
      {
        type: "heading",
        level: 2,
        text: "Skip Links",
      },
      {
        type: "paragraph",
        text: "A skip link is a hidden anchor that appears on focus, letting keyboard users jump past repetitive navigation blocks straight to the main content. It should be the very first focusable element on the page.",
      },
      {
        type: "code",
        language: "html",
        code: "<body>\n  <a href=\"#main-content\" class=\"skip-link\">Skip to main content</a>\n  <header>\n    <nav><!-- 15 links the user would otherwise have to tab through --></nav>\n  </header>\n  <main id=\"main-content\" tabindex=\"-1\">\n    <!-- Page content -->\n  </main>\n</body>",
        caption:
          "The tabindex=\"-1\" on <main> ensures focus actually moves there in all browsers when the skip link is activated.",
      },
      {
        type: "code",
        language: "css",
        code: ".skip-link {\n  position: absolute;\n  top: -100%;\n  left: 16px;\n  padding: 8px 16px;\n  background: var(--color-primary);\n  color: #fff;\n  border-radius: 4px;\n  z-index: 9999;\n  text-decoration: none;\n  font-weight: 600;\n}\n\n.skip-link:focus {\n  top: 16px;\n}",
        caption:
          "The skip link is hidden off-screen until focused. A simple top transition makes it slide in smoothly.",
      },
      {
        type: "heading",
        level: 2,
        text: "Focus Trapping in Modals",
      },
      {
        type: "paragraph",
        text: "When a modal dialog is open, keyboard focus must be trapped inside it. If a user presses Tab at the last focusable element inside the modal, focus should wrap to the first. If they press Shift+Tab at the first, it wraps to the last. Focus must never escape behind the modal into the obscured page content.",
      },
      {
        type: "code",
        language: "js",
        code: "function trapFocus(modalElement) {\n  const focusable = modalElement.querySelectorAll(\n    'button, [href], input, select, textarea, [tabindex]:not([tabindex=\"-1\"])'\n  );\n  const first = focusable[0];\n  const last = focusable[focusable.length - 1];\n\n  modalElement.addEventListener('keydown', (e) => {\n    if (e.key !== 'Tab') return;\n\n    if (e.shiftKey && document.activeElement === first) {\n      e.preventDefault();\n      last.focus();\n    } else if (!e.shiftKey && document.activeElement === last) {\n      e.preventDefault();\n      first.focus();\n    }\n  });\n\n  // Move focus into the modal on open\n  first.focus();\n}",
        caption:
          "A minimal focus trap. In production, consider using a well-tested library like focus-trap or the native <dialog> element which handles this for you.",
      },
      {
        type: "heading",
        level: 3,
        text: "Focus Restoration",
      },
      {
        type: "paragraph",
        text: "When a modal closes, focus must return to the element that triggered it. Without this, focus drops to the top of the page or gets lost, which is disorienting. Store a reference to the trigger before opening the modal and call trigger.focus() on close.",
      },
      {
        type: "callout",
        variant: "tip",
        text: "The native <dialog> element with showModal() handles focus trapping, Escape to close, inert background, and focus restoration out of the box. If your browser support allows it, use it instead of building custom modals. The amount of accessibility work it saves is significant.",
      },
    ],
    quiz: [
      {
        type: "multiple-choice",
        question: "What does tabindex=\"-1\" do to an element?",
        options: [
          "Removes the element from the accessibility tree entirely",
          "Makes the element focusable via JavaScript but removes it from the natural tab order",
          "Places the element at the end of the tab order",
          "Prevents the element from receiving any focus, including programmatic focus",
        ],
        correct: 1,
        explanation:
          "tabindex=\"-1\" removes the element from the sequential tab order (you cannot Tab to it), but it can still receive focus programmatically via element.focus(). This is essential for focus management patterns like moving focus into modals, skip link targets, or SPA route changes.",
      },
      {
        type: "code-review",
        code: "<nav>\n  <div tabindex=\"3\" onclick=\"goHome()\">Home</div>\n  <div tabindex=\"1\" onclick=\"goAbout()\">About</div>\n  <div tabindex=\"2\" onclick=\"goContact()\">Contact</div>\n</nav>",
        question:
          "What are the problems with this navigation and how would you fix it?",
        issues: [
          "Positive tabindex values force an artificial tab order (About -> Contact -> Home) that contradicts the visual order, confusing keyboard users.",
          "Using <div> elements for navigation links provides no semantic meaning.screen readers will not announce these as links or interactive elements.",
          "There are no keyboard event handlers.onclick alone does not fire on Enter/Space for non-interactive elements.",
          "No href means these are not real links, so they will not appear in screen reader link lists or show destination URLs on hover.",
        ],
        betterVersion:
          "<nav aria-label=\"Primary\">\n  <a href=\"/\">Home</a>\n  <a href=\"/about\">About</a>\n  <a href=\"/contact\">Contact</a>\n</nav>",
      },
      {
        type: "explain-this",
        prompt:
          "Why is focus management important in single-page applications (SPAs), and what should happen when the route changes?",
        keyPoints: [
          "In a traditional multi-page site, a full page load resets focus to the top of the document and the screen reader announces the new page title. SPAs do not trigger a page load, so without manual focus management, the user has no indication that the page changed.",
          "When a route changes in an SPA, focus should be moved to the main content area or to a heading that describes the new page. The element receiving focus typically needs tabindex=\"-1\" since headings and <main> are not natively focusable.",
          "An aria-live region or document.title update should announce the new route context so screen reader users know where they are. Many SPA routers (like Next.js or Remix) handle this automatically, but custom routing often misses it.",
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────
  // Lesson 3: Screen Reader Patterns
  // ─────────────────────────────────────────────
  {
    slug: "screen-reader-patterns",
    title: "Screen Reader Patterns",
    description:
      "How assistive technology actually reads your pages, how to write effective alt text, and when to use aria-label vs aria-labelledby.",
    content: [
      {
        type: "paragraph",
        text: "A screen reader does not see your page the way a sighted user does. It reads a linearized version of the accessibility tree.a structured representation that the browser builds from your HTML. It strips away visual layout entirely. Columns, grids, floats.none of that matters. What matters is the DOM order, semantic roles, and the text content or accessible names of each element.",
      },
      {
        type: "heading",
        level: 2,
        text: "How a Screen Reader Navigates",
      },
      {
        type: "paragraph",
        text: "Screen reader users rarely read a page top to bottom. They use shortcuts to jump between elements: H to move between headings, D for landmarks, K for links, F for form fields, T for tables. If your heading hierarchy is broken (jumping from h1 to h4), users lose their mental map. If your landmarks are missing, they cannot jump to the nav or main content efficiently.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Headings act as a table of contents. The h1 is the page title, h2 elements are major sections, h3 elements are subsections. Never skip levels.",
          "Landmarks (header, nav, main, aside, footer) let users jump between regions. Label duplicate landmarks with aria-label (e.g., two <nav> elements should be distinguished as \"Primary\" and \"Footer\").",
          "Links are collected into a list. \"Click here\" and \"Read more\" are useless in a link list.each link text must make sense in isolation.",
          "Form fields are announced with their label. If an input has no associated <label>, the screen reader says nothing useful.just \"edit text, blank.\"",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Alt Text Strategy",
      },
      {
        type: "paragraph",
        text: "Alt text is not a description of what an image looks like.it is a replacement for the image when the image is not available. The right alt text depends entirely on the image's purpose in context.",
      },
      {
        type: "comparison",
        bad: {
          code: "<!-- Decorative icon next to a label -->\n<img src=\"/icons/email.svg\" alt=\"An icon showing an envelope\" />\n<span>Email us</span>\n\n<!-- Product photo -->\n<img src=\"/shoes/red-runner.jpg\" alt=\"image\" />\n\n<!-- Informational chart -->\n<img src=\"/charts/q4-revenue.png\" alt=\"Chart\" />",
          label: "Avoid.lazy or redundant alt text",
        },
        good: {
          code: "<!-- Decorative icon.hide it -->\n<img src=\"/icons/email.svg\" alt=\"\" role=\"presentation\" />\n<span>Email us</span>\n\n<!-- Product photo.describe what matters for purchase -->\n<img src=\"/shoes/red-runner.jpg\" alt=\"Red mesh running shoe with white sole, side view\" />\n\n<!-- Chart.describe the data conclusion -->\n<img src=\"/charts/q4-revenue.png\" alt=\"Q4 revenue grew 23% to $4.2M, driven by enterprise accounts\" />",
          label: "Better.purpose-driven alt text",
        },
        explanation:
          "Decorative images get empty alt (alt=\"\") so screen readers skip them. Product images describe what a buyer needs to know. Data images convey the insight, not just \"chart.\" The question to ask is always: if this image disappeared, what text would take its place?",
      },
      {
        type: "heading",
        level: 2,
        text: "aria-label vs aria-labelledby",
      },
      {
        type: "paragraph",
        text: "Both provide an accessible name for an element, but they work differently and have different use cases. Understanding when to reach for each one prevents a class of bugs where elements end up with double names or no name at all.",
      },
      {
        type: "code",
        language: "html",
        code: "<!-- aria-label: inline string, not visible on screen -->\n<button aria-label=\"Close dialog\" class=\"icon-btn\">\n  <svg><!-- X icon --></svg>\n</button>\n\n<!-- aria-labelledby: references visible text already in the DOM -->\n<section aria-labelledby=\"pricing-heading\">\n  <h2 id=\"pricing-heading\">Pricing</h2>\n  <p>Choose a plan that works for you.</p>\n</section>\n\n<!-- aria-describedby: adds supplementary info, not the name -->\n<input\n  type=\"password\"\n  aria-labelledby=\"pw-label\"\n  aria-describedby=\"pw-hint\"\n/>\n<label id=\"pw-label\">Password</label>\n<p id=\"pw-hint\">Must be at least 12 characters with one number.</p>",
        caption:
          "aria-label is for when there is no visible text to reference. aria-labelledby points to existing visible text. aria-describedby adds extra context without replacing the name.",
      },
      {
        type: "callout",
        variant: "warning",
        text: "aria-label overrides all child text content. If you put aria-label on a <nav> that contains links, the nav's accessible name changes but the links inside still keep their own names. However, if you put aria-label on a <button> that has visible text, the visible text is replaced in the accessibility tree. This mismatch between what sighted users see and what screen readers announce is a WCAG violation (2.5.3 Label in Name).",
      },
      {
        type: "heading",
        level: 3,
        text: "Visually Hidden Text",
      },
      {
        type: "paragraph",
        text: "Sometimes neither aria-label nor aria-labelledby is the right tool. When you need text that screen readers announce but sighted users do not see, use a visually-hidden CSS class. Unlike display:none or visibility:hidden, visually-hidden content remains in the accessibility tree.",
      },
      {
        type: "code",
        language: "css",
        code: ".sr-only {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  padding: 0;\n  margin: -1px;\n  overflow: hidden;\n  clip: rect(0, 0, 0, 0);\n  white-space: nowrap;\n  border: 0;\n}",
        caption:
          "The standard visually-hidden class. Use it for skip link text, icon-only button labels, or additional context that would be redundant for sighted users.",
      },
    ],
    quiz: [
      {
        type: "multiple-choice",
        question:
          "An image is used purely for decoration (it adds no information). What is the correct alt attribute?",
        options: [
          "alt=\"Decorative image\"",
          "Do not include an alt attribute at all",
          "alt=\"\"",
          "alt=\"decoration\"",
        ],
        correct: 2,
        explanation:
          "An empty alt attribute (alt=\"\") tells screen readers to skip the image entirely. Omitting alt altogether is invalid HTML and causes screen readers to fall back to reading the filename, which is worse. Descriptive alt like \"Decorative image\" forces the screen reader to announce something useless.",
      },
      {
        type: "explain-this",
        prompt:
          "What is the difference between aria-label and aria-labelledby, and when should you prefer one over the other?",
        keyPoints: [
          "aria-label takes an inline string value and is best for elements that have no visible text counterpart, like icon-only buttons or navigation landmarks that need differentiation.",
          "aria-labelledby references the id of another element that contains visible text. It is preferred when a visible label already exists because it keeps the visible text and accessible name in sync.if the visible text changes, the accessible name updates automatically.",
          "aria-labelledby can reference multiple ids (space-separated) to concatenate text from several elements, which is useful for complex labels like \"Delete\" + \"project-name\" in a table row.",
        ],
      },
      {
        type: "code-review",
        code: "<nav>\n  <a href=\"/\">Home</a>\n  <a href=\"/products\">Products</a>\n  <a href=\"/about\">About</a>\n</nav>\n<main>\n  <h1>Our Products</h1>\n  <section>\n    <h4>Enterprise Plan</h4>\n    <p>For large teams.</p>\n    <a href=\"/products/enterprise\">Read more</a>\n  </section>\n  <section>\n    <h4>Starter Plan</h4>\n    <p>For individuals.</p>\n    <a href=\"/products/starter\">Read more</a>\n  </section>\n</main>\n<nav>\n  <a href=\"/privacy\">Privacy</a>\n  <a href=\"/terms\">Terms</a>\n</nav>",
        question:
          "What screen reader usability issues exist in this page structure?",
        issues: [
          "The heading hierarchy skips from h1 to h4.it should go h1 then h2. Screen reader users navigating by heading level will miss these sections entirely when pressing the 2 or 3 key.",
          "Both <nav> elements lack aria-label attributes. A screen reader user hearing \"navigation\" twice has no way to tell them apart. They should be labeled, e.g., aria-label=\"Primary\" and aria-label=\"Legal\".",
          "The \"Read more\" links are identical and meaningless in a link list. They should include context like \"Read more about Enterprise Plan\".either via aria-label or visually hidden text.",
          "The <section> elements have no accessible name. A section without an aria-label or aria-labelledby is not treated as a landmark and provides no navigation benefit.",
        ],
        betterVersion:
          "<nav aria-label=\"Primary\">\n  <a href=\"/\">Home</a>\n  <a href=\"/products\">Products</a>\n  <a href=\"/about\">About</a>\n</nav>\n<main>\n  <h1>Our Products</h1>\n  <section aria-labelledby=\"enterprise-heading\">\n    <h2 id=\"enterprise-heading\">Enterprise Plan</h2>\n    <p>For large teams.</p>\n    <a href=\"/products/enterprise\">Read more<span class=\"sr-only\"> about Enterprise Plan</span></a>\n  </section>\n  <section aria-labelledby=\"starter-heading\">\n    <h2 id=\"starter-heading\">Starter Plan</h2>\n    <p>For individuals.</p>\n    <a href=\"/products/starter\">Read more<span class=\"sr-only\"> about Starter Plan</span></a>\n  </section>\n</main>\n<nav aria-label=\"Legal\">\n  <a href=\"/privacy\">Privacy</a>\n  <a href=\"/terms\">Terms</a>\n</nav>",
      },
    ],
  },

  // ─────────────────────────────────────────────
  // Lesson 4: Color & Visual Accessibility
  // ─────────────────────────────────────────────
  {
    slug: "color-and-visual-accessibility",
    title: "Color & Visual Accessibility",
    description:
      "Contrast ratios, avoiding color-only information, respecting motion preferences, and designing for zoom and magnification.",
    content: [
      {
        type: "paragraph",
        text: "Roughly 1 in 12 men and 1 in 200 women have some form of color vision deficiency. An even larger group.virtually everyone.is affected by low contrast in bright sunlight, on cheap monitors, or as they age. Visual accessibility is not about a small minority. It is about resilient design that works under real conditions for real people.",
      },
      {
        type: "heading",
        level: 2,
        text: "Contrast Ratios",
      },
      {
        type: "paragraph",
        text: "WCAG defines minimum contrast ratios between foreground text and its background. The ratio is measured on a scale from 1:1 (identical colors) to 21:1 (black on white). These are the thresholds you must meet:",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Normal text (under 18px or under 14px bold): minimum 4.5:1 for AA, 7:1 for AAA.",
          "Large text (18px+ or 14px+ bold): minimum 3:1 for AA, 4.5:1 for AAA.",
          "UI components and graphical objects (icons, focus indicators, form borders): minimum 3:1 against adjacent colors.",
          "Disabled elements and purely decorative content are exempt.",
        ],
      },
      {
        type: "callout",
        variant: "tip",
        text: "Aim for AA at minimum. AAA for body text is ideal if your brand palette allows it. Use tools like the WebAIM Contrast Checker or the Chrome DevTools color picker which shows the contrast ratio in real time as you adjust colors.",
      },
      {
        type: "heading",
        level: 2,
        text: "Never Rely on Color Alone",
      },
      {
        type: "paragraph",
        text: "Color can reinforce meaning, but it must never be the only signal. A red border on an invalid input means nothing to someone who cannot see red. A green badge for \"active\" and a red badge for \"inactive\" is ambiguous to anyone with protanopia.",
      },
      {
        type: "comparison",
        bad: {
          code: "<label>Username</label>\n<input type=\"text\" class=\"error\" />\n\n<style>\n  .error { border-color: #e53e3e; }\n</style>",
          label: "Avoid.color is the only error indicator",
        },
        good: {
          code: "<label for=\"username\">Username</label>\n<input\n  id=\"username\"\n  type=\"text\"\n  class=\"error\"\n  aria-invalid=\"true\"\n  aria-describedby=\"username-error\"\n/>\n<p id=\"username-error\" class=\"error-message\">\n  <svg aria-hidden=\"true\" class=\"error-icon\"><!-- ! icon --></svg>\n  Username is required.\n</p>\n\n<style>\n  .error { border-color: #e53e3e; border-width: 2px; }\n  .error-message { color: #e53e3e; font-size: 0.875rem; }\n</style>",
          label: "Better.color + icon + text + aria attributes",
        },
        explanation:
          "The improved version uses four channels to communicate the error: color (red border), a visual icon, explicit error text, and ARIA attributes. Any single channel failing still leaves the message intact.",
      },
      {
        type: "heading",
        level: 2,
        text: "Motion and Animation Preferences",
      },
      {
        type: "paragraph",
        text: "Animations can cause nausea, dizziness, and seizures in people with vestibular disorders or photosensitive epilepsy. The prefers-reduced-motion media query lets you respect user preferences at the OS level. It is not optional.it is a responsibility.",
      },
      {
        type: "code",
        language: "css",
        code: "/* Default: include motion */\n.hero-element {\n  animation: slide-in 0.6s ease-out;\n}\n\n.card {\n  transition: transform 0.3s ease, box-shadow 0.3s ease;\n}\n\n/* Reduced motion: disable or simplify */\n@media (prefers-reduced-motion: reduce) {\n  .hero-element {\n    animation: none;\n  }\n\n  .card {\n    transition: none;\n  }\n\n  /* Or fade instead of slide.opacity changes are usually safe */\n  .hero-element {\n    animation: fade-in 0.3s ease-out;\n  }\n}",
        caption:
          "A safer pattern is to start with no motion and add it for users who have not requested reduction.but the example above works with most existing codebases.",
      },
      {
        type: "heading",
        level: 2,
        text: "Zoom and Reflow",
      },
      {
        type: "paragraph",
        text: "WCAG requires that content remains usable up to 200% zoom, and at 400% zoom at a 1280px viewport width, content should reflow into a single column with no horizontal scrolling. This means your layouts must be fluid. Fixed widths and pixel-based typography break for users who depend on magnification.",
      },
      {
        type: "code",
        language: "css",
        code: "/* Flexible type scale using clamp */\nh1 {\n  font-size: clamp(1.75rem, 4vw + 0.5rem, 3rem);\n}\n\nbody {\n  font-size: 1rem; /* respects user's browser font size setting */\n}\n\n/* Layout that reflows naturally */\n.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(18rem, 100%), 1fr));\n  gap: 1.5rem;\n}",
        caption:
          "Using rem units for typography and auto-fit grids ensures the layout adapts to zoom levels and user font size preferences without breaking.",
      },
      {
        type: "callout",
        variant: "warning",
        text: "Never use maximum-scale=1 or user-scalable=no in your viewport meta tag. These prevent pinch-to-zoom on mobile devices, which many users with low vision depend on. Some browsers now ignore these attributes, but do not rely on that.",
      },
    ],
    quiz: [
      {
        type: "multiple-choice",
        question:
          "What is the minimum contrast ratio for normal-sized body text to meet WCAG AA?",
        options: ["3:1", "4.5:1", "7:1", "2:1"],
        correct: 1,
        explanation:
          "WCAG AA requires a minimum contrast ratio of 4.5:1 for normal text (under 18px, or under 14px bold). Large text has a lower threshold of 3:1. AAA raises the requirements to 7:1 for normal text and 4.5:1 for large text.",
      },
      {
        type: "explain-this",
        prompt:
          "Explain the purpose of the prefers-reduced-motion media query and describe two strategies for implementing it.",
        keyPoints: [
          "prefers-reduced-motion detects whether the user has enabled a \"reduce motion\" setting in their operating system. It lets developers remove or simplify animations for users who experience dizziness, nausea, or seizures from motion.",
          "Strategy 1 (Subtractive): Define all animations normally, then wrap a @media (prefers-reduced-motion: reduce) block that sets animation: none and transition: none on animated elements.",
          "Strategy 2 (Additive / Motion-safe): Start with no animations by default and only add them inside a @media (prefers-reduced-motion: no-preference) block. This approach is safer because new animations are opt-in and users who prefer reduced motion are protected by default.",
        ],
      },
      {
        type: "code-review",
        code: "<head>\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no\">\n</head>\n<body>\n  <div class=\"status-badge\" style=\"background: green; color: white;\">Active</div>\n  <div class=\"status-badge\" style=\"background: red; color: white;\">Inactive</div>\n  <p style=\"color: #aaa; font-size: 12px;\">Last updated 2 hours ago</p>\n</body>",
        question:
          "Identify the visual accessibility issues in this code.",
        issues: [
          "The viewport meta tag includes maximum-scale=1 and user-scalable=no, which prevents pinch-to-zoom.a critical feature for users with low vision.",
          "The status badges rely solely on color (green vs red) to differentiate Active and Inactive states. Users with red-green color blindness cannot tell them apart. Add an icon, pattern, or different shape.",
          "The timestamp text (#aaa on white) has a contrast ratio of approximately 2.3:1, well below the 4.5:1 minimum for its 12px font size.",
          "The 12px font size is set in pixels, ignoring user font size preferences. It should use rem units.",
        ],
        betterVersion:
          "<head>\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n</head>\n<body>\n  <div class=\"status-badge active\">\n    <svg aria-hidden=\"true\" class=\"icon-check\"><!-- checkmark --></svg>\n    Active\n  </div>\n  <div class=\"status-badge inactive\">\n    <svg aria-hidden=\"true\" class=\"icon-x\"><!-- X mark --></svg>\n    Inactive\n  </div>\n  <p class=\"meta-text\">Last updated 2 hours ago</p>\n\n  <style>\n    .active { background: #276749; color: white; }\n    .inactive { background: #9b2c2c; color: white; }\n    .meta-text { color: #595959; font-size: 0.875rem; }\n  </style>\n</body>",
      },
    ],
  },

  // ─────────────────────────────────────────────
  // Lesson 5: Testing & Auditing
  // ─────────────────────────────────────────────
  {
    slug: "testing-and-auditing",
    title: "Testing & Auditing",
    description:
      "Using axe, Lighthouse, and manual testing checklists to catch real accessibility issues.and understanding what automated tools cannot find.",
    content: [
      {
        type: "paragraph",
        text: "Automated tools catch roughly 30-40% of accessibility issues. That is not a failure of the tools.it is the nature of the problem. A tool can check that an image has an alt attribute, but it cannot tell you if the alt text is actually useful. A tool can verify contrast ratios, but it cannot determine if the reading order makes sense. Automated testing is the starting point, not the finish line.",
      },
      {
        type: "heading",
        level: 2,
        text: "Automated Tools: axe and Lighthouse",
      },
      {
        type: "paragraph",
        text: "axe-core is the most widely-used accessibility testing engine. It powers browser extensions (axe DevTools), CI integrations, and testing libraries. Lighthouse, built into Chrome DevTools, includes an accessibility audit that also uses axe under the hood. Start every project with both.",
      },
      {
        type: "code",
        language: "js",
        code: "// Integration test with axe-core and Playwright\nimport { test, expect } from '@playwright/test';\nimport AxeBuilder from '@axe-core/playwright';\n\ntest('homepage has no accessibility violations', async ({ page }) => {\n  await page.goto('/');\n\n  const results = await new AxeBuilder({ page })\n    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])\n    .analyze();\n\n  expect(results.violations).toEqual([]);\n});\n\ntest('modal dialog is accessible when open', async ({ page }) => {\n  await page.goto('/dashboard');\n  await page.getByRole('button', { name: 'New project' }).click();\n\n  const results = await new AxeBuilder({ page })\n    .include('[role=\"dialog\"]')\n    .analyze();\n\n  expect(results.violations).toEqual([]);\n});",
        caption:
          "Running axe in your integration tests catches regressions early. The withTags method lets you target specific WCAG conformance levels.",
      },
      {
        type: "callout",
        variant: "info",
        text: "Lighthouse accessibility scores are useful as a trend indicator, not an absolute measure. A 100 score does not mean your site is accessible.it means Lighthouse found no violations in the subset it can test. Treat it as a minimum bar, not a target.",
      },
      {
        type: "heading",
        level: 2,
        text: "Manual Testing Checklist",
      },
      {
        type: "paragraph",
        text: "Manual testing catches the 60% that automated tools miss. Build this into your development workflow the same way you build in code review. These checks should happen on every feature, not just during an annual audit.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Keyboard-only navigation: Unplug your mouse. Can you reach every interactive element with Tab? Can you activate everything with Enter or Space? Can you dismiss modals with Escape? Is focus visible at all times?",
          "Zoom to 200%: Does the layout still work? Is any content cut off or overlapping? Can you still read and interact with everything?",
          "Screen reader walkthrough: Turn on VoiceOver (Mac), NVDA (Windows), or TalkBack (Android). Navigate by headings.is the hierarchy logical? Do form fields announce their labels? Are dynamic changes announced?",
          "Color contrast spot-check: Use the browser's color picker on your smallest, lightest text. Does it meet 4.5:1? Check disabled states and placeholder text too.",
          "Reduced motion: Enable \"Reduce motion\" in your OS settings. Are animations removed or simplified? Does the page still make sense without them?",
          "High contrast mode: Enable Windows High Contrast Mode or forced-colors. Do your custom components still have visible borders and focus indicators?",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Screen Reader Testing Basics",
      },
      {
        type: "paragraph",
        text: "If you have never used a screen reader, the learning curve is steep but the payoff is immediate. You will find issues in five minutes that no automated tool would ever catch. Here are the essentials to get started with VoiceOver on macOS, since it requires zero installation.",
      },
      {
        type: "code",
        language: "html",
        code: "<!-- VoiceOver Quick Reference (macOS) -->\n<!--\n  Turn on/off:  Cmd + F5 (or Touch ID triple-press)\n  VO key:       Ctrl + Option (hold both, then press other keys)\n  Read next:    VO + Right Arrow\n  Read prev:    VO + Left Arrow\n  Interact:     VO + Shift + Down Arrow (enter a group)\n  Stop interact: VO + Shift + Up Arrow (exit a group)\n  Rotor:        VO + U (navigate by headings, links, landmarks)\n  Activate:     VO + Space\n-->",
        caption:
          "Keep this cheat sheet nearby for your first few testing sessions. The Rotor (VO+U) is especially powerful.it gives you a list of all headings, links, or landmarks to jump between.",
      },
      {
        type: "callout",
        variant: "tip",
        text: "When testing with a screen reader, close your eyes for part of the session. It forces you to rely entirely on the audio output and exposes issues you would unconsciously compensate for when you can see the screen. Even 60 seconds of eyes-closed testing is revealing.",
      },
      {
        type: "heading",
        level: 3,
        text: "Integrating Accessibility into CI/CD",
      },
      {
        type: "paragraph",
        text: "The most effective accessibility strategy is one that runs automatically on every pull request. Configure axe-core in your test suite, add Lighthouse CI to your pipeline, and block merges when violations are introduced. This catches the low-hanging 30-40% automatically and lets human reviewers focus on the nuanced issues that require judgment.",
      },
      {
        type: "code",
        language: "js",
        code: "// lighthouserc.js.Lighthouse CI configuration\nmodule.exports = {\n  ci: {\n    collect: {\n      url: ['http://localhost:3000/', 'http://localhost:3000/dashboard'],\n      numberOfRuns: 3,\n    },\n    assert: {\n      assertions: {\n        'categories:accessibility': ['error', { minScore: 0.9 }],\n        'color-contrast': 'error',\n        'heading-order': 'error',\n        'image-alt': 'error',\n        'label': 'error',\n        'link-name': 'error',\n        'button-name': 'error',\n      },\n    },\n    upload: {\n      target: 'temporary-public-storage',\n    },\n  },\n};",
        caption:
          "Lighthouse CI can enforce minimum accessibility scores and flag specific violations as errors that block the build.",
      },
    ],
    quiz: [
      {
        type: "multiple-choice",
        question:
          "What percentage of accessibility issues can automated tools like axe typically detect?",
        options: [
          "80-90%",
          "60-70%",
          "30-40%",
          "10-20%",
        ],
        correct: 2,
        explanation:
          "Automated tools typically catch 30-40% of WCAG violations. They are excellent at detecting missing alt attributes, insufficient contrast, missing form labels, and invalid ARIA. But they cannot evaluate whether alt text is meaningful, whether focus order is logical, or whether a screen reader experience actually makes sense. Manual testing is essential for the rest.",
      },
      {
        type: "explain-this",
        prompt:
          "Describe a manual accessibility testing workflow that complements automated tools. What would you check and in what order?",
        keyPoints: [
          "Start with keyboard-only navigation: Tab through the entire page without a mouse. Verify that focus is always visible, all interactive elements are reachable, modals trap focus, and Escape closes overlays. This catches issues that no automated tool can detect.",
          "Next, do a screen reader walkthrough: Navigate by headings to check hierarchy, verify form labels are announced, confirm dynamic content updates are spoken via live regions, and ensure link and button text is descriptive out of context.",
          "Finally, check visual resilience: Zoom to 200% to verify layout reflow, enable reduced motion to confirm animations are removed, spot-check contrast on the lightest and smallest text, and verify that no information is conveyed by color alone.",
        ],
      },
      {
        type: "code-review",
        code: "import { render, screen } from '@testing-library/react';\nimport Dashboard from './Dashboard';\n\ntest('dashboard renders correctly', () => {\n  render(<Dashboard />);\n  expect(screen.getByText('Welcome back')).toBeInTheDocument();\n  expect(screen.getByText('Your projects')).toBeInTheDocument();\n  expect(document.querySelectorAll('.card').length).toBe(3);\n});",
        question:
          "How would you improve this test to catch accessibility issues?",
        issues: [
          "The test has no accessibility assertions.it only checks that content renders. It should run axe-core on the rendered output to catch missing labels, contrast issues, and invalid ARIA.",
          "It uses document.querySelectorAll('.card') which tests implementation details (CSS classes) instead of accessible semantics. It should use getByRole or other accessible queries.",
          "There are no tests for keyboard interaction.whether cards are focusable, whether navigation works, whether the heading hierarchy is correct.",
        ],
        betterVersion:
          "import { render, screen } from '@testing-library/react';\nimport { axe, toHaveNoViolations } from 'jest-axe';\nimport Dashboard from './Dashboard';\n\nexpect.extend(toHaveNoViolations);\n\ntest('dashboard is accessible', async () => {\n  const { container } = render(<Dashboard />);\n\n  // Automated a11y check\n  const results = await axe(container);\n  expect(results).toHaveNoViolations();\n\n  // Semantic queries instead of CSS class selectors\n  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Welcome back');\n  expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Your projects');\n  expect(screen.getAllByRole('article')).toHaveLength(3);\n\n  // Verify landmark structure\n  expect(screen.getByRole('main')).toBeInTheDocument();\n  expect(screen.getByRole('navigation')).toBeInTheDocument();\n});",
      },
    ],
  },
];
