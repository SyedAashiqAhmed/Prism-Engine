import React, { Fragment, useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  Check,
  CircleHelp,
  Clock3,
  Code2,
  CreditCard,
  Database,
  Download,
  Github,
  Layers3,
  Menu,
  MoreHorizontal,
  MessageSquareText,
  ScanText,
  Shield,
  Smartphone,
  X,
} from "lucide-react";
import { getContactUrl, getWebUrl, links } from "./config.js";
import { captureSteps, categories, plannedSteps, readSteps, technologies } from "./data.js";
import detailedArchitectureUrl from "../assets/architecture-detailed.svg?url";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "Architecture", href: "#architecture" },
  { label: "Screenshots", href: "#screenshots" },
  { label: "About", href: "#about" },
];

const heroPreviews = [
  {
    title: "Placement & Jobs",
    detail: "Keep opportunity alerts together",
    icon: Layers3,
  },
  {
    title: "Banking & Payments",
    detail: "Find parsed debit and credit activity",
    icon: CreditCard,
  },
  {
    title: "Deliveries & Orders",
    detail: "See order updates in one category",
    icon: Bell,
  },
];

function Logo() {
  return (
    <a className="brand" href="#home" aria-label="PRISM home">
      <span className="brand-mark" aria-hidden="true"><PrismMark /></span>
      <span>PRISM</span>
    </a>
  );
}

function PrismMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" focusable="false">
      <path d="M12 3 21 19H3L12 3Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M12 3 16.5 19h-9L12 3Z" fill="#A078FF" fillOpacity=".58" />
    </svg>
  );
}

function DestinationButton({ configKey, children, icon: Icon, variant = "primary", download = false }) {
  const destination = configKey === "contactUrl"
    ? getContactUrl(links[configKey])
    : getWebUrl(links[configKey]);

  if (!destination) {
    return (
      <button
        className={`button button--${variant}`}
        type="button"
        disabled
        title={`Add a URL for ${configKey} in src/config.js`}
      >
        {Icon && <Icon size={18} aria-hidden="true" />}
        {children}
      </button>
    );
  }

  const external = destination.startsWith("http");
  return (
    <a
      className={`button button--${variant}`}
      href={destination}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      download={download ? true : undefined}
    >
      {Icon && <Icon size={18} aria-hidden="true" />}
      {children}
    </a>
  );
}

function SiteHeader({ menuOpen, onToggle, onNavigate }) {
  return (
    <header className="site-header nav">
      <div className="wrap header-inner">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Logo />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={onNavigate}>{item.label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="header-download" href="#download">
            Download <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={onToggle}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={onNavigate}>{item.label}</a>
          ))}
          <a href="#download" onClick={onNavigate}>Download PRISM</a>
        </nav>
      )}
    </header>
  );
}

function PhoneMockup({ selectedAlert }) {
  return (
    <div className="phone-frame" role="img" aria-label="Illustrative PRISM Android interface with notification categories and transaction types">
      <div className="phone-screen">
        <div className="phone-status">
          <span>9:41</span>
          <span className="status-icons" aria-hidden="true"><i /><i /><i /></span>
        </div>
        <div className="phone-header">
          <span className="phone-brand-mark" aria-hidden="true"><PrismMark /></span>
          <span className="phone-brand">PRISM</span>
          <span className="phone-local"><Shield size={12} /> ON DEVICE</span>
        </div>
        <div className="phone-intro">
          <span className="eyebrow">YOUR NOTIFICATIONS</span>
          <p className="phone-focus">In focus.</p>
          <p>Supported alerts, sorted into useful places.</p>
        </div>
        <div className="phone-selection" aria-live="polite">
          <span className="selection-icon"><Bell size={16} /></span>
          <span>
            <strong>{selectedAlert}</strong>
            <small>Category preview</small>
          </span>
          <Check size={16} className="selection-check" aria-hidden="true" />
        </div>
        <div className="phone-section-heading">
          <span>Categories</span>
          <span>6 pilot labels</span>
        </div>
        <div className="phone-category-list">
          {categories.slice(0, 4).map(({ name, icon: Icon }) => (
            <div className="phone-category" key={name}>
              <span className="phone-category-icon"><Icon size={15} /></span>
              <span>{name}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </div>
          ))}
        </div>
        <div className="phone-finance">
          <span className="finance-icon"><CreditCard size={16} /></span>
          <span>
            <strong>Debit / Credit</strong>
            <small>Transaction type when detected</small>
          </span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </div>
        <div className="phone-tabbar" aria-hidden="true">
          <span className="tab-active"><Layers3 size={15} />Home</span>
          <span><BarChart3 size={15} />Insights</span>
          <span><Clock3 size={15} />History</span>
        </div>
      </div>
    </div>
  );
}

function HeroSection() {
  const [selectedAlert, setSelectedAlert] = useState("Your alerts, organized");

  return (
    <section className="hero hero-section" data-enter id="home" aria-labelledby="hero-title">
      <div className="wrap hero-layout">
        <div className="hero-copy">
          <p className="hero-kicker"><span className="pulse-dot" /> ANDROID NOTIFICATION ORGANIZER</p>
          <h1 id="hero-title">Every notification<br />has a purpose.<br /><span>PRISM finds it.</span></h1>
          <p className="hero-description">
            Organize supported alerts into six categories. Keep local history and see
            debit or credit details when notification text provides them.
          </p>
          <div className="hero-actions">
            <DestinationButton configKey="apkUrl" icon={Download}>
              Download PRISM
            </DestinationButton>
            <a className="button button--outline" href="#architecture">
              See the architecture <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-facts" aria-label="Project facts">
            <span><Shield size={15} /> App-private local database</span>
            <span><Layers3 size={15} /> Six pilot labels</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-orbit hero-orbit--one" aria-hidden="true" />
          <div className="hero-orbit hero-orbit--two" aria-hidden="true" />
          <div className="hero-product-stage">
            <PhoneMockup selectedAlert={selectedAlert} />
            <div className="hero-preview-list" aria-label="Preview notification categories">
              {heroPreviews.map(({ title, detail, icon: Icon }) => (
                <button
                  className={`preview-card${selectedAlert === title ? " preview-card--selected" : ""}`}
                  key={title}
                  type="button"
                  aria-pressed={selectedAlert === title}
                  onClick={() => setSelectedAlert(title)}
                >
                  <span className="preview-icon"><Icon size={17} /></span>
                  <span className="preview-copy">
                    <strong>{title}</strong>
                    <small>{detail}</small>
                  </span>
                  <ArrowUpRight size={15} className="preview-arrow" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CategoryPreview() {
  return (
    <div className="category-preview">
      {categories.map(({ name, icon: Icon }, index) => (
        <div className="category-chip" key={name}>
          <span className={`category-chip-icon category-chip-icon--${index % 3}`}><Icon size={15} /></span>
          <span>{name}</span>
          <ArrowUpRight size={13} aria-hidden="true" />
        </div>
      ))}
    </div>
  );
}

function FeaturesSection() {
  return (
    <>
    <section className="section features-section" id="features" aria-labelledby="features-title">
      <div className="wrap">
        <div className="section-heading">
          <p className="section-kicker">BUILT AROUND YOUR ALERTS</p>
          <h2 id="features-title">Notification categories<br />and finance tools</h2>
          <p>Less hunting through the notification shade. More clarity from the information already on your phone.</p>
        </div>
        <div className="feature-grid feature-grid--primary">
          <article className="feature-card feature-card--categories">
            <div className="feature-card-copy">
              <span className="feature-icon" data-icon="layers"><Layers3 size={19} /></span>
              <p className="feature-index">01 / CATEGORIES</p>
              <h3>Six notification categories.</h3>
              <p>Six pilot labels group job, banking, delivery, bill, travel and reminder notifications.</p>
            </div>
            <CategoryPreview />
          </article>
          <article className="feature-card feature-card--finance">
            <span className="feature-icon" data-icon="credit-card"><CreditCard size={19} /></span>
            <p className="feature-index">02 / TRANSACTIONS</p>
            <h3>Debit and credit fields.</h3>
            <p>When a notification contains them, PRISM parses the amount, merchant and debit or credit type.</p>
            <div className="transaction-visual" aria-label="Transaction fields shown as a concept">
              <div><span>TYPE</span><strong className="type-pill">DEBIT / CREDIT</strong></div>
              <div><span>AMOUNT</span><strong>From notification</strong></div>
              <div><span>MERCHANT</span><strong>When available</strong></div>
            </div>
          </article>
        </div>
      </div>
    </section>
    <section className="section feature-history-section" id="feature-history" aria-labelledby="feature-history-title">
      <div className="wrap">
        <div className="section-heading">
          <p className="section-kicker">HISTORY AND FUTURE WORK</p>
          <h2 id="feature-history-title">Local history and planned assistant</h2>
          <p>Browse saved alerts today. Agentic question answering remains future work.</p>
        </div>
        <div className="feature-grid feature-grid--secondary">
          <article className="feature-card feature-card--history">
            <span className="feature-icon" data-icon="clock"><Clock3 size={19} /></span>
            <p className="feature-index">03 / HISTORY</p>
            <h3>Category history.</h3>
            <p>Browse saved notifications by category in the app’s local history.</p>
            <div className="history-visual">
              <div className="history-row"><span className="history-dot" /><span>Placement &amp; Jobs</span><ArrowRight size={14} /></div>
              <div className="history-row"><span className="history-dot history-dot--green" /><span>Banking &amp; Payments</span><ArrowRight size={14} /></div>
              <div className="history-row"><span className="history-dot history-dot--blue" /><span>Deliveries &amp; Orders</span><ArrowRight size={14} /></div>
            </div>
          </article>
          <article className="feature-card feature-card--assistant">
            <div className="assistant-glow" aria-hidden="true" />
            <span className="feature-icon" data-icon="message"><MessageSquareText size={19} /></span>
            <p className="feature-index">NEXT SPRINT / PLANNED</p>
            <h3>Planned agentic question answering.</h3>
            <p>A future agentic pipeline could retrieve relevant records and ground an LLM response in local data.</p>
            <div className="planned-stamp"><CircleHelp size={15} /> Not implemented yet</div>
          </article>
        </div>
      </div>
    </section>
    </>
  );
}

function FlowTrack({ steps, label, planned = false }) {
  return (
    <div className={`flow-track${planned ? " flow-track--planned" : ""}`} data-diagram={planned ? "hub" : "lanes"} role="list" aria-label={label}>
      {steps.map(({ title, detail, icon: Icon, branches }, index) => (
        <Fragment key={title}>
          <article className="flow-step" role="listitem">
            <div className="flow-step-top">
              <span className="flow-step-icon" data-icon={title.toLowerCase().replaceAll(" ", "-")}><Icon size={22} /></span>
              <span className="flow-step-number">{String(index + 1).padStart(2, "0")}</span>
            </div>
            <p className="flow-title">{title}</p>
            <p>{detail}</p>
            {branches && (
              <div className="flow-branches">
                {branches.map((branch) => <span key={branch}>{branch}</span>)}
              </div>
            )}
          </article>
          {index < steps.length - 1 && (
            <span className="flow-connector" aria-hidden="true">
              <ArrowRight className="connector-right" size={16} />
              <ArrowDown className="connector-down" size={16} />
            </span>
          )}
        </Fragment>
      ))}
    </div>
  );
}

function WorkflowSection() {
  return (
    <section className="section workflow-section" id="workflow" aria-labelledby="workflow-title">
      <div className="wrap">
        <div className="section-heading section-heading--split">
          <div>
            <p className="section-kicker">NOTIFICATION DATA FLOW</p>
            <h2 id="workflow-title">Notification processing workflow</h2>
          </div>
          <p>The current app captures and organizes notifications locally. The question-answering agent is a future direction, not a shipped feature.</p>
        </div>
        <div className="workflow-board">
          <div className="workflow-legend" aria-label="Diagram legend">
            <span><i className="legend-dot" /> Implemented now</span>
            <span><i className="legend-dot legend-dot--planned" /> Proposed next sprint</span>
          </div>
          <picture>
            <source media="(max-width: 640px)" srcSet="/workflow-flow-mobile.svg" />
            <img
              className="workflow-map"
              src="/workflow-flow.svg"
              alt="Current Android notification processing and a proposed, not implemented, agentic question-answering flow."
            />
          </picture>
        </div>
      </div>
    </section>
  );
}

function ArchitectureSection() {
  return (
    <section className="section architecture-section" id="architecture" aria-labelledby="architecture-title">
      <div className="wrap">
        <div className="section-heading section-heading--split">
          <div>
            <p className="section-kicker">SYSTEM BLUEPRINT</p>
            <h2 id="architecture-title">Current and planned system architecture</h2>
          </div>
          <p>Current components are separated from proposed assistant work. The diagram reflects the technologies in this repository.</p>
        </div>
        <div className="architecture-panel">
          <div className="architecture-panel-heading">
            <span className="architecture-state"><span className="status-dot" /> LIVE IN THE APP</span>
            <span className="architecture-file">ANDROID → SQLITE → FLUTTER</span>
          </div>
          <div className="architecture-lane">
            <div className="lane-title"><Smartphone size={16} /> Capture and process</div>
            <FlowTrack steps={captureSteps} label="Implemented Android notification pipeline" />
          </div>
          <div className="architecture-lane">
            <div className="lane-title"><Database size={16} /> Read and present</div>
            <FlowTrack steps={readSteps} label="Implemented Flutter data and screen pipeline" />
          </div>
          <div className="architecture-details">
            <div className="architecture-detail">
              <span>CLASSIFICATION LABELS</span>
              <p>{categories.map(({ name }) => name).join(" · ")} · Unclassified fallback</p>
            </div>
            <div className="architecture-detail">
              <span>TRANSACTION FIELDS</span>
              <p>Amount, merchant and DEBIT/CREDIT type when available in notification text</p>
            </div>
          </div>
          <div className="planned-architecture">
            <div className="architecture-panel-heading">
              <span className="architecture-state architecture-state--planned"><span className="status-dot status-dot--planned" /> PROPOSED — NOT IMPLEMENTED</span>
              <span className="architecture-file">FUTURE ASSISTANT PIPELINE</span>
            </div>
            <p className="planned-intro">A possible next-sprint workflow, subject to privacy and product decisions:</p>
            <FlowTrack steps={plannedSteps} label="Proposed future assistant pipeline" planned />
            <div className="planned-footnote">
              <Shield size={15} />
              <span>Keep finance calculations deterministic; provide only bounded, relevant records to the language model.</span>
            </div>
          </div>
          <div className="architecture-footer">
            <span><span className="legend-dot" /> Implemented</span>
            <span><span className="legend-dot legend-dot--planned" /> Proposed</span>
            <a className="architecture-download" href={detailedArchitectureUrl} target="_blank" rel="noreferrer">
              Open detailed SVG <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ConceptScreen({ title, badge, icon: Icon, children, planned = false }) {
  return (
    <article className="concept-card">
      <div className="concept-card-heading">
        <div>
          <p className="concept-kicker">{planned ? "PLANNED CONCEPT" : "UI CONCEPT"}</p>
          <h3>{title}</h3>
        </div>
        <span className={`concept-badge${planned ? " concept-badge--planned" : ""}`}>{badge}</span>
      </div>
      <div className={`concept-screen${planned ? " concept-screen--planned" : ""}`}>
        <div className="concept-screen-top">
          <span className="concept-app-icon"><Icon size={16} /></span>
          <span>PRISM</span>
          <MoreHorizontal className="concept-screen-menu" size={16} aria-hidden="true" />
        </div>
        {children}
      </div>
    </article>
  );
}

function ScreenshotsSection() {
  return (
    <section className="section screenshots-section" id="screenshots" aria-labelledby="screenshots-title">
      <div className="wrap">
        <div className="section-heading section-heading--split">
          <div>
            <p className="section-kicker">A LOOK INSIDE</p>
            <h2 id="screenshots-title">Android app screen previews</h2>
          </div>
          <p>Four screen concepts show the current app scope and the proposed assistant screen.</p>
        </div>
        <div className="concept-grid">
          <ConceptScreen title="Dashboard" badge="Current scope" icon={Layers3}>
            <div className="concept-greeting"><span>YOUR ALERTS</span><strong>In one place.</strong></div>
            <div className="concept-mini-stat"><strong>6</strong><span>pilot notification labels</span></div>
            <div className="concept-list">
              {categories.slice(0, 3).map(({ name, icon: RowIcon }) => (
                <div className="concept-row" key={name}><RowIcon size={14} /><span>{name}</span><ArrowRight size={13} /></div>
              ))}
            </div>
          </ConceptScreen>
          <ConceptScreen title="Finance history" badge="Parsed records" icon={CreditCard}>
            <div className="concept-greeting"><span>TRANSACTIONS</span><strong>Details, when found.</strong></div>
            <div className="concept-transaction">
              <span className="transaction-symbol"><CreditCard size={15} /></span>
              <span><strong>Transaction type</strong><small>DEBIT / CREDIT</small></span>
              <ArrowUpRight size={14} />
            </div>
            <div className="concept-fields">
              <span>Amount <b>From alert text</b></span>
              <span>Merchant <b>When available</b></span>
            </div>
            <div className="concept-note"><Shield size={13} /> Example layout · no sample financial figures</div>
          </ConceptScreen>
          <ConceptScreen title="Category history" badge="Local records" icon={Clock3}>
            <div className="concept-greeting"><span>HISTORY</span><strong>Browse by category.</strong></div>
            <div className="concept-history">
              <div><span className="history-dot" /><span>Placement &amp; Jobs</span><ArrowRight size={13} /></div>
              <div><span className="history-dot history-dot--green" /><span>Banking &amp; Payments</span><ArrowRight size={13} /></div>
              <div><span className="history-dot history-dot--blue" /><span>Deliveries &amp; Orders</span><ArrowRight size={13} /></div>
              <div><span className="history-dot history-dot--amber" /><span>Bills &amp; Due Dates</span><ArrowRight size={13} /></div>
            </div>
          </ConceptScreen>
          <ConceptScreen title="Ask PRISM" badge="Future work" icon={MessageSquareText} planned>
            <div className="concept-greeting"><span>ASSISTANT</span><strong>Questions, grounded in your data.</strong></div>
            <div className="planned-chat">
              <span className="planned-chat-icon"><MessageSquareText size={18} /></span>
              <p>Agentic retrieval and an LLM-powered chat interface are planned—not part of the current app.</p>
            </div>
            <div className="planned-chat-footer"><span>Not available in this build</span><span className="planned-indicator" /></div>
          </ConceptScreen>
        </div>
      </div>
    </section>
  );
}

function TechnologySection() {
  return (
    <section className="section technology-section" id="technology" aria-labelledby="technology-title">
      <div className="wrap technology-layout">
        <div className="technology-copy">
          <p className="section-kicker">CURRENT PROJECT</p>
          <h2 id="technology-title">Flutter and Android stack</h2>
          <p>No speculative services in the shipped stack. Each item below is used by the current application.</p>
        </div>
        <div className="technology-grid">
          {technologies.map(({ name, detail }) => (
            <div className="technology-item" key={name}>
              <span className="technology-mark"><Code2 size={16} /></span>
              <span><strong>{name}</strong><small>{detail}</small></span>
              <Check size={15} className="technology-check" aria-label="Implemented" />
            </div>
          ))}
          <div className="technology-item technology-item--planned">
            <span className="technology-mark"><MessageSquareText size={16} /></span>
            <span><strong>LLM / Agent tools</strong><small>Not implemented · planned</small></span>
            <CircleHelp size={15} className="technology-planned-icon" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutDownloadSection() {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="wrap about-layout">
        <div className="about-copy">
          <p className="section-kicker">ABOUT PRISM</p>
          <h2 id="about-title">Organize Android notification history</h2>
          <p>
            PRISM groups supported notifications, provides local history by category
            and parses transaction details when the alert text contains them.
          </p>
          <div className="about-points">
            <span><Shield size={16} /> App-private SQLite storage</span>
            <span><ScanText size={16} /> On-device classification prototype</span>
          </div>
          <div className="about-links">
            <DestinationButton configKey="githubUrl" icon={Github} variant="outline">
              View GitHub repository
            </DestinationButton>
          </div>
        </div>
        <div className="download-card" id="download">
          <div className="download-card-heading">
            <span className="download-icon"><Smartphone size={21} /></span>
            <div>
              <p className="section-kicker">ANDROID APP</p>
              <h3>Get PRISM</h3>
            </div>
          </div>
          <p>Release links will appear here when an APK or Play Store listing is available.</p>
          <DestinationButton configKey="apkUrl" icon={Download}>
            Download APK
          </DestinationButton>
          <DestinationButton configKey="playStoreUrl" icon={ArrowUpRight} variant="outline">
            Google Play
          </DestinationButton>
          <div className="resume-divider" />
          <div className="resume-links">
            <span>Resume</span>
            <DestinationButton configKey="resumeUrl" icon={ArrowUpRight} variant="text">
              View resume
            </DestinationButton>
            <DestinationButton configKey="resumeUrl" icon={Download} variant="text" download>
              Download resume
            </DestinationButton>
          </div>
          <p className="config-hint">Set APK, Play Store and resume URLs in <code>src/config.js</code>.</p>
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer closing" id="contact">
      <div className="wrap footer-main">
        <div className="footer-brand">
          <Logo />
          <p>Local-first notification organization for Android.</p>
        </div>
        <div className="footer-column">
          <span>EXPLORE</span>
          <a href="#features">Features</a>
          <a href="#architecture">Architecture</a>
          <a href="#screenshots">Screen previews</a>
        </div>
        <div className="footer-column">
          <span>PROJECT</span>
          <DestinationButton configKey="githubUrl" icon={Github} variant="text">GitHub repository</DestinationButton>
          <DestinationButton configKey="resumeUrl" icon={ArrowUpRight} variant="text">View resume</DestinationButton>
          <DestinationButton configKey="contactUrl" icon={ArrowUpRight} variant="text">Contact</DestinationButton>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} PRISM. Project showcase.</span>
        <span>Built for Android · Flutter + Kotlin</span>
      </div>
    </footer>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <>
      <SiteHeader
        menuOpen={menuOpen}
        onToggle={() => setMenuOpen((open) => !open)}
        onNavigate={() => setMenuOpen(false)}
      />
      <main id="main-content">
        <HeroSection />
        <FeaturesSection />
        <WorkflowSection />
        <ArchitectureSection />
        <ScreenshotsSection />
        <TechnologySection />
        <AboutDownloadSection />
      </main>
      <SiteFooter />
    </>
  );
}
