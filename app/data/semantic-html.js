export const lessons = [
  {
    slug: "document-structure-and-landmarks",
    title: "Document Structure & Landmarks",
    description:
      "Learn how html, head, body, and landmark elements like header, main, footer, nav, and aside create a navigable document structure for all users.",
    content: [
      {
        type: "heading",
        level: 2,
        text: "Every HTML document tells a story about its structure",
      },
      {
        type: "paragraph",
        text: "Before you write a single visible word on the page, the bones of your document are already doing work. The html, head, and body elements are not just boilerplate you copy-paste from a template. They establish a contract with the browser: here is metadata about this page, and here is the content users will interact with. Getting this foundation right means search engines, screen readers, and browsers all understand your intent from the very first byte.",
      },
      {
        type: "code",
        language: "html",
        code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Recipe Collection</title>
  <meta name="description" content="A curated set of seasonal recipes.">
</head>
<body>
  <header>
    <nav aria-label="Primary">
      <a href="/">Home</a>
      <a href="/recipes">Recipes</a>
      <a href="/about">About</a>
    </nav>
  </header>
  <main>
    <h1>Spring Recipes</h1>
    <!-- page content -->
  </main>
  <aside aria-label="Related articles">
    <h2>You might also like</h2>
    <!-- sidebar content -->
  </aside>
  <footer>
    <p>&copy; 2026 Recipe Collection</p>
  </footer>
</body>
</html>`,
        caption:
          "A complete document skeleton using landmarks. Notice every landmark has a clear purpose.",
      },
      {
        type: "heading",
        level: 3,
        text: "Why landmarks matter for assistive technology",
      },
      {
        type: "paragraph",
        text: "Screen reader users do not read your page top to bottom like a novel. They navigate by landmarks. A header landmark lets them jump to the site branding and navigation. The main landmark skips straight to the primary content. A nav landmark reveals the site menu. Without these, a screen reader user is stuck tabbing through every single element on the page, which on a complex site could mean hundreds of stops before reaching the content they want.",
      },
      {
        type: "callout",
        variant: "tip",
        text: "If you have more than one nav or aside on a page, give each one a unique aria-label. For example: <nav aria-label=\"Primary\"> and <nav aria-label=\"Footer links\">. This lets screen readers distinguish between them in the landmarks list.",
      },
      {
        type: "comparison",
        bad: {
          code: `<div class="header">
  <div class="nav">
    <a href="/">Home</a>
  </div>
</div>
<div class="main-content">
  <div class="sidebar">...</div>
</div>
<div class="footer">...</div>`,
          label: "Avoid",
        },
        good: {
          code: `<header>
  <nav aria-label="Primary">
    <a href="/">Home</a>
  </nav>
</header>
<main>
  <aside aria-label="Sidebar">...</aside>
</main>
<footer>...</footer>`,
          label: "Better",
        },
        explanation:
          "Divs with class names that mimic landmark roles are invisible to assistive technology. The browser does not parse class names for meaning. Semantic elements map directly to ARIA landmark roles, giving screen readers a structured outline of the page without any extra attributes.",
      },
      {
        type: "heading",
        level: 3,
        text: "Rules of thumb for landmarks",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Every page must have exactly one main element. It represents the dominant content unique to that page.",
          "header and footer at the top level of body are automatically treated as banner and contentinfo landmarks. When nested inside article or section, they lose that special role.",
          "nav should wrap your primary navigation links. Do not use it for every group of links, only the important ones like site navigation or table of contents.",
          "aside represents content tangentially related to the surrounding content. Think sidebars, pull quotes, or related links, not core page content.",
          "Avoid deeply nesting landmarks. A header inside a nav inside another header creates confusion, not clarity.",
        ],
      },
      {
        type: "callout",
        variant: "info",
        text: "You can test your landmark structure right now. In most screen readers, pressing D (JAWS) or using the rotor (VoiceOver) will list all landmarks on the page. If that list is empty or confusing, your users are struggling.",
      },
    ],
    quiz: [
      {
        type: "multiple-choice",
        question:
          "What happens when a screen reader encounters a page built entirely with div elements and no semantic landmarks?",
        options: [
          "The screen reader automatically infers landmarks from class names",
          "The user must navigate linearly through every element with no ability to skip sections",
          "The browser converts common class names like 'header' and 'footer' into landmark roles",
          "The page is completely inaccessible and will not render",
        ],
        correct: 1,
        explanation:
          "Divs have no semantic meaning. Screen readers cannot infer structure from class names or IDs. Without landmark elements, users lose the ability to jump between major sections of the page and must tab through every element sequentially.",
      },
      {
        type: "code-review",
        code: `<body>
  <header>
    <nav>
      <a href="/">Home</a>
      <a href="/blog">Blog</a>
    </nav>
  </header>
  <div id="content">
    <h1>Welcome to my blog</h1>
    <article>
      <h2>First Post</h2>
      <p>Hello world.</p>
    </article>
  </div>
  <nav>
    <a href="/privacy">Privacy</a>
    <a href="/terms">Terms</a>
  </nav>
  <footer>
    <p>&copy; 2026</p>
  </footer>
</body>`,
        question: "What structural issues does this document have?",
        issues: [
          "The primary page content is wrapped in a div instead of a main element, so screen readers cannot identify the dominant content area.",
          "There are two nav elements but neither has an aria-label, making them indistinguishable in the landmarks list.",
        ],
        betterVersion: `<body>
  <header>
    <nav aria-label="Primary">
      <a href="/">Home</a>
      <a href="/blog">Blog</a>
    </nav>
  </header>
  <main>
    <h1>Welcome to my blog</h1>
    <article>
      <h2>First Post</h2>
      <p>Hello world.</p>
    </article>
  </main>
  <nav aria-label="Legal">
    <a href="/privacy">Privacy</a>
    <a href="/terms">Terms</a>
  </nav>
  <footer>
    <p>&copy; 2026</p>
  </footer>
</body>`,
      },
      {
        type: "explain-this",
        prompt:
          "Explain why a page should have exactly one main element and what role it plays in the document structure.",
        keyPoints: [
          "The main element represents the unique, primary content of the page that is not repeated across pages like navigation or footers.",
          "Having exactly one main element gives screen reader users a single reliable shortcut to jump directly to the page content, skipping repetitive site-wide elements.",
          "Multiple main elements create ambiguity about which section holds the primary content, breaking the expected navigation pattern for assistive technology users.",
        ],
      },
    ],
  },
  {
    slug: "text-semantics",
    title: "Text Semantics",
    description:
      "Master heading hierarchy, paragraphs, emphasis, blockquotes, and inline semantic elements like time and abbr to give your text real meaning.",
    content: [
      {
        type: "heading",
        level: 2,
        text: "Text is not just visual, it carries meaning",
      },
      {
        type: "paragraph",
        text: "When you bold a word, are you making it visually heavier for design purposes, or are you marking it as critically important? When you italicize text, is it emphasis, a title, or a foreign phrase? HTML gives you specific elements for each of these intentions. Choosing the right one means your content communicates the same meaning whether someone is reading it visually, listening with a screen reader, or parsing it with a search engine crawler.",
      },
      {
        type: "heading",
        level: 3,
        text: "Heading hierarchy is an outline, not a font-size picker",
      },
      {
        type: "paragraph",
        text: "Headings from h1 through h6 create an implicit outline of your page. Screen readers let users navigate by heading level, jumping from h2 to h2 to scan the page structure. If you skip from h2 to h4 because h3 looked too big, you have broken that outline. If you pick h4 because you like the font size, you are using the wrong tool. CSS controls size. HTML controls meaning.",
      },
      {
        type: "code",
        language: "html",
        code: `<article>
  <h1>Understanding CSS Grid</h1>
  <p>CSS Grid is a two-dimensional layout system...</p>

  <h2>Grid Container Properties</h2>
  <p>The parent element becomes a grid container when you set display: grid.</p>

  <h3>Defining Columns and Rows</h3>
  <p>Use grid-template-columns and grid-template-rows to define tracks.</p>

  <h3>The gap Property</h3>
  <p>Control spacing between grid items without margins.</p>

  <h2>Grid Item Properties</h2>
  <p>Children of a grid container are automatically grid items.</p>

  <h3>Spanning Columns and Rows</h3>
  <p>Use grid-column and grid-row to control placement.</p>
</article>`,
        caption:
          "A proper heading hierarchy reads like a table of contents. Each h3 is a subtopic under the nearest h2.",
      },
      {
        type: "heading",
        level: 3,
        text: "Emphasis, importance, and visual styling are different things",
      },
      {
        type: "comparison",
        bad: {
          code: `<p>You <b>must</b> submit your application <i>before</i> Friday.</p>`,
          label: "Avoid",
        },
        good: {
          code: `<p>You <strong>must</strong> submit your application <em>before</em> Friday.</p>`,
          label: "Better",
        },
        explanation:
          "The b element is purely visual boldness with no semantic weight. The strong element conveys strong importance, which screen readers can communicate through tone changes. Similarly, i is visual italics while em is stress emphasis that alters the meaning of a sentence. Use the semantic versions when the emphasis is meaningful, not just decorative.",
      },
      {
        type: "code",
        language: "html",
        code: `<blockquote cite="https://www.w3.org/TR/html52/">
  <p>
    Authors must not use elements, attributes, or attribute values for
    purposes other than their appropriate intended semantic purpose.
  </p>
  <footer>
    <cite>HTML 5.2 Specification</cite>, W3C Recommendation
  </footer>
</blockquote>

<p>
  The meeting is scheduled for
  <time datetime="2026-03-15T14:00">March 15th at 2:00 PM</time>.
</p>

<p>
  The <abbr title="Web Content Accessibility Guidelines">WCAG</abbr>
  defines standards for accessible web content.
</p>`,
        caption:
          "blockquote with a citation, the time element for machine-readable dates, and abbr for abbreviations.",
      },
      {
        type: "callout",
        variant: "warning",
        text: "Never use blockquote for visual indentation. It tells assistive technology that the content is a quotation from another source. If you just want indentation, use CSS margin or padding.",
      },
      {
        type: "heading",
        level: 3,
        text: "Inline semantics you should know",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "strong: content of strong importance, seriousness, or urgency. Screen readers may announce it differently.",
          "em: stress emphasis that changes the meaning of a sentence. \"I *love* cats\" vs \"I love *cats*\" have different meanings.",
          "time: machine-readable date or time via the datetime attribute. Useful for search engines, calendars, and browser features.",
          "abbr: abbreviation or acronym. The title attribute provides the expanded form on hover and for assistive tech.",
          "cite: the title of a referenced work like a book, article, or specification.",
          "code: a fragment of computer code. Use with pre for multi-line code blocks.",
          "mark: text highlighted for reference or relevance, like search result highlights.",
        ],
      },
      {
        type: "callout",
        variant: "tip",
        text: "A quick test for whether you need strong vs b: if the text were read aloud, should the reader raise their voice or add urgency? Then use strong. If it is just visually bold for scanning purposes like a keyword in a list, b is fine.",
      },
    ],
    quiz: [
      {
        type: "multiple-choice",
        question:
          "What is the primary difference between the em element and the i element?",
        options: [
          "em renders text in italic while i renders text in bold",
          "em conveys stress emphasis that changes sentence meaning while i is a visual style with no added semantic weight",
          "They are interchangeable and there is no practical difference",
          "em is deprecated in HTML5 and i should always be used instead",
        ],
        correct: 1,
        explanation:
          "The em element communicates stress emphasis: placing it on different words in a sentence changes the meaning. The i element represents text in an alternate voice or mood, such as a technical term or foreign phrase, without adding emphasis. Screen readers may change intonation for em but typically not for i.",
      },
      {
        type: "explain-this",
        prompt:
          "Why does skipping heading levels (for example going from h2 directly to h4) cause problems, and for whom?",
        keyPoints: [
          "Screen reader users navigate pages by heading level. Skipping levels breaks the expected outline structure and suggests missing content between the levels.",
          "Automated accessibility tools flag skipped heading levels as violations because the heading hierarchy should follow a logical, sequential nesting order.",
          "Search engines use heading hierarchy to understand content structure and topic relationships. Skipped levels can dilute the clarity of that structure.",
        ],
      },
      {
        type: "code-review",
        code: `<div class="quote-block">
  <i>"The only way to do great work is to love what you do."</i>
  <b>- Steve Jobs</b>
</div>
<p>The event starts on <b>March 15, 2026</b> at our HQ.</p>
<p>We use <span title="Cascading Style Sheets">CSS</span> for layout.</p>`,
        question:
          "What semantic improvements should be made to this markup?",
        issues: [
          "The quotation should use blockquote and the attribution should use cite, not a div with i and b elements.",
          "The date should use a time element with a datetime attribute for machine readability instead of just a bold tag.",
          "The abbreviation CSS should use the abbr element instead of a span so assistive technology can announce the expanded form.",
        ],
        betterVersion: `<blockquote>
  <p>"The only way to do great work is to love what you do."</p>
  <footer><cite>Steve Jobs</cite></footer>
</blockquote>
<p>The event starts on <time datetime="2026-03-15">March 15, 2026</time> at our HQ.</p>
<p>We use <abbr title="Cascading Style Sheets">CSS</abbr> for layout.</p>`,
      },
    ],
  },
  {
    slug: "interactive-elements",
    title: "Interactive Elements",
    description:
      "Understand the difference between buttons and links, learn when to use details/summary, and work with the native dialog element.",
    content: [
      {
        type: "heading",
        level: 2,
        text: "Interactivity belongs in interactive elements",
      },
      {
        type: "paragraph",
        text: "One of the most common mistakes in modern web development is attaching click handlers to div or span elements. A div with an onclick is not a button. It has no keyboard support, no focus management, no implicit ARIA role, and no way for assistive technology to announce it as actionable. You end up recreating what the browser gives you for free, and you almost always do it worse.",
      },
      {
        type: "heading",
        level: 3,
        text: "Buttons versus links: they are not interchangeable",
      },
      {
        type: "paragraph",
        text: "This is a hard rule: if clicking it navigates to a new URL, it is an anchor element. If clicking it performs an action on the current page like opening a menu, submitting a form, or toggling something, it is a button. Getting this wrong is not just a semantic nitpick. Screen readers announce links and buttons differently. Users expect to be able to open links in a new tab. Keyboard users expect Enter to activate both but Space to activate only buttons. Mixing them up breaks all of these expectations.",
      },
      {
        type: "comparison",
        bad: {
          code: `<div class="btn" onclick="handleDelete()">
  Delete Item
</div>

<button onclick="window.location='/settings'">
  Go to Settings
</button>`,
          label: "Avoid",
        },
        good: {
          code: `<button type="button" onclick="handleDelete()">
  Delete Item
</button>

<a href="/settings">
  Go to Settings
</a>`,
          label: "Better",
        },
        explanation:
          "The div acting as a button has no keyboard support, focus ring, or ARIA role. The button acting as a link prevents right-click to open in new tab and will not be listed in the screen reader links menu. Match the element to the intent: actions use button, navigation uses anchor.",
      },
      {
        type: "callout",
        variant: "warning",
        text: "Never use <a href=\"#\"> or <a href=\"javascript:void(0)\"> for actions. If there is no real URL to navigate to, it should be a button. Adding preventDefault to fake a button out of a link is a code smell.",
      },
      {
        type: "heading",
        level: 3,
        text: "The details and summary elements",
      },
      {
        type: "code",
        language: "html",
        code: `<details>
  <summary>What is your refund policy?</summary>
  <p>
    We offer a full refund within 30 days of purchase. After 30 days,
    we can offer a store credit for the remaining value. Contact our
    support team to initiate a refund.
  </p>
</details>

<details>
  <summary>Do you ship internationally?</summary>
  <p>
    Yes, we ship to over 40 countries. International shipping typically
    takes 7-14 business days. Customs fees are the responsibility of
    the recipient.
  </p>
</details>`,
        caption:
          "A native FAQ accordion with no JavaScript required. The browser handles open/close state, keyboard interaction, and ARIA attributes automatically.",
      },
      {
        type: "heading",
        level: 3,
        text: "The dialog element for modals",
      },
      {
        type: "paragraph",
        text: "Before the dialog element, building an accessible modal meant managing focus traps, inert backgrounds, escape key handlers, scroll locks, and ARIA attributes all by hand. The native dialog element, opened with the showModal() method, handles all of this. It traps focus, adds a backdrop, responds to Escape, and returns focus to the trigger when closed. You still need to design it, but the hard accessibility work is done.",
      },
      {
        type: "code",
        language: "html",
        code: `<button type="button" onclick="document.getElementById('confirm-dialog').showModal()">
  Delete Account
</button>

<dialog id="confirm-dialog">
  <form method="dialog">
    <h2>Are you sure?</h2>
    <p>This action cannot be undone. All your data will be permanently deleted.</p>
    <div class="dialog-actions">
      <button value="cancel">Cancel</button>
      <button value="confirm" class="danger">Delete My Account</button>
    </div>
  </form>
</dialog>`,
        caption:
          "A confirmation dialog using the native dialog element. The form method=\"dialog\" closes the dialog when any button inside it is clicked.",
      },
      {
        type: "callout",
        variant: "info",
        text: "Use showModal() instead of show(). The showModal() method creates a top-layer dialog with a backdrop and focus trap. The show() method opens a non-modal dialog that does not trap focus or block interaction with the rest of the page.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "button type=\"button\": an action on the current page. Always set type explicitly since the default is \"submit\" inside forms.",
          "button type=\"submit\": submits the nearest parent form. The default type inside a form element.",
          "a href=\"/path\": navigation to a new page or resource. Must have a meaningful href.",
          "details/summary: a disclosure widget for show/hide content. No JavaScript needed for basic behavior.",
          "dialog: a modal or non-modal dialog box. Use showModal() for modals with focus trapping and backdrop.",
        ],
      },
    ],
    quiz: [
      {
        type: "multiple-choice",
        question:
          "Why is using a div with an onclick handler instead of a button element a serious problem?",
        options: [
          "Divs cannot be styled to look like buttons",
          "Divs lack built-in keyboard support, focus management, and an implicit button role for assistive technology",
          "onclick handlers do not work on div elements in modern browsers",
          "Divs are slower to render than button elements",
        ],
        correct: 1,
        explanation:
          "A div has no semantic role, cannot be focused with Tab by default, and does not respond to keyboard activation with Enter or Space. You would need to add tabindex, a keydown handler, role=\"button\", and aria-pressed or aria-expanded manually. A native button element provides all of this for free.",
      },
      {
        type: "multiple-choice",
        question:
          "When should you use an anchor element instead of a button?",
        options: [
          "When the element needs to look like a link visually",
          "When the action is destructive like deleting something",
          "When clicking it navigates the user to a different URL or resource",
          "When you need the element to work without JavaScript",
        ],
        correct: 2,
        explanation:
          "The distinction is about intent, not appearance. Anchors are for navigation: they take the user to a new URL. Buttons are for actions that happen on the current page. You can style either to look however you want, but the underlying element determines the behavior and assistive technology announcement.",
      },
      {
        type: "explain-this",
        prompt:
          "Explain what the dialog element's showModal() method does and why it is preferable to building a custom modal from scratch.",
        keyPoints: [
          "showModal() opens the dialog in the browser's top layer, ensuring it sits above all other content regardless of z-index stacking contexts.",
          "It automatically traps focus inside the dialog, preventing keyboard users from tabbing to elements behind it, and returns focus to the trigger element when closed.",
          "It renders a backdrop that blocks interaction with the rest of the page and listens for the Escape key to close, all without any JavaScript focus management code.",
        ],
      },
    ],
  },
  {
    slug: "forms-and-inputs",
    title: "Forms & Inputs",
    description:
      "Build accessible forms with proper label association, fieldset grouping, semantic input types, and built-in validation attributes.",
    content: [
      {
        type: "heading",
        level: 2,
        text: "Forms are conversations, structure them like one",
      },
      {
        type: "paragraph",
        text: "A form is a structured conversation between your application and the user. Every input is a question. Every label is how you phrase that question. Every fieldset is a topic grouping. When these elements are properly connected, assistive technology can guide a user through the form naturally. When they are not, the user is answering questions they cannot hear.",
      },
      {
        type: "heading",
        level: 3,
        text: "Label association is non-negotiable",
      },
      {
        type: "paragraph",
        text: "Every input must have a programmatically associated label. This is the single most important rule in form accessibility. When a screen reader focuses on an input, the associated label is announced. Without it, the user hears \"edit text\" or \"checkbox\" with no idea what the input is for. There are two ways to associate labels: wrapping the input inside the label element, or using matching for and id attributes.",
      },
      {
        type: "code",
        language: "html",
        code: `<!-- Method 1: Wrapping (simpler, no IDs needed) -->
<label>
  Email address
  <input type="email" name="email" required>
</label>

<!-- Method 2: for/id pairing (more flexible for complex layouts) -->
<label for="password-field">Password</label>
<input type="password" id="password-field" name="password"
       minlength="8" required>

<!-- Both methods are equally valid. Pick one and be consistent. -->`,
        caption:
          "Two methods for associating labels with inputs. The wrapping method is simpler. The for/id method gives more layout flexibility.",
      },
      {
        type: "callout",
        variant: "warning",
        text: "A placeholder is not a label. Placeholder text disappears when the user starts typing, leaving them with no reminder of what the field expects. Always provide a visible, persistent label.",
      },
      {
        type: "heading",
        level: 3,
        text: "Grouping related fields with fieldset and legend",
      },
      {
        type: "code",
        language: "html",
        code: `<form action="/checkout" method="post">
  <fieldset>
    <legend>Shipping Address</legend>
    <label>
      Street address
      <input type="text" name="street" required autocomplete="street-address">
    </label>
    <label>
      City
      <input type="text" name="city" required autocomplete="address-level2">
    </label>
    <label>
      Zip code
      <input type="text" name="zip" required autocomplete="postal-code"
             pattern="[0-9]{5}" inputmode="numeric">
    </label>
  </fieldset>

  <fieldset>
    <legend>Payment Method</legend>
    <label>
      <input type="radio" name="payment" value="card" required>
      Credit card
    </label>
    <label>
      <input type="radio" name="payment" value="paypal">
      PayPal
    </label>
    <label>
      <input type="radio" name="payment" value="bank">
      Bank transfer
    </label>
  </fieldset>

  <button type="submit">Place Order</button>
</form>`,
        caption:
          "Fieldsets group related inputs. The legend is announced by screen readers before the first input in each group, giving context like \"Shipping Address, Street address, edit text.\"",
      },
      {
        type: "heading",
        level: 3,
        text: "Use the right input type for the right data",
      },
      {
        type: "paragraph",
        text: "Input types are not cosmetic. Setting type=\"email\" tells mobile browsers to show an email keyboard with the @ symbol. Setting type=\"tel\" shows a numeric dial pad. Setting inputmode=\"numeric\" on a zip code field shows numbers without the phone UI. These small choices compound into a dramatically better user experience, especially on mobile devices where typing is already slow.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "type=\"email\": validates email format and triggers email keyboard on mobile.",
          "type=\"url\": validates URL format with protocol and triggers URL keyboard.",
          "type=\"tel\": shows phone-style dial pad. Does not validate format since phone formats vary globally.",
          "type=\"number\": adds increment/decrement controls. Use for quantities, not for phone numbers, zip codes, or credit cards.",
          "type=\"date\": renders a native date picker. Saves you from loading a date picker library.",
          "type=\"search\": semantically marks the input as a search field. Some browsers add a clear button.",
          "inputmode=\"numeric\": shows a number keyboard without spinner controls. Ideal for PINs, zip codes, and credit card numbers.",
        ],
      },
      {
        type: "heading",
        level: 3,
        text: "Built-in validation attributes",
      },
      {
        type: "code",
        language: "html",
        code: `<label>
  Username (3-20 characters, letters and numbers only)
  <input type="text" name="username"
         required
         minlength="3"
         maxlength="20"
         pattern="[a-zA-Z0-9]+"
         title="Only letters and numbers are allowed">
</label>

<label>
  Quantity (1-99)
  <input type="number" name="qty"
         required
         min="1"
         max="99"
         step="1">
</label>`,
        caption:
          "HTML validation attributes handle common cases without JavaScript. The browser shows native error messages and prevents submission.",
      },
      {
        type: "callout",
        variant: "tip",
        text: "Use the autocomplete attribute generously. Values like autocomplete=\"email\", autocomplete=\"given-name\", and autocomplete=\"cc-number\" let browsers and password managers auto-fill accurately. This is both a usability win and an accessibility requirement under WCAG 1.3.5.",
      },
    ],
    quiz: [
      {
        type: "code-review",
        code: `<form>
  <div class="form-group">
    <span class="label">Your email</span>
    <input type="text" placeholder="Enter your email">
  </div>
  <div class="form-group">
    <span class="label">Choose a plan</span>
    <input type="radio" name="plan" value="free"> Free
    <input type="radio" name="plan" value="pro"> Pro
    <input type="radio" name="plan" value="enterprise"> Enterprise
  </div>
  <div onclick="submitForm()">Sign Up</div>
</form>`,
        question:
          "Identify the accessibility and semantic issues in this form.",
        issues: [
          "The span elements are not programmatically associated with the inputs. They must be label elements with a for attribute or wrapping the input.",
          "The email input uses type=\"text\" instead of type=\"email\", missing out on built-in validation and the correct mobile keyboard.",
          "The radio buttons are not wrapped in a fieldset with a legend, so screen readers cannot announce the group question before each option.",
          "The submit action uses a div with an onclick instead of a button type=\"submit\", losing keyboard support and form submission behavior.",
        ],
        betterVersion: `<form action="/signup" method="post">
  <label>
    Your email
    <input type="email" name="email" required autocomplete="email">
  </label>
  <fieldset>
    <legend>Choose a plan</legend>
    <label><input type="radio" name="plan" value="free" required> Free</label>
    <label><input type="radio" name="plan" value="pro"> Pro</label>
    <label><input type="radio" name="plan" value="enterprise"> Enterprise</label>
  </fieldset>
  <button type="submit">Sign Up</button>
</form>`,
      },
      {
        type: "multiple-choice",
        question:
          "Why should you use type=\"email\" instead of type=\"text\" for email fields?",
        options: [
          "It makes the input field wider to accommodate long email addresses",
          "It provides built-in email format validation and triggers an email-optimized keyboard on mobile devices",
          "It automatically encrypts the email address before form submission",
          "It is required by the HTML specification for all email fields but has no functional difference",
        ],
        correct: 1,
        explanation:
          "Setting type=\"email\" tells the browser to validate that the entered value looks like an email address before allowing form submission. On mobile devices, it triggers a keyboard layout that includes the @ symbol and common domain extensions, making it significantly faster to type an email address.",
      },
      {
        type: "explain-this",
        prompt:
          "Explain the role of the fieldset and legend elements in forms and why they matter for radio button groups.",
        keyPoints: [
          "The fieldset element groups related form controls together, and the legend provides a caption for that group that is announced by screen readers.",
          "For radio button groups, the legend acts as the group question. Without it, a screen reader user would hear each radio option in isolation without knowing what question they are answering.",
          "When a screen reader enters a fieldset, it announces the legend text before reading the first control, providing essential context like \"Choose a plan, Free, radio button, 1 of 3.\"",
        ],
      },
    ],
  },
  {
    slug: "tables-lists-and-media",
    title: "Tables, Lists & Media",
    description:
      "Learn when tables are appropriate, how to choose between list types, and how to use figure, figcaption, picture, and source for rich media.",
    content: [
      {
        type: "heading",
        level: 2,
        text: "Tables are for data, not layout",
      },
      {
        type: "paragraph",
        text: "Tables have a bad reputation because they were abused for page layout in the early web. But tables are not bad. They are essential for presenting tabular data: anything where rows and columns create meaningful relationships between data points. A pricing comparison, a schedule, a spreadsheet of results. The key is that screen readers navigate tables by cell, announcing row and column headers as context. If your data does not have that row-column relationship, a table is the wrong choice.",
      },
      {
        type: "code",
        language: "html",
        code: `<table>
  <caption>Q1 2026 Sales by Region</caption>
  <thead>
    <tr>
      <th scope="col">Region</th>
      <th scope="col">Units Sold</th>
      <th scope="col">Revenue</th>
      <th scope="col">Growth</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">North America</th>
      <td>12,400</td>
      <td>$2.4M</td>
      <td>+12%</td>
    </tr>
    <tr>
      <th scope="row">Europe</th>
      <td>8,200</td>
      <td>$1.6M</td>
      <td>+8%</td>
    </tr>
    <tr>
      <th scope="row">Asia Pacific</th>
      <td>15,800</td>
      <td>$2.9M</td>
      <td>+22%</td>
    </tr>
  </tbody>
</table>`,
        caption:
          "A properly structured data table. The caption names the table. The scope attribute on th elements tells screen readers whether a header applies to a column or a row.",
      },
      {
        type: "callout",
        variant: "tip",
        text: "Always include a caption element in your tables. It serves as the accessible name for the table and gives screen reader users context before they start navigating cells. Think of it as the table's heading.",
      },
      {
        type: "heading",
        level: 3,
        text: "Choosing the right list type",
      },
      {
        type: "paragraph",
        text: "HTML gives you three list types, each with a distinct semantic meaning. Ordered lists are for sequences where the order matters: steps in a recipe, ranking positions, instructions. Unordered lists are for groups where order is arbitrary: feature lists, navigation links, tags. Description lists are for name-value pairs: glossary terms, metadata, FAQs.",
      },
      {
        type: "code",
        language: "html",
        code: `<!-- Ordered: steps where sequence matters -->
<h3>Deploying to Production</h3>
<ol>
  <li>Run the test suite and verify all tests pass.</li>
  <li>Build the production bundle with optimizations enabled.</li>
  <li>Upload artifacts to the staging environment.</li>
  <li>Run smoke tests against staging.</li>
  <li>Promote staging to production.</li>
</ol>

<!-- Unordered: items where order is arbitrary -->
<h3>Browser Support</h3>
<ul>
  <li>Chrome 90+</li>
  <li>Firefox 88+</li>
  <li>Safari 15+</li>
  <li>Edge 90+</li>
</ul>

<!-- Description list: name-value pairs -->
<h3>Project Details</h3>
<dl>
  <dt>License</dt>
  <dd>MIT</dd>
  <dt>Version</dt>
  <dd>3.2.1</dd>
  <dt>Last updated</dt>
  <dd><time datetime="2026-02-20">February 20, 2026</time></dd>
  <dt>Maintainers</dt>
  <dd>Ada Lovelace</dd>
  <dd>Grace Hopper</dd>
</dl>`,
        caption:
          "Three list types serving three different purposes. Notice the description list supports multiple dd elements for a single dt.",
      },
      {
        type: "heading",
        level: 3,
        text: "Figure and figcaption: captioning content blocks",
      },
      {
        type: "paragraph",
        text: "The figure element is not just for images. It wraps any self-contained content that is referenced from the main flow: images, diagrams, code snippets, charts, or even tables. The figcaption provides a visible caption. Together they create a semantic relationship between the content and its description that assistive technology understands.",
      },
      {
        type: "code",
        language: "html",
        code: `<figure>
  <img src="/charts/monthly-revenue.svg"
       alt="Bar chart showing monthly revenue from January to June 2026.
            Revenue increased steadily from $140K in January to $210K in June.">
  <figcaption>
    Figure 1: Monthly revenue trend for the first half of 2026.
  </figcaption>
</figure>

<figure>
  <pre><code>const greeting = (name) => {
  return \`Hello, \${name}!\`;
};</code></pre>
  <figcaption>
    A template literal function demonstrating string interpolation.
  </figcaption>
</figure>`,
        caption:
          "figure/figcaption works for any self-contained content, not just images. The figcaption can be placed before or after the content inside the figure.",
      },
      {
        type: "heading",
        level: 3,
        text: "Responsive images with picture and source",
      },
      {
        type: "code",
        language: "html",
        code: `<picture>
  <source srcset="/images/hero-large.avif" type="image/avif" media="(min-width: 1200px)">
  <source srcset="/images/hero-large.webp" type="image/webp" media="(min-width: 1200px)">
  <source srcset="/images/hero-small.avif" type="image/avif">
  <source srcset="/images/hero-small.webp" type="image/webp">
  <img src="/images/hero-small.jpg"
       alt="Mountain landscape at sunset with purple and orange sky"
       loading="lazy"
       width="1200"
       height="600">
</picture>`,
        caption:
          "The picture element serves different image formats and sizes based on browser support and viewport. The img is the fallback and required element where alt text lives.",
      },
      {
        type: "callout",
        variant: "info",
        text: "The img element inside picture is not optional. It is the fallback and also where the alt attribute must be placed. The source elements provide progressively enhanced options, but the img is what actually renders. Always include width and height attributes to prevent layout shift.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Use tables only for data with row-column relationships. If you are using a table for layout, use CSS Grid or Flexbox instead.",
          "Always include th elements with scope=\"col\" or scope=\"row\" so screen readers can announce headers while navigating cells.",
          "Choose ol when order matters, ul when it does not, and dl for key-value or term-definition pairs.",
          "Wrap self-contained referenced content in figure and give it a visible figcaption.",
          "Use the picture element when you need to serve different image formats or art-direct different crops for different viewport sizes.",
          "Always include alt text that describes the content and function of an image, not just its appearance.",
        ],
      },
    ],
    quiz: [
      {
        type: "multiple-choice",
        question:
          "Which list type is most appropriate for a glossary of technical terms with their definitions?",
        options: [
          "An ordered list with li elements containing both the term and definition",
          "An unordered list with nested spans for terms and definitions",
          "A description list using dt for terms and dd for definitions",
          "A table with two columns for terms and definitions",
        ],
        correct: 2,
        explanation:
          "A description list (dl with dt and dd elements) is semantically designed for name-value or term-definition pairs. Screen readers announce the relationship between the term and its definition. While a table could technically work, a description list is the more semantically precise choice for glossary-style content.",
      },
      {
        type: "code-review",
        code: `<div class="data-grid">
  <div class="row header">
    <span>Name</span>
    <span>Role</span>
    <span>Status</span>
  </div>
  <div class="row">
    <span>Alice Chen</span>
    <span>Engineer</span>
    <span>Active</span>
  </div>
  <div class="row">
    <span>Bob Smith</span>
    <span>Designer</span>
    <span>On leave</span>
  </div>
</div>

<img src="/team-photo.jpg">`,
        question:
          "What semantic problems exist in this team directory markup?",
        issues: [
          "Tabular data is marked up with divs and spans instead of a proper table with thead, tbody, th, and td elements. Screen readers cannot navigate this as a data grid.",
          "The header cells are spans instead of th elements with scope attributes, so screen readers cannot announce column headers when navigating to each cell.",
          "The image has no alt attribute, making it completely inaccessible to screen reader users and violating a basic WCAG requirement.",
        ],
        betterVersion: `<table>
  <caption>Team Directory</caption>
  <thead>
    <tr>
      <th scope="col">Name</th>
      <th scope="col">Role</th>
      <th scope="col">Status</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Alice Chen</td>
      <td>Engineer</td>
      <td>Active</td>
    </tr>
    <tr>
      <td>Bob Smith</td>
      <td>Designer</td>
      <td>On leave</td>
    </tr>
  </tbody>
</table>

<figure>
  <img src="/team-photo.jpg" alt="The product team gathered around a whiteboard during a planning session" width="800" height="500" loading="lazy">
  <figcaption>Our product team during the Q1 planning session.</figcaption>
</figure>`,
      },
      {
        type: "explain-this",
        prompt:
          "Explain the purpose of the picture element and how the browser decides which source to use.",
        keyPoints: [
          "The picture element is a container that lets you specify multiple image sources with different formats, resolutions, or art direction crops, allowing the browser to choose the most appropriate one.",
          "The browser evaluates source elements from top to bottom, checking the type attribute for format support and the media attribute for viewport conditions, and uses the first source that matches.",
          "The img element inside picture is required as the fallback. It renders the chosen source, carries the alt text, and displays if no source conditions are met or the browser does not support the picture element.",
        ],
      },
    ],
  },
];
