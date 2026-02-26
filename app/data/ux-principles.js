export const lessons = [
  // ─────────────────────────────────────────────
  // LESSON 1: Mental Models & Affordances
  // ─────────────────────────────────────────────
  {
    slug: "mental-models-and-affordances",
    title: "Mental Models & Affordances",
    description:
      "How users expect things to work, and how to design interfaces that match those expectations using signifiers, mapping, and Don Norman's core principles.",
    content: [
      {
        type: "paragraph",
        text: "Every user arrives at your interface with a mental model -- a set of assumptions about how things should work based on their past experiences. When your design matches that model, everything feels intuitive. When it doesn't, users get lost, frustrated, and leave. Your job as a design engineer is to either match the existing mental model or teach a new one so clearly that it replaces the old one.",
      },
      {
        type: "heading",
        level: 2,
        text: "Affordances vs. Signifiers",
      },
      {
        type: "paragraph",
        text: "An affordance is what an object allows you to do. A button affords pressing. A slider affords dragging. But affordances alone aren't enough -- users need signifiers: visual cues that communicate what action is possible. A flat colored rectangle with no shadow, border, or hover state might technically be a button, but nothing signals that it's clickable. Don Norman makes this distinction clear: affordances exist whether or not the user perceives them. Signifiers are what make affordances discoverable.",
      },
      {
        type: "comparison",
        bad: {
          code: `<div onclick="handleSubmit()">\n  Submit\n</div>`,
          label: "No signifiers",
        },
        good: {
          code: `<button\n  type="submit"\n  class="btn btn-primary"\n>\n  Submit\n</button>`,
          label: "Clear affordance + signifier",
        },
        explanation:
          "The first example uses a div with an onclick handler. It looks like plain text -- nothing tells the user it's interactive. The second uses a semantic button element with visual styling that signals clickability. Signifiers matter more than affordances because they're what the user actually perceives.",
      },
      {
        type: "heading",
        level: 2,
        text: "Natural Mapping",
      },
      {
        type: "paragraph",
        text: "Mapping is the relationship between a control and the thing it affects. Good mapping feels natural. A volume slider that moves right to increase volume maps to our mental model of 'more = right.' A stovetop where the burner controls are arranged in the same layout as the burners themselves has excellent spatial mapping. In UI, natural mapping means placing controls close to the things they affect and making directional actions match user expectations.",
      },
      {
        type: "code",
        language: "html",
        code: `<!-- Good mapping: controls are next to what they affect -->
<div class="card">
  <img src="product.jpg" alt="Running shoes" />
  <h3>Running Shoes</h3>
  <p>$89.99</p>
  <div class="card-actions">
    <button>Add to Cart</button>
    <button>Save for Later</button>
  </div>
</div>

<!-- Bad mapping: actions far from context -->
<div class="products-grid">
  <!-- ...many product cards... -->
</div>
<div class="floating-toolbar">
  <!-- Which product do these actions apply to? -->
  <button>Add to Cart</button>
  <button>Save for Later</button>
</div>`,
        caption:
          "Controls should be spatially close to the content they act upon. When actions are separated from their targets, users lose the mapping.",
      },
      {
        type: "heading",
        level: 2,
        text: "The Gulf of Execution and Evaluation",
      },
      {
        type: "paragraph",
        text: "Don Norman describes two critical gulfs. The Gulf of Execution is the gap between what the user wants to do and the actions available to them. If someone wants to delete an email but can't find the delete button, that's a wide gulf of execution. The Gulf of Evaluation is the gap between the system's state and the user's ability to understand that state. If a file was saved but there's no confirmation, the user is stuck wondering what happened. Great interfaces minimize both gulfs.",
      },
      {
        type: "callout",
        variant: "tip",
        text: "When you notice users asking 'Did that work?' or 'How do I do X?', you've identified a gulf. The first is a gulf of evaluation (missing feedback). The second is a gulf of execution (missing or hidden controls).",
      },
      {
        type: "heading",
        level: 3,
        text: "Constraints and Forcing Functions",
      },
      {
        type: "paragraph",
        text: "Constraints prevent errors by limiting what's possible. A date picker that grays out past dates is using a constraint. A form that won't submit until required fields are filled is using a forcing function -- a type of constraint that requires a specific action before proceeding. These aren't annoyances; they're guardrails. The best constraints are so seamless that users never realize they were guided away from a mistake.",
      },
      {
        type: "code",
        language: "jsx",
        code: `// Constraint: disable checkout if cart is empty
<button
  disabled={cart.length === 0}
  onClick={handleCheckout}
>
  Checkout ({cart.length} items)
</button>

// Forcing function: confirm before destructive action
function handleDelete() {
  const confirmed = window.confirm(
    "This will permanently delete your account and all data. Continue?"
  );
  if (confirmed) {
    deleteAccount();
  }
}`,
        caption:
          "Constraints prevent mistakes passively. Forcing functions require explicit acknowledgement before risky actions.",
      },
      {
        type: "heading",
        level: 2,
        text: "Matching Mental Models in Practice",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Use familiar patterns: a magnifying glass icon means search, a gear icon means settings. Don't reinvent conventions for the sake of being different.",
          "Test your assumptions: what feels obvious to you as the builder might be invisible to a first-time user. Run a five-second test -- show your UI for five seconds and ask what actions are available.",
          "Leverage transfer learning: if your users are coming from a competing product, study that product's patterns. Meeting users where they already are is faster than teaching them something new.",
          "Watch for false affordances: elements that look interactive but aren't (underlined text that isn't a link, card-like shapes that aren't clickable) break trust.",
        ],
      },
    ],
    quiz: [
      {
        type: "multiple-choice",
        question:
          "A user sees a blue underlined word on a webpage but it's not actually a link. What UX concept does this violate?",
        options: [
          "It creates a false signifier -- the visual cue suggests an action that doesn't exist",
          "It violates Fitts's Law because the text is too small to click",
          "It breaks the Gulf of Execution because the user can't find the menu",
          "It violates progressive disclosure by showing too much information",
        ],
        correct: 0,
        explanation:
          "Blue underlined text is a well-established signifier for hyperlinks. When something looks interactive but isn't, it creates a false signifier, breaking the user's trust and mental model. This is distinct from an affordance issue -- the problem is specifically that the visual cue (signifier) promises an interaction that doesn't exist.",
      },
      {
        type: "explain-this",
        prompt:
          "A user drags a file to the trash icon on their desktop to delete it. Explain which of Don Norman's design principles are at work here, and why this interaction feels intuitive.",
        keyPoints: [
          "Natural mapping: dragging toward a trash icon spatially maps the 'discard' action to a real-world metaphor (throwing something in a bin)",
          "Affordance: the file icon affords grabbing/dragging, and the trash icon affords receiving objects",
          "Signifier: the trash can icon visually signals that it's the destination for items you want to remove",
        ],
      },
      {
        type: "code-review",
        code: `<div class="navigation">
  <span style="color: blue; cursor: pointer"
    onclick="goHome()">Home</span>
  <span style="color: blue; cursor: pointer"
    onclick="goAbout()">About</span>
  <span style="color: blue"
    onclick="goContact()">Contact</span>
</div>`,
        question:
          "What mental model and signifier issues exist in this navigation?",
        issues: [
          "Using spans instead of anchor tags breaks the expected semantic model -- users expect navigation links to be actual links (<a> tags) that can be right-clicked, opened in new tabs, or bookmarked",
          "The 'Contact' link is missing cursor: pointer, creating an inconsistent signifier -- two items signal interactivity with a pointer cursor, but the third does not, even though all three behave the same way",
          "Inline styles make it impossible to provide hover/focus states, removing important interactive signifiers",
        ],
        betterVersion: `<nav>
  <a href="/">Home</a>
  <a href="/about">About</a>
  <a href="/contact">Contact</a>
</nav>`,
      },
    ],
  },

  // ─────────────────────────────────────────────
  // LESSON 2: Information Architecture
  // ─────────────────────────────────────────────
  {
    slug: "information-architecture",
    title: "Information Architecture",
    description:
      "How to organize, structure, and label content so users can find what they need through clear hierarchy, navigation patterns, and progressive disclosure.",
    content: [
      {
        type: "paragraph",
        text: "Information architecture (IA) is the structural design of information environments. It's how you organize content, label things, and create navigation so that users can find what they need without thinking too hard. Bad IA is invisible when it works and infuriating when it doesn't. If users are constantly using search because they can't find things through navigation, your IA has failed.",
      },
      {
        type: "heading",
        level: 2,
        text: "Visual Hierarchy",
      },
      {
        type: "paragraph",
        text: "Hierarchy is the single most important tool in IA. It tells users what matters most, what's related, and what order to process information in. Hierarchy is established through size, weight, color, contrast, spacing, and position. The biggest mistake beginners make is treating everything as equally important -- when everything screams for attention, nothing gets it.",
      },
      {
        type: "comparison",
        bad: {
          code: `<div style="padding: 16px">
  <span style="font-size: 14px; font-weight: bold">
    FLASH SALE - 50% OFF
  </span>
  <span style="font-size: 14px; font-weight: bold">
    Free Shipping on Orders Over $50
  </span>
  <span style="font-size: 14px; font-weight: bold">
    New Arrivals This Week
  </span>
  <span style="font-size: 14px; font-weight: bold">
    Subscribe to Our Newsletter
  </span>
</div>`,
          label: "Everything is bold -- nothing stands out",
        },
        good: {
          code: `<div style="padding: 16px">
  <h1 style="font-size: 32px; font-weight: 800">
    Flash Sale - 50% Off
  </h1>
  <p style="font-size: 16px; color: #555">
    Free shipping on orders over $50
  </p>
  <aside style="font-size: 14px; color: #888; margin-top: 24px">
    New arrivals this week &middot;
    Subscribe to our newsletter
  </aside>
</div>`,
          label: "Clear hierarchy guides the eye",
        },
        explanation:
          "When every element competes for attention at the same size and weight, users have to read everything to find what matters. A clear hierarchy uses size, weight, and color to create a visual 'reading order' that matches content priority.",
      },
      {
        type: "heading",
        level: 2,
        text: "Navigation Patterns",
      },
      {
        type: "paragraph",
        text: "Navigation is how users move through your information space. There are several established patterns, each suited for different content structures. Global navigation (persistent top or side nav) works for apps with 3-7 top-level sections. Tab navigation works for parallel content categories. Breadcrumbs work for deep hierarchies. Hub-and-spoke works for task-based apps where users complete one task and return to a central screen. The pattern you choose should match how users think about your content, not how your database is structured.",
      },
      {
        type: "code",
        language: "jsx",
        code: `// Hub-and-spoke: great for task-based apps
function Dashboard() {
  return (
    <div className="dashboard">
      <h1>What would you like to do?</h1>
      <div className="task-grid">
        <TaskCard
          icon={<InvoiceIcon />}
          title="Create Invoice"
          description="Bill a client for completed work"
          href="/invoices/new"
        />
        <TaskCard
          icon={<ReportIcon />}
          title="View Reports"
          description="See revenue and expense breakdowns"
          href="/reports"
        />
        <TaskCard
          icon={<ClientIcon />}
          title="Manage Clients"
          description="Add, edit, or archive client records"
          href="/clients"
        />
      </div>
    </div>
  );
}`,
        caption:
          "Hub-and-spoke navigation presents top-level tasks as entry points. Users complete a task and return to this hub. It works well when tasks are distinct and don't overlap.",
      },
      {
        type: "heading",
        level: 2,
        text: "Progressive Disclosure",
      },
      {
        type: "paragraph",
        text: "Progressive disclosure is the practice of showing only what's needed at each stage, revealing more detail on demand. It reduces cognitive load by keeping the interface simple for the 80% use case while still supporting the 20% who need more. Accordions, expandable sections, 'Show more' links, and multi-step wizards are all forms of progressive disclosure. The key principle: show the minimum viable information first, and let users drill deeper when they choose to.",
      },
      {
        type: "code",
        language: "jsx",
        code: `// Progressive disclosure in a settings panel
function NotificationSettings() {
  const [showAdvanced, setShowAdvanced] = useState(false);

  return (
    <section>
      <h2>Notifications</h2>

      {/* Primary controls -- visible by default */}
      <Toggle label="Email notifications" />
      <Toggle label="Push notifications" />

      {/* Advanced options -- hidden until requested */}
      <button onClick={() => setShowAdvanced(!showAdvanced)}>
        {showAdvanced ? "Hide" : "Show"} advanced options
      </button>

      {showAdvanced && (
        <div className="advanced-settings">
          <Select
            label="Email digest frequency"
            options={["Instant", "Daily", "Weekly"]}
          />
          <Toggle label="Mute during focus hours" />
          <TimeRange label="Focus hours" />
          <Toggle label="Sound alerts" />
        </div>
      )}
    </section>
  );
}`,
        caption:
          "Most users only need the top two toggles. Power users can reveal advanced options without cluttering the default view.",
      },
      {
        type: "heading",
        level: 2,
        text: "Card Sorting and Labeling",
      },
      {
        type: "paragraph",
        text: "Card sorting is a research method where you ask users to group content into categories that make sense to them. In an open card sort, users create their own category names. In a closed card sort, you provide the categories and users sort items into them. This reveals how users mentally organize information -- which is often very different from how your team organizes it internally. Labels matter enormously: 'My Account' vs. 'Settings' vs. 'Preferences' might mean the same thing to you, but users have strong opinions about which label matches their expectation.",
      },
      {
        type: "callout",
        variant: "info",
        text: "A quick guerrilla test for labels: describe your feature to five people without showing them the interface, and ask what they'd click to find it. If they all say different things, your labels need work. If they agree, you've found the right language.",
      },
      {
        type: "heading",
        level: 3,
        text: "The Three-Click Myth",
      },
      {
        type: "paragraph",
        text: "You've probably heard that users should be able to reach any page in three clicks or fewer. Research doesn't support this. What matters isn't the number of clicks -- it's whether each click gives the user confidence they're on the right path. A five-click journey where each step is clear and the user feels progress is far better than a two-click journey where the user hesitates at every step. Focus on clarity at each level, not total click count.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Start with content, not structure. List every piece of content and user task before drawing boxes and arrows.",
          "Use card sorting with real users to validate your groupings. Your team's internal jargon is not your users' language.",
          "Apply the 'trunk test': if a user lands on any page of your site with no memory of how they got there, can they figure out where they are, what the major sections are, and how to get to the homepage?",
          "Limit top-level navigation to 5-7 items. More than that and users start scanning instead of reading, which means they miss things.",
          "Test navigation labels with real users. 'Resources' is the graveyard of content that nobody could figure out how to categorize.",
        ],
      },
    ],
    quiz: [
      {
        type: "multiple-choice",
        question:
          "A settings page shows 30 toggles in a single scrollable list. Users report feeling overwhelmed. Which IA principle would most effectively solve this?",
        options: [
          "Progressive disclosure -- group settings into categories and collapse less common ones under expandable sections",
          "Fitts's Law -- make each toggle larger so it's easier to click",
          "Natural mapping -- rearrange toggles alphabetically",
          "Affordance -- add icons next to each toggle",
        ],
        correct: 0,
        explanation:
          "Progressive disclosure solves information overload by hiding secondary options until the user asks for them. Grouping the 30 toggles into logical categories (e.g., 'Notifications,' 'Privacy,' 'Display') and collapsing less common groups reduces the initial cognitive load while keeping everything accessible.",
      },
      {
        type: "explain-this",
        prompt:
          "An e-commerce site has these top-level navigation items: Shop, Men, Women, Kids, Sale, New Arrivals, Collections, Brands, Blog, About Us, Sustainability, Gift Cards, Store Locator. Explain why this is problematic and how you'd improve it.",
        keyPoints: [
          "13 top-level items exceeds the 5-7 recommendation, causing scanning behavior where users skip over items rather than reading them deliberately",
          "There are overlapping categories -- 'Shop' could contain 'Men,' 'Women,' and 'Kids'; 'Sale' and 'New Arrivals' could be filters rather than sections, creating ambiguity about where products live",
          "Secondary items like 'Blog,' 'Sustainability,' and 'Store Locator' should be moved to footer navigation or nested under an 'About' or 'More' section to reduce top-level noise",
        ],
      },
      {
        type: "code-review",
        code: `<nav>
  <a href="/dashboard">Dashboard</a>
  <a href="/analytics">Analytics</a>
  <a href="/reports">Reports</a>
  <a href="/data">Data</a>
  <a href="/insights">Insights</a>
  <a href="/metrics">Metrics</a>
  <a href="/statistics">Statistics</a>
</nav>`,
        question:
          "What's wrong with this navigation from an information architecture perspective?",
        issues: [
          "The labels are nearly synonymous -- 'Analytics,' 'Reports,' 'Data,' 'Insights,' 'Metrics,' and 'Statistics' all suggest overlapping content, and users would have no confidence about which section contains what they need",
          "Seven items that sound alike cause choice paralysis (Hick's Law). Users will click randomly and lose trust when they don't find what they expected",
        ],
        betterVersion: `<nav>
  <a href="/dashboard">Dashboard</a>
  <a href="/reports">Reports</a>
  <a href="/explore">Explore Data</a>
  <a href="/settings">Settings</a>
</nav>

<!-- Consolidate overlapping sections:
  - Dashboard: real-time overview with key metrics
  - Reports: pre-built and custom report generation
  - Explore Data: ad-hoc queries, filtering, drill-downs
  - Settings: configure data sources, alerts, exports
-->`,
      },
    ],
  },

  // ─────────────────────────────────────────────
  // LESSON 3: Feedback & Response
  // ─────────────────────────────────────────────
  {
    slug: "feedback-and-response",
    title: "Feedback & Response",
    description:
      "How to communicate system status through loading states, error handling, success confirmations, and microinteractions that keep users informed and confident.",
    content: [
      {
        type: "paragraph",
        text: "Users can't see what your code is doing. They can't see network requests in flight, database writes in progress, or background jobs spinning up. Without feedback, every action feels like shouting into a void. Jakob Nielsen's first heuristic is 'Visibility of system status' -- the system should always keep users informed about what's going on through appropriate feedback within reasonable time. This lesson covers how to close that gap between system state and user awareness.",
      },
      {
        type: "heading",
        level: 2,
        text: "The Three Types of Feedback",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Immediate feedback: happens within 100ms. Button depression, hover states, input character echoing. This should feel instant. If you need to add a loading spinner for something that takes 50ms, something is wrong.",
          "Progress feedback: for actions between 1-10 seconds. Show a spinner, progress bar, or skeleton screen. The user needs to know the system is working, not frozen.",
          "Completion feedback: confirms the action finished and what the result was. A toast notification saying 'Message sent,' a redirect to a success page, or a checkmark animation. Never leave the user guessing whether it worked.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Loading States That Don't Lie",
      },
      {
        type: "paragraph",
        text: "Skeleton screens are almost always better than spinners. A spinner says 'wait, something is happening.' A skeleton screen says 'here's what's coming, and it's almost ready.' Skeletons reduce perceived wait time because users start processing the layout before the content arrives. But don't fake it -- if your skeleton shows three cards but the API returns one, users feel tricked. Match your skeleton to the actual expected content shape.",
      },
      {
        type: "code",
        language: "jsx",
        code: `// Skeleton that matches the real content shape
function ArticleCardSkeleton() {
  return (
    <div className="article-card" aria-busy="true">
      <div className="skeleton skeleton-image" />
      <div className="skeleton skeleton-title" />
      <div className="skeleton skeleton-text" />
      <div className="skeleton skeleton-text short" />
    </div>
  );
}

function ArticleList() {
  const { data, isLoading } = useArticles();

  if (isLoading) {
    return (
      <div className="article-grid" role="status" aria-label="Loading articles">
        {/* Show 6 skeletons -- matches our typical page size */}
        {Array.from({ length: 6 }, (_, i) => (
          <ArticleCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="article-grid">
      {data.map(article => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
}`,
        caption:
          "Skeleton screens should mirror the actual content layout. Use aria-busy and role='status' for accessibility.",
      },
      {
        type: "heading",
        level: 2,
        text: "Error Handling That Helps",
      },
      {
        type: "paragraph",
        text: "Error messages are a conversation with a frustrated user. The worst errors say 'Something went wrong.' The best errors say what happened, why, and what to do next. Every error state in your application is an opportunity to either lose a user's trust or strengthen it. The bar is simple: after reading the error, the user should know exactly what their next action should be.",
      },
      {
        type: "comparison",
        bad: {
          code: `<div class="error">
  <p>Error 500: Internal Server Error</p>
</div>`,
          label: "Useless error",
        },
        good: {
          code: `<div class="error" role="alert">
  <h3>We couldn't save your changes</h3>
  <p>
    Your internet connection dropped while saving.
    Your draft has been saved locally.
  </p>
  <div class="error-actions">
    <button onclick="retry()">Try again</button>
    <button onclick="downloadDraft()">
      Download your draft
    </button>
  </div>
</div>`,
          label: "Actionable error",
        },
        explanation:
          "The good error message tells the user: (1) what they were trying to do, (2) what went wrong, (3) that their data is safe, and (4) what they can do about it. Error messages should be written by someone who cares about the user, not someone who read the server log.",
      },
      {
        type: "heading",
        level: 2,
        text: "Success Confirmation",
      },
      {
        type: "paragraph",
        text: "Success is the most commonly overlooked state. Developers focus on loading and error because those are the 'hard' states, but users need confirmation that their action worked. A form that submits and silently goes back to the previous page with no confirmation leaves users clicking submit again. Choose the right weight of confirmation: a small toast for routine actions (item added to cart), a full-page celebration for significant milestones (account created, payment received), and inline changes for real-time updates (toggle switched, settings saved).",
      },
      {
        type: "code",
        language: "jsx",
        code: `// Appropriate success feedback for different action weights

// Light: inline toast for routine actions
function AddToCartButton({ product }) {
  const [status, setStatus] = useState("idle");

  async function handleClick() {
    setStatus("loading");
    await addToCart(product.id);
    setStatus("success");
    setTimeout(() => setStatus("idle"), 2000);
  }

  return (
    <button onClick={handleClick} disabled={status === "loading"}>
      {status === "idle" && "Add to Cart"}
      {status === "loading" && "Adding..."}
      {status === "success" && "\\u2713 Added!"}
    </button>
  );
}

// Heavy: full-page confirmation for significant actions
function OrderConfirmation({ order }) {
  return (
    <div className="confirmation-page">
      <CheckCircleIcon className="success-icon" />
      <h1>Order Confirmed!</h1>
      <p>Order #{order.id} has been placed.</p>
      <p>You'll receive a confirmation email at {order.email}.</p>
      <div className="next-steps">
        <a href={"/orders/" + order.id}>View Order Details</a>
        <a href="/shop">Continue Shopping</a>
      </div>
    </div>
  );
}`,
        caption:
          "Match the weight of your success feedback to the weight of the user's action.",
      },
      {
        type: "heading",
        level: 2,
        text: "Microinteractions",
      },
      {
        type: "paragraph",
        text: "Microinteractions are the small, often animated, moments that make an interface feel alive and responsive. A like button that briefly scales up, a toggle that smoothly slides, a form field that gently shakes on invalid input. They serve a functional purpose: they provide immediate feedback at the interaction level, bridging the gap between 'I clicked' and 'the system registered my click.' The key constraint is subtlety -- microinteractions should last 200-500ms. Anything longer becomes an animation the user has to wait through.",
      },
      {
        type: "code",
        language: "css",
        code: `/* Microinteraction: button feedback */
.btn {
  transition: transform 150ms ease, box-shadow 150ms ease;
}

.btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
}

.btn:active {
  transform: translateY(0px);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

/* Microinteraction: gentle shake on error */
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20%, 60% { transform: translateX(-4px); }
  40%, 80% { transform: translateX(4px); }
}

.input-error {
  animation: shake 300ms ease;
  border-color: #e53e3e;
}

/* Microinteraction: checkmark on success */
@keyframes checkmark {
  0% { stroke-dashoffset: 24; }
  100% { stroke-dashoffset: 0; }
}

.success-check path {
  stroke-dasharray: 24;
  animation: checkmark 300ms ease-out forwards;
}`,
        caption:
          "Microinteractions should be fast (150-400ms), subtle, and functional. They confirm that the system received the user's input.",
      },
      {
        type: "heading",
        level: 3,
        text: "Optimistic UI Updates",
      },
      {
        type: "paragraph",
        text: "Optimistic updates assume an action will succeed and update the UI immediately, rolling back only if the server returns an error. Liking a post, toggling a setting, or archiving an email all feel instant with optimistic updates. The tradeoff is complexity: you need to handle rollback gracefully if the action fails. Use optimistic updates for low-risk, high-frequency actions where failures are rare. Never use them for irreversible or high-stakes actions like payments or deletions.",
      },
      {
        type: "callout",
        variant: "warning",
        text: "Optimistic updates without rollback handling are worse than no optimistic updates at all. If you show a success state and then silently fail, the user believes the action worked when it didn't. Always implement the rollback path before shipping optimistic UI.",
      },
    ],
    quiz: [
      {
        type: "multiple-choice",
        question:
          "A user clicks 'Send Message' and the button text changes to 'Sending...' but nothing else happens for 4 seconds, then the page refreshes. What feedback principles are being violated?",
        options: [
          "Progress feedback is minimal (just text change), and there's no completion feedback -- the page refresh gives no confirmation the message was sent",
          "The microinteraction is too long at 4 seconds",
          "The button should be using optimistic updates instead",
          "The error state is missing",
        ],
        correct: 0,
        explanation:
          "Two principles are violated: progress feedback is inadequate (a text change alone is easy to miss during a 4-second wait -- a spinner or progress bar would be better), and completion feedback is completely absent (a page refresh with no 'Message sent!' confirmation leaves the user uncertain about whether it worked).",
      },
      {
        type: "explain-this",
        prompt:
          "Explain why skeleton screens generally reduce perceived load time compared to spinner animations, and describe a scenario where a spinner would actually be the better choice.",
        keyPoints: [
          "Skeleton screens reduce perceived wait time because users begin processing the layout structure before content arrives, making the transition to loaded state feel like a 'fill in' rather than an abrupt appearance",
          "Spinners provide no information about what's coming, forcing the user to context-switch from 'waiting' to 'processing' when content appears, which feels slower even if the actual load time is the same",
          "A spinner is better when the content shape is unpredictable (e.g., a search results page where you don't know if there will be 0 or 100 results) or when the action is user-initiated and short (e.g., submitting a form), where a skeleton would feel like overkill",
        ],
      },
      {
        type: "code-review",
        code: `async function handleSubmit(formData) {
  try {
    await saveProfile(formData);
  } catch (error) {
    console.error(error);
  }
}

// In the component:
<form onSubmit={handleSubmit}>
  <input name="displayName" />
  <input name="email" type="email" />
  <button type="submit">Save Profile</button>
</form>`,
        question:
          "What feedback and response issues does this form have?",
        issues: [
          "No loading state: the button doesn't change during submission, so users may click it multiple times thinking nothing happened",
          "Errors are silently logged to the console. The user gets no indication that saving failed and their changes weren't persisted",
          "No success feedback: if the save succeeds, nothing visible changes. The user has no way to know their profile was updated",
        ],
        betterVersion: `function ProfileForm() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);

  async function handleSubmit(formData) {
    setStatus("saving");
    setError(null);
    try {
      await saveProfile(formData);
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError("We couldn't save your profile. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="displayName" />
      <input name="email" type="email" />

      {error && <p role="alert" className="error">{error}</p>}
      {status === "success" && (
        <p role="status" className="success">Profile saved!</p>
      )}

      <button type="submit" disabled={status === "saving"}>
        {status === "saving" ? "Saving..." : "Save Profile"}
      </button>
    </form>
  );
}`,
      },
    ],
  },

  // ─────────────────────────────────────────────
  // LESSON 4: Consistency & Standards
  // ─────────────────────────────────────────────
  {
    slug: "consistency-and-standards",
    title: "Consistency & Standards",
    description:
      "How to leverage platform conventions, maintain internal consistency, and apply Hick's Law and Fitts's Law to create interfaces that feel predictable and efficient.",
    content: [
      {
        type: "paragraph",
        text: "Consistency is a contract with your users. Every time an element looks or behaves a certain way, you're teaching users a pattern. When you break that pattern without good reason, you break trust. Jakob Nielsen's fourth heuristic says users shouldn't have to wonder whether different words, situations, or actions mean the same thing. Consistency comes in two forms: external (following platform conventions) and internal (being consistent within your own product).",
      },
      {
        type: "heading",
        level: 2,
        text: "External Consistency: Platform Conventions",
      },
      {
        type: "paragraph",
        text: "Users spend most of their time on other products. That means their expectations are shaped by every other app, website, and operating system they've ever used. The logo in the top-left should go to the homepage. The shopping cart icon should be in the top-right. Underlined blue text is a link. Red means error or danger. A hamburger icon opens a menu. You can innovate on these conventions, but you should know you're doing it and have a very good reason. Every departure from convention is a tax on user cognition.",
      },
      {
        type: "callout",
        variant: "tip",
        text: "Before reinventing a pattern, ask: 'Will users benefit enough from this new pattern to justify the learning cost?' If the answer isn't a strong yes, follow the convention. Innovation in UI patterns should solve a real problem, not just look different.",
      },
      {
        type: "heading",
        level: 2,
        text: "Internal Consistency",
      },
      {
        type: "paragraph",
        text: "Internal consistency means that the same action, component, or pattern behaves the same way everywhere within your product. If clicking a card in your dashboard opens a detail panel, clicking a card on your projects page should also open a detail panel -- not navigate to a new page. If your primary action button is blue and rounded on the settings page, it should be blue and rounded on every page. Inconsistency within a product is more damaging than inconsistency with platform norms because users have explicitly learned your patterns.",
      },
      {
        type: "comparison",
        bad: {
          code: `<!-- Page A: Delete with red button + confirmation -->
<button class="btn-danger" onclick="confirmDelete()">
  Delete Project
</button>

<!-- Page B: Delete with icon, no confirmation -->
<span class="icon-btn" onclick="deleteItem()">
  <TrashIcon />
</span>

<!-- Page C: Delete with text link + undo -->
<a href="#" onclick="softDelete()">
  Remove from list
</a>`,
          label: "Three different delete patterns",
        },
        good: {
          code: `<!-- Consistent delete pattern everywhere -->
<button
  class="btn-danger btn-sm"
  onclick="confirmDelete(itemId)"
>
  <TrashIcon />
  Delete
</button>

<!-- Confirmation dialog (always shown) -->
<dialog class="confirm-dialog">
  <h3>Delete this {itemType}?</h3>
  <p>This action cannot be undone.</p>
  <button class="btn-secondary">Cancel</button>
  <button class="btn-danger">Delete</button>
</dialog>`,
          label: "One delete pattern used everywhere",
        },
        explanation:
          "Destructive actions should look and behave the same across your entire product. In the bad example, users encounter three different visual patterns and three different safety mechanisms for the same conceptual action. This forces them to re-learn the delete flow on every page.",
      },
      {
        type: "heading",
        level: 2,
        text: "Hick's Law: The Cost of Choice",
      },
      {
        type: "paragraph",
        text: "Hick's Law states that the time it takes to make a decision increases logarithmically with the number of options. In practice, this means every option you add to a menu, every button on a toolbar, and every variation in a dropdown makes the decision slightly harder. This doesn't mean 'always have fewer options.' It means structure choices so the user isn't confronted with too many at once. Group related options, use progressive disclosure, and highlight the recommended path.",
      },
      {
        type: "code",
        language: "jsx",
        code: `// Before: 12 actions in a flat list
function Toolbar() {
  return (
    <div className="toolbar">
      <button>Bold</button>
      <button>Italic</button>
      <button>Underline</button>
      <button>Strikethrough</button>
      <button>Font Size</button>
      <button>Font Color</button>
      <button>Highlight</button>
      <button>Align Left</button>
      <button>Align Center</button>
      <button>Align Right</button>
      <button>Bullet List</button>
      <button>Numbered List</button>
    </div>
  );
}

// After: grouped by function, secondary options nested
function Toolbar() {
  return (
    <div className="toolbar">
      <div className="toolbar-group" aria-label="Text style">
        <button title="Bold"><BoldIcon /></button>
        <button title="Italic"><ItalicIcon /></button>
        <DropdownButton
          title="More formatting"
          options={["Underline", "Strikethrough", "Highlight"]}
        />
      </div>
      <div className="toolbar-group" aria-label="Alignment">
        <AlignmentPicker />
      </div>
      <div className="toolbar-group" aria-label="Lists">
        <button title="Bullet list"><BulletIcon /></button>
        <button title="Numbered list"><NumberedIcon /></button>
      </div>
    </div>
  );
}`,
        caption:
          "Grouping reduces cognitive load. The user scans 3 groups instead of 12 individual buttons, then focuses within the relevant group.",
      },
      {
        type: "heading",
        level: 2,
        text: "Fitts's Law: Size and Distance Matter",
      },
      {
        type: "paragraph",
        text: "Fitts's Law predicts that the time to reach a target is a function of the distance to the target and the size of the target. Closer and bigger means faster and easier. This has direct implications for UI design: important actions should be large and easy to reach. Destructive actions should not be placed right next to confirmation actions. On mobile, primary actions should be in the thumb zone (bottom third of the screen). Touch targets should be at least 44x44 CSS pixels.",
      },
      {
        type: "comparison",
        bad: {
          code: `<!-- Tiny, adjacent action buttons -->
<div style="display: flex; gap: 2px">
  <button style="padding: 4px 8px; font-size: 11px">
    Save
  </button>
  <button style="padding: 4px 8px; font-size: 11px">
    Delete
  </button>
</div>`,
          label: "Tiny targets, destructive action adjacent to save",
        },
        good: {
          code: `<!-- Properly sized targets with safe spacing -->
<div style="display: flex; gap: 12px; justify-content: space-between">
  <button
    class="btn-danger btn-sm"
    style="min-height: 44px; min-width: 44px"
  >
    Delete
  </button>
  <button
    class="btn-primary"
    style="min-height: 44px; padding: 12px 24px"
  >
    Save Changes
  </button>
</div>`,
          label: "Adequate size, separated dangerous and safe actions",
        },
        explanation:
          "The improved version makes both buttons large enough for comfortable touch targets (44px minimum), separates the destructive action from the primary action using space and alignment, and makes the primary action visually larger since it's the more common intent.",
      },
      {
        type: "heading",
        level: 3,
        text: "Building Consistency with Design Tokens",
      },
      {
        type: "paragraph",
        text: "Design tokens are the practical tool for enforcing consistency. Instead of hardcoding colors, spacing, and typography values, you define them once as variables and reference them everywhere. When every developer uses --color-danger for destructive actions instead of picking their own shade of red, consistency happens automatically. Tokens are the contract between design and engineering.",
      },
      {
        type: "code",
        language: "css",
        code: `:root {
  /* Color tokens */
  --color-primary: #2563eb;
  --color-primary-hover: #1d4ed8;
  --color-danger: #dc2626;
  --color-danger-hover: #b91c1c;
  --color-success: #16a34a;
  --color-text: #1a1a1a;
  --color-text-secondary: #6b7280;

  /* Spacing tokens */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;

  /* Typography tokens */
  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-lg: 1.25rem;
  --font-size-xl: 1.5rem;

  /* Component tokens */
  --btn-min-height: 44px;
  --border-radius: 8px;
  --focus-ring: 0 0 0 3px rgba(37, 99, 235, 0.4);
}`,
        caption:
          "Design tokens enforce consistency across your product. Every component references these shared values, so changes propagate everywhere at once.",
      },
    ],
    quiz: [
      {
        type: "multiple-choice",
        question:
          "A mobile app places its primary 'Compose' action button at the top-left corner of the screen. Which UX law does this most directly violate?",
        options: [
          "Hick's Law -- too many options near the button",
          "Fitts's Law -- the top-left corner is far from the natural thumb position and hard to reach on mobile",
          "Jakob's Law -- other apps use a different icon for compose",
          "Miller's Law -- the user can't remember where the button is",
        ],
        correct: 1,
        explanation:
          "Fitts's Law states that the time to reach a target depends on its distance and size. On mobile, the top-left corner is the hardest spot for right-handed users (the majority) to reach with their thumb. Primary actions should be in the bottom-right area or in a floating action button within easy thumb reach.",
      },
      {
        type: "explain-this",
        prompt:
          "An application uses green buttons for 'Submit' on some forms, blue buttons on others, and sometimes uses a text link instead of a button. Users report that they 'don't know which buttons are important.' Explain the core consistency problem and how design tokens would help.",
        keyPoints: [
          "The product has no single pattern for primary actions, which means users must re-learn the visual language on every page instead of building reliable expectations",
          "Internal inconsistency is particularly damaging because users have already invested effort in learning the product's patterns -- breaking those patterns wastes that investment and erodes trust",
          "Design tokens would solve this by defining a single --color-primary value and a standard .btn-primary class, making it physically easy for developers to use the correct pattern and making inconsistency a deliberate deviation rather than an accidental one",
        ],
      },
      {
        type: "code-review",
        code: `<nav class="sidebar">
  <a href="/home">Home</a>
  <a href="/projects">Projects</a>
  <a href="/tasks">Tasks</a>
  <a href="/messages">Messages</a>
  <a href="/calendar">Calendar</a>
  <a href="/files">Files</a>
  <a href="/reports">Reports</a>
  <a href="/team">Team</a>
  <a href="/integrations">Integrations</a>
  <a href="/billing">Billing</a>
  <a href="/settings">Settings</a>
  <a href="/help">Help Center</a>
  <a href="/feedback">Send Feedback</a>
  <a href="/changelog">What's New</a>
  <a href="/admin">Admin Panel</a>
</nav>`,
        question:
          "How does this sidebar violate Hick's Law, and how would you restructure it?",
        issues: [
          "15 flat navigation items with no grouping forces users to scan every option linearly, increasing decision time logarithmically per Hick's Law",
          "The items mix primary workflows (Projects, Tasks, Messages) with secondary utilities (Billing, Help, Changelog) at the same visual hierarchy, making it hard to distinguish frequent actions from infrequent ones",
        ],
        betterVersion: `<nav class="sidebar">
  <div class="nav-group">
    <a href="/home">Home</a>
    <a href="/projects">Projects</a>
    <a href="/tasks">Tasks</a>
    <a href="/messages">Messages</a>
    <a href="/calendar">Calendar</a>
  </div>
  <div class="nav-group" aria-label="Workspace">
    <span class="nav-group-label">Workspace</span>
    <a href="/files">Files</a>
    <a href="/reports">Reports</a>
    <a href="/team">Team</a>
    <a href="/integrations">Integrations</a>
  </div>
  <div class="nav-group nav-secondary" aria-label="Account">
    <a href="/billing">Billing</a>
    <a href="/settings">Settings</a>
    <a href="/admin">Admin</a>
  </div>
  <div class="nav-footer">
    <a href="/help">Help</a>
    <a href="/changelog">What's New</a>
  </div>
</nav>`,
      },
    ],
  },

  // ─────────────────────────────────────────────
  // LESSON 5: Inclusive Design
  // ─────────────────────────────────────────────
  {
    slug: "inclusive-design",
    title: "Inclusive Design",
    description:
      "How to design for real-world conditions including edge cases, content-first approaches, one-handed use, and slow or unreliable connections.",
    content: [
      {
        type: "paragraph",
        text: "Inclusive design isn't a feature you add at the end -- it's a lens you apply from the start. It means designing for the full range of human diversity: permanent disabilities, temporary impairments, and situational limitations. A person with one arm, someone carrying a baby, and a user holding a subway pole all need one-handed interfaces. A person who is blind, someone in bright sunlight, and a driver listening to directions all need information that doesn't depend solely on vision. When you design for the edges, the center benefits too.",
      },
      {
        type: "heading",
        level: 2,
        text: "Designing for Edge Cases",
      },
      {
        type: "paragraph",
        text: "The 'happy path' is a lie. Real users have names with apostrophes, addresses without zip codes, carts with 200 items, and profiles with no photo. Edge cases aren't edge cases -- they're the reality your software will encounter. The discipline of inclusive design means treating these scenarios as first-class design requirements, not afterthoughts. Empty states, error states, overflow states, and partial-data states all need intentional design.",
      },
      {
        type: "comparison",
        bad: {
          code: `<!-- Assumes data always exists -->
<div class="profile">
  <img src={user.avatar} />
  <h2>{user.firstName} {user.lastName}</h2>
  <p>{user.bio}</p>
  <p>Member since {user.joinDate}</p>
</div>`,
          label: "Happy path only",
        },
        good: {
          code: `<!-- Handles missing data gracefully -->
<div class="profile">
  <img
    src={user.avatar || "/default-avatar.svg"}
    alt={user.name
      ? user.name + "'s avatar"
      : "Default avatar"}
  />
  <h2>{user.name || "Anonymous User"}</h2>
  {user.bio ? (
    <p>{user.bio}</p>
  ) : (
    <p class="text-muted">No bio yet</p>
  )}
  {user.joinDate && (
    <p>Member since {formatDate(user.joinDate)}</p>
  )}
</div>`,
          label: "Every field handled",
        },
        explanation:
          "The inclusive version handles missing avatars with a fallback, missing names with a default, absent bios with helpful placeholder text, and conditionally renders the join date. It never breaks and never shows 'undefined' to the user.",
      },
      {
        type: "heading",
        level: 2,
        text: "Content-First Design",
      },
      {
        type: "paragraph",
        text: "Content-first design means starting with real content, not lorem ipsum. It means asking 'what does the user need to know or do here?' before asking 'what should this look like?' It means testing with real data that's too long, too short, in multiple languages, and missing entirely. A card component tested only with 'iPhone 15 Pro' as the title will break when someone enters 'Refurbished Samsung Galaxy S24 Ultra 512GB Unlocked Dual SIM.' Design for content, not for your demo.",
      },
      {
        type: "code",
        language: "css",
        code: `/* Content-resilient card component */
.product-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0; /* Allow flex children to shrink */
}

.product-card__title {
  font-size: var(--font-size-lg);
  font-weight: 600;

  /* Handle long titles gracefully */
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;

  /* Don't break words unless necessary */
  overflow-wrap: break-word;
  hyphens: auto;
}

.product-card__price {
  font-size: var(--font-size-xl);
  white-space: nowrap; /* Prices should never wrap */
}

.product-card__description {
  /* Flex-grow to fill space, but set a max */
  flex: 1;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  color: var(--color-text-secondary);
}`,
        caption:
          "CSS that anticipates real content: titles are clamped to 2 lines, descriptions to 3 lines, prices never wrap, and long words break gracefully.",
      },
      {
        type: "heading",
        level: 2,
        text: "One-Handed and Thumb-Friendly Design",
      },
      {
        type: "paragraph",
        text: "On mobile, over 75% of users interact with their phone using one hand. The comfortable reach zone for the thumb is the bottom-center of the screen. The hardest areas to reach are the top corners. Inclusive mobile design places primary actions in the thumb zone, avoids requiring precise taps on small targets, and never puts critical actions behind long-reach gestures. This helps everyone, not just people with motor impairments -- it also helps users who are holding coffee, standing on a bus, or lying on their side in bed.",
      },
      {
        type: "code",
        language: "jsx",
        code: `// Thumb-friendly mobile layout
function MobileApp() {
  return (
    <div className="app-layout">
      {/* Content area scrolls */}
      <main className="app-content">
        <Outlet />
      </main>

      {/* Primary navigation at the bottom -- thumb zone */}
      <nav className="bottom-nav">
        <NavItem icon={<HomeIcon />} label="Home" href="/" />
        <NavItem icon={<SearchIcon />} label="Search" href="/search" />
        <NavItem
          icon={<PlusIcon />}
          label="Create"
          href="/new"
          primary  // Larger, centered -- most common action
        />
        <NavItem icon={<InboxIcon />} label="Inbox" href="/inbox" />
        <NavItem icon={<ProfileIcon />} label="Profile" href="/me" />
      </nav>
    </div>
  );
}

// Touch target sizing
function NavItem({ icon, label, href, primary }) {
  return (
    <a
      href={href}
      className={"nav-item" + (primary ? " nav-item--primary" : "")}
      style={{
        minWidth: "48px",
        minHeight: "48px",   // Meets WCAG touch target minimum
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "2px",
      }}
    >
      {icon}
      <span className="nav-label">{label}</span>
    </a>
  );
}`,
        caption:
          "Bottom navigation keeps primary actions in the thumb zone. Each target is at least 48x48px for comfortable tapping.",
      },
      {
        type: "heading",
        level: 2,
        text: "Designing for Slow Connections",
      },
      {
        type: "paragraph",
        text: "Not everyone has fast, stable internet. Users on 3G connections, in rural areas, on trains going through tunnels, or on overloaded conference Wi-Fi all deserve a functional experience. Inclusive design means treating slow connections as a first-class scenario, not an exception. This means lazy-loading images, providing meaningful fallbacks, caching aggressively, and ensuring core functionality works even when assets fail to load.",
      },
      {
        type: "code",
        language: "jsx",
        code: `// Image component that handles slow/failed loads
function ResilientImage({ src, alt, width, height }) {
  const [status, setStatus] = useState("loading");

  return (
    <div
      className="image-container"
      style={{ aspectRatio: width + "/" + height }}
    >
      {status === "loading" && (
        <div className="image-placeholder" aria-hidden="true">
          <ImageIcon className="placeholder-icon" />
        </div>
      )}

      {status === "error" && (
        <div className="image-fallback" role="img" aria-label={alt}>
          <ImageBrokenIcon />
          <span>Image unavailable</span>
        </div>
      )}

      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("error")}
        className={status === "loaded" ? "visible" : "hidden"}
      />
    </div>
  );
}`,
        caption:
          "A resilient image component shows a placeholder while loading, a meaningful fallback on failure, and uses lazy loading to prioritize above-the-fold content.",
      },
      {
        type: "callout",
        variant: "info",
        text: "Test your application by throttling your network to 'Slow 3G' in browser DevTools. If the experience is frustrating, your fastest users are subsidizing a design that doesn't work for everyone. What you discover on slow connections will also improve the experience on fast ones.",
      },
      {
        type: "heading",
        level: 3,
        text: "The Inclusive Design Checklist",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Does every interactive element have a visible focus state for keyboard users?",
          "Does the layout work when text is resized to 200% in browser settings?",
          "Do images have meaningful alt text (or empty alt for decorative images)?",
          "Does the interface still function when images fail to load?",
          "Is all information conveyed through color also conveyed through text, icons, or patterns?",
          "Can every action be completed with one hand on a mobile device?",
          "Do form inputs have visible labels (not just placeholders)?",
          "Does the application provide a usable experience on a 3G connection?",
        ],
      },
    ],
    quiz: [
      {
        type: "multiple-choice",
        question:
          "A chart uses green for 'growth' and red for 'decline' with no other visual distinction. Which users are excluded by this design?",
        options: [
          "Only users who are completely blind",
          "Users with red-green color blindness (about 8% of men), users viewing the screen in bright sunlight, and users printing in grayscale",
          "Only users on mobile devices",
          "Users with slow internet connections",
        ],
        correct: 1,
        explanation:
          "Relying solely on color to convey information excludes multiple groups: approximately 8% of men and 0.5% of women have red-green color blindness and can't distinguish the two colors, users in bright sunlight may lose color contrast, and anyone printing or viewing in grayscale loses the information entirely. The fix is to add a secondary indicator: up/down arrows, +/- labels, or pattern fills.",
      },
      {
        type: "explain-this",
        prompt:
          "A form uses placeholder text as the only label for each input field (e.g., the input shows gray text 'Email address' that disappears when you start typing). Explain all the groups of users this pattern fails for and why visible labels are essential.",
        keyPoints: [
          "Users with cognitive disabilities or short-term memory issues lose context once they start typing because the label disappears, making it impossible to verify they're filling in the right field",
          "Users with low vision may not see the low-contrast placeholder text, and screen readers may not consistently announce placeholder attributes as labels, breaking the experience for blind users",
          "All users are harmed when they need to review a completed form before submitting -- filled fields have no visible labels, so users must delete their input to see what each field is for",
        ],
      },
      {
        type: "code-review",
        code: `<div class="actions" style="position: fixed; top: 8px; right: 8px">
  <button style="width: 28px; height: 28px; font-size: 10px">
    +
  </button>
  <button style="width: 28px; height: 28px; font-size: 10px">
    ...
  </button>
</div>`,
        question:
          "What inclusive design problems exist with these action buttons on a mobile interface?",
        issues: [
          "The buttons are 28x28px, well below the WCAG minimum of 44x44px for touch targets. Users with motor impairments, users with large fingers, and users in any situation where precision is difficult (walking, on a bus) will struggle to tap them accurately",
          "Fixed positioning in the top-right corner places these actions in the hardest-to-reach area for one-handed use, excluding left-handed thumb interaction entirely and straining right-handed users",
          "The labels '+' and '...' convey no meaning to screen reader users and provide minimal context to sighted users. Without aria-labels, these buttons are announced as just 'plus' and 'ellipsis'",
        ],
        betterVersion: `<div class="actions" style="position: fixed; bottom: 16px; right: 16px; display: flex; gap: 12px">
  <button
    style="min-width: 48px; min-height: 48px; font-size: 16px"
    aria-label="Create new item"
    title="Create new item"
  >
    <PlusIcon aria-hidden="true" />
  </button>
  <button
    style="min-width: 48px; min-height: 48px; font-size: 16px"
    aria-label="More actions"
    title="More actions"
  >
    <MoreIcon aria-hidden="true" />
  </button>
</div>`,
      },
    ],
  },
];
