import Link from "next/link";
import Reveal from "@/components/Reveal";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import CompanyLogo from "@/components/CompanyLogo";

// A breast cancer awareness ribbon, drawn in the site's own thin-stroke line
// art rather than the yellow-rendering ribbon emoji. Used both small next to
// the BCRF block's label and large as that block's card image: one shape,
// two sizes, so there is nothing to keep in sync between them.
function RibbonIcon({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 28"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 2 C 8 2 6 5 7 8 C 7.6 9.8 9.4 10.6 11 10 L 7 25"
        stroke="var(--bcrf-pink)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 2 C 16 2 18 5 17 8 C 16.4 9.8 14.6 10.6 13 10 L 17 25"
        stroke="var(--bcrf-pink)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Small, quiet stand-in motifs for the four "Things I build myself" blocks
// that don't have a real screenshot or photo yet, in the same thin-stroke
// line art as RibbonIcon above and the rest of the site's decorative SVGs.
// Swap each one out for a real image once Matt supplies it (see the
// .is-placeholder TODO near the build-grid markup below).
// Tripwire: concentric signal arcs with one amber point, the prediction firing.
function SignalIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4.9 19.1a10 10 0 0 1 0-14.2 M7.8 16.2a6 6 0 0 1 0-8.4 M16.2 7.8a6 6 0 0 1 0 8.4 M19.1 4.9a10 10 0 0 1 0 14.2"
        stroke="var(--ink-faint)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="2" fill="var(--alert)" />
    </svg>
  );
}
function InfinityIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 16" fill="none" aria-hidden="true">
      <path
        d="M6.4 3C3.4 3 1.5 5.3 1.5 8s1.9 5 4.9 5c3.4 0 4.7-5 8.2-5s4.9 2.3 4.9 5-1.9 5-4.9 5c-3.4 0-4.7-5-8.2-5"
        stroke="var(--ink-faint)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function SportIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="7" cy="4.5" r="2" stroke="var(--ink-faint)" strokeWidth="1.4" />
      <path
        d="M7 6.5 L7 13 M7 8.5 L4 10.5 M7 8.5 L10 7.5 M7 13 L4 19.5 M7 13 L13 15.5 L16 17"
        stroke="var(--ink-faint)"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="18" r="2.2" fill="var(--ink-faint)" />
    </svg>
  );
}
function TentIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3 20 L12 5 L21 20 M12 5 L12 20 M9.5 20 L12 14.5 L14.5 20"
        stroke="var(--ink-faint)"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function MicrophoneIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="9" y="3" width="6" height="10" rx="3" stroke="var(--ink-faint)" strokeWidth="1.4" />
      <path
        d="M6 11a6 6 0 0 0 12 0 M12 17 L12 21 M8.5 21 L15.5 21"
        stroke="var(--ink-faint)"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export const metadata = {
  title: "Matt Ryan · AI Deployment and Customer Leader, Forward Deployed Engineering, Professional Services, Customer Success",
  description:
    "Matt Ryan builds forward deployed engineering and post-sales teams for enterprise AI adoption. Applied AI leader and VP, Global Solutions at G2.",
  openGraph: {
    title: "Matt Ryan · AI Deployment and Customer Leader, Forward Deployed Engineering, Professional Services, Customer Success",
    description:
      "Matt Ryan builds forward deployed engineering and post-sales teams for enterprise AI adoption. Applied AI leader and VP, Global Solutions at G2.",
  },
  twitter: {
    title: "Matt Ryan · AI Deployment and Customer Leader, Forward Deployed Engineering, Professional Services, Customer Success",
    description:
      "Matt Ryan builds forward deployed engineering and post-sales teams for enterprise AI adoption. Applied AI leader and VP, Global Solutions at G2.",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Matt Ryan",
  jobTitle: "VP, Global Solutions and Customer Success",
  worksFor: {
    "@type": "Organization",
    name: "G2",
  },
  url: "https://mattryan.ai",
  image: "https://mattryan.ai/headshot.png",
  sameAs: [
    "https://www.linkedin.com/in/matthewwryan/",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Indiana State University",
  },
  knowsAbout: [
    "AI adoption",
    "Forward deployed engineering",
    "Customer success",
    "Professional services",
    "Model Context Protocol",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <SiteNav />

      {/* ---------------- HERO ---------------- */}
      <header className="hero profile-hero" id="top">
        <div className="container pf-hero-grid">
          <div>
            <span className="eyebrow">Matt Ryan · Chicago</span>
            <h1 className="display">
              Revenue is an engineering problem. I&apos;ve spent a career
              treating it like{" "}
              <span className="highlight">one</span>.
            </h1>
            <p className="lede hero-lede">
              Former software engineer who builds the teams and systems that
              turn enterprise AI into adopted, renewing revenue.
            </p>
            <div className="hero-actions">
              <Link href="/system" className="btn btn-primary">
                Explore my work
              </Link>
              <a href="mailto:matthew773@gmail.com" className="btn btn-ghost">
                Let&apos;s talk
              </a>
            </div>

            <div className="logo-rail">
              <span className="logo-rail-label">Built at</span>
              <div className="logo-rail-marks">
                {/* Left to right follows the actual career timeline below,
                    oldest to newest, ending with G2 today. */}
                <CompanyLogo name="IBM" slug="ibm" />
                {/* No monochrome Alight logo asset exists yet, so this slot
                    shows the "Alight" text fallback with a caption: Matt ran
                    Alight's Workday HCM practice as a Workday implementation
                    partner, he never worked at Workday itself. */}
                <span className="co-logo co-logo-stack">
                  <span className="co-logo-text">Alight</span>
                  <span className="co-logo-caption">Workday Partner</span>
                </span>
                {/* Salesforce acquired Slack during this era (2020 to 2022 on
                    the career timeline below), so this slot captions the
                    Slack mark instead of showing both logos independently. */}
                <span className="co-logo co-logo-stack">
                  <img src="/logos/slack-mono.svg" alt="Slack" height={26} />
                  <span className="co-logo-caption">Owned by Salesforce</span>
                </span>
                <CompanyLogo name="Upwork" slug="upwork" />
                <CompanyLogo name="G2" slug="g2" />
              </div>
            </div>
          </div>

          <Reveal className="pf-portrait">
            <div className="pf-portrait-frame">
              <img src="/headshot.png" alt="Matt Ryan" />
            </div>
            <div className="pf-portrait-meta">
              <span className="pf-portrait-role">
                VP, Global Solutions &amp; Customer Success
              </span>
              <span className="pf-portrait-org">G2 · 2024 to now</span>
            </div>
          </Reveal>
        </div>
      </header>

      {/* ---------------- 01 ABOUT ---------------- */}
      <section className="section pf-section" id="about">
        <div className="container">
          <Reveal className="sec-head">
            <span className="sec-num">01</span>
            <span className="sec-label">About</span>
          </Reveal>

          <div className="pf-about-grid">
            <Reveal className="pf-about-lead" delay={60}>
              <h2 className="display">
                The most technical voice in the executive room.
              </h2>
            </Reveal>

            <Reveal className="pf-about-body" delay={100}>
              <p>
                I started as a software engineer. I still think like one: how
                software gets built, how it breaks, and what it takes to get
                it adopted inside a large enterprise.
              </p>
              <p>
                At IBM, I led multi-year ERP deployments in regulated
                industries across nearly 40 countries. Sales teams pulled me
                into deals because I could tell a CIO, honestly, what their
                investment would produce.{" "}
                <strong>I was the person who made the quota carrier
                credible.</strong>
              </p>
              <p>
                At Alight, under private equity ownership, I grew a Workday
                practice from a $10M acquisition into a $200M business, and
                ran the full practice for more than a year before leaving.
                The board did not care about effort. It cared whether the
                business was getting more valuable, and I still run every
                decision through retention, margin, and the investor story.
              </p>
              <p>
                At Slack, I built the forward deployed practice from 2 to
                65+ technical architects in 18 months, through the IPO and
                the $27B Salesforce acquisition. Then came Upwork and G2,
                where everything converged: one operating model with AI
                running across the customer lifecycle.
              </p>
              <div className="about-links">
                <a href="https://www.linkedin.com/in/matthewwryan/" target="_blank" rel="noopener noreferrer">
                  LinkedIn ↗
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- 02 LESSONS EARNED ---------------- */}
      <section className="section pf-section is-raised" id="lessons">
        <div className="container">
          <Reveal className="sec-head">
            <span className="sec-num">02</span>
            <span className="sec-label">Lessons earned</span>
          </Reveal>

          <Reveal delay={60}>
            <h2 className="display pf-sec-title">
              I treat every error as a blueprint.
            </h2>
          </Reveal>

          <div className="lesson-grid">
            <Reveal className="lesson-story" delay={80}>
              <p>
                Early in my career, one misplaced semicolon cut a DELETE
                statement off before its WHERE clause. Instead of two rows, it
                wiped more than 400,000 production employment records. We
                recovered everything. Then my manager pulled me aside.
              </p>
              <p>
                Since then, I design organizations to engineer mistakes out,
                not just fix them.
              </p>
            </Reveal>

            <Reveal className="lesson-quote" delay={120}>
              <svg className="lesson-quote-mark" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                <circle cx="20" cy="20" r="18" stroke="var(--alert)" strokeWidth="0.75" strokeOpacity="0.25" strokeDasharray="4 3"/>
                <circle cx="20" cy="20" r="11" stroke="var(--alert)" strokeWidth="1" strokeOpacity="0.5"/>
                <circle cx="20" cy="20" r="4" fill="var(--alert)"/>
              </svg>
              <blockquote>
                You won&apos;t be remembered for the mistakes you make, only
                for the ones you make twice.
              </blockquote>
              <cite>My manager, roughly 400,000 records later</cite>
            </Reveal>
          </div>

          <div className="principles">
            {[
              {
                name: "Resilience",
                body: "Systems that hold under real load, with failure modes designed for in advance.",
              },
              {
                name: "Repeatability",
                body: "Delivery that works no matter who is in the room.",
              },
              {
                name: "Accountability",
                body: "Named owners, measured outcomes, and postmortems that change the design.",
              },
            ].map(({ name, body }) => (
              <Reveal key={name} className="principle" delay={140}>
                <span className="principle-name">{name}</span>
                <p>{body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- 03 EXPERTISE ---------------- */}
      <section className="section pf-section" id="expertise">
        <div className="container">
          <Reveal className="sec-head">
            <span className="sec-num">03</span>
            <span className="sec-label">Expertise</span>
          </Reveal>

          <Reveal delay={60}>
            <h2 className="display pf-sec-title">
              What teams bring me in to solve.
            </h2>
          </Reveal>

          <div className="exp-grid">
            {[
              {
                n: "01",
                title: "Forward deployed engineering and services",
                body: "Technical teams that work beside customers and turn what recurs into product. Built at Slack and G2.",
              },
              {
                n: "02",
                title: "AI across the customer lifecycle",
                body: "Prediction, agents, and the data underneath them, running from onboarding to renewal. At G2, this took retention from 49% to 80%.",
              },
              {
                n: "03",
                title: "Post-sales architecture",
                body: "Onboarding, retention, and expansion designed so revenue compounds.",
              },
              {
                n: "04",
                title: "Technical pre-sales",
                body: "Honest answers to what an investment will produce, so delivery never inherits a promise it cannot keep.",
              },
            ].map(({ n, title, body }) => (
              <Reveal key={n} className="exp-card" delay={80}>
                <span className="exp-num">{n}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- 04 SELECTED WORK ---------------- */}
      <section className="section pf-section is-raised" id="work">
        <div className="container">
          <Reveal className="sec-head">
            <span className="sec-num">04</span>
            <span className="sec-label">Selected work</span>
          </Reveal>

          <Reveal delay={60}>
            <h2 className="display pf-sec-title">
              Built, shipped, and measured.
            </h2>
          </Reveal>

          {/* featured: the operating system */}
          <Reveal delay={80}>
            <Link href="/system" className="work-feature">
              <div className="work-feature-body">
                <span className="work-tag">G2 · 2024 to now</span>
                <h3 className="display">The AI GTM Operating System</h3>
                <p>
                  A predictive system for go-to-market that took retention
                  from 49% to 80%: the Pulse Score, a 30-day activation
                  model, and 14 production agents in a governed AI
                  operating system. Documented end to end.
                </p>
                <div className="work-feature-stats">
                  <span><strong>49% to 80%</strong> retention</span>
                  <span><strong>60%</strong> support cost cut</span>
                  <span><strong>90-180d</strong> risk lead time</span>
                </div>
                <span className="work-feature-cta">
                  Read the full system →
                </span>
              </div>
              <div className="work-feature-visual" aria-hidden="true">
                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="100" cy="100" r="86" stroke="var(--signal)" strokeWidth="0.75" fill="none" strokeOpacity="0.14" strokeDasharray="5 4"/>
                  <circle cx="100" cy="100" r="62" stroke="var(--signal)" strokeWidth="1" fill="none" strokeOpacity="0.3"/>
                  <circle cx="100" cy="100" r="34" stroke="var(--signal)" strokeWidth="1.25" fill="none" strokeOpacity="0.55"/>
                  <circle cx="100" cy="100" r="10" fill="var(--signal)" fillOpacity="0.9"/>
                  <circle cx="100" cy="38" r="4.5" fill="var(--signal)"/>
                  <circle cx="162" cy="100" r="4.5" fill="var(--signal)"/>
                  <circle cx="100" cy="162" r="4.5" fill="var(--signal)"/>
                  <circle cx="38" cy="100" r="4.5" fill="var(--signal)"/>
                  <circle cx="145" cy="55" r="5.5" fill="var(--alert)"/>
                </svg>
              </div>
            </Link>
          </Reveal>

          <div className="work-grid">
            {[
              {
                tag: "G2 · 2024 to now",
                title: "Professional services from inception",
                body: "I arrived to no implementation function and retention at 49%. I built the services business, pricing, and a delivery model across three regions.",
              },
              {
                tag: "Slack / Salesforce · 2020 to 2022",
                title: "The forward deployed practice, $100K to $11M",
                body: "Grew a pilot into an $11M annual business, 2 to 65+ forward deployed architects in 18 months, across three continents. At Rivian, every vehicle on the production line had its own Slack channel wired to real-time alerts.",
              },
              {
                tag: "Alight / Strada · 2012 to 2020",
                title: "Workday practice, $10M to $200M",
                body: "Built the delivery framework and go-to-market from a 60-person acquisition, and ran the full practice solo for the final year. Clients included UPS, Goldman Sachs, and Home Depot.",
              },
              {
                tag: "G2 · 2025",
                title: "Repositioning G2 for the agent economy",
                body: "Co-launched G2's commercial MCP strategy, opening G2's data to AI agents as buyers. Now live in Claude, ChatGPT, and Microsoft Copilot.",
                link: { href: "https://ai.g2.com", label: "ai.g2.com" },
              },
            ].map(({ tag, title, body, link }) => (
              <Reveal key={title} className="work-card" delay={100}>
                <span className="work-tag">{tag}</span>
                <h3>{title}</h3>
                <p>{body}</p>
                {link && (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="work-card-link"
                  >
                    {link.label} ↗
                  </a>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- 05 THINGS I BUILD MYSELF ---------------- */}
      <section className="section pf-section" id="build">
        <div className="container">
          <Reveal className="sec-head">
            <span className="sec-num">05</span>
            <span className="sec-label">Things I build myself</span>
          </Reveal>

          <Reveal delay={60}>
            <h2 className="display pf-sec-title">
              Things I build myself.
            </h2>
            <p className="lede" style={{ marginTop: 0, marginBottom: 40 }}>
              I lead teams that build with AI, and I build with it myself,
              for my family and my community.
            </p>
          </Reveal>

          <div className="build-grid">
            {[
              {
                tag: "Builder contest",
                title: "Tripwire",
                body: "Tripwire catches the moment an account becomes buyable: a new executive, fresh funding, a hiring spike, or a champion who just changed jobs. I built it for ZoomInfo's GTM.AI Builder Contest in December 2026, fusing ZoomInfo intent, scoops, funding, hiring, and contact data with G2 reviews, a calendar, and a live map. It's prediction applied to pipeline, so teams act before a competitor does.",
                link: { href: "https://tripwire-peach.vercel.app", label: "See Tripwire (access on request)" },
                imageAlt: "Signal arcs with one highlighted point, standing in for Tripwire until a real product screenshot is ready.",
                Icon: SignalIcon,
              },
              {
                tag: "Personal project",
                title: "Infiniti",
                body: "Infiniti preserves a person's stories, voice, and values so the people they love can keep hearing from them. A Life Chronicler captures memories through daily prompts, and a Legacy Keeper lets family talk with what was captured, with the person deciding what's kept and who can hear it. I'm building it for my son as a full stack prototype with integrations into headless AI sites.",
                imageAlt: "Infinity symbol, standing in for Infiniti until a real product screenshot is ready.",
                Icon: InfinityIcon,
              },
              {
                tag: "Personal project",
                title: "Youthy",
                body: "Youthy is a single portal for youth sports news, programs, and camp enrollment, built because registration deadlines are scattered across dozens of sites. It aggregates those sources and pushes due dates to the parent signing up, so a missed date never turns into a waitlist or a lost season. It's a full stack platform I'm trialing locally with families.",
                imageAlt: "A child playing a sport, standing in for Youthy until a real product screenshot is ready.",
                Icon: SportIcon,
              },
              {
                tag: "Community",
                title: "Pack 5 Wilmette",
                body: "Pack 5 runs on a fully autonomous system I built to manage its events, website, and fundraising. Leaders create an event once and agents handle the announcements, RSVPs, reminders, and site updates, so knowledge stays with the pack even as families age out. Volunteers get their time back to spend with the kids.",
                link: { href: "https://www.pack5wilmette.org", label: "pack5wilmette.org" },
                imageAlt: "A camping tent, standing in for Pack 5 Wilmette until a real site screenshot is ready.",
                Icon: TentIcon,
              },
              {
                tag: "Civic advisory",
                title: "AI for local government",
                body: "I serve as the AI expert advising the Village of Wilmette on where AI can improve local government. The work spans agentic workflows, permit approvals, and financial and treasury management, all designed for faster resident service with humans approving every decision that matters. Small staffs, public money, and high trust make it the best test of responsible AI.",
                imageAlt: "A microphone and stand, standing in for public meetings until a real photo of Wilmette Village Hall is ready.",
                Icon: MicrophoneIcon,
              },
              {
                tag: "Volunteer advisory",
                tagIcon: true,
                title: "Breast Cancer Research Foundation",
                body: "I volunteer as an AI advisor to BCRF, helping improve the payment tools behind donations so more of every gift reaches research. It's the same work I do every day, applied to a mission I care about for the women in my family who have been affected by breast cancer.",
                link: { href: "https://www.bcrf.org", label: "bcrf.org" },
                imageAlt: "Pink ribbon symbol for breast cancer research.",
                Icon: RibbonIcon,
              },
            ].map(({ tag, tagIcon, title, body, link, imageAlt, Icon }, i) => (
              <Reveal key={title} className="build-card" delay={80 + i * 40}>
                <div className="build-card-image is-icon" role="img" aria-label={imageAlt}>
                  <Icon size={56} />
                </div>
                <div className="build-card-body">
                  <span className="build-tag">
                    {tagIcon && <RibbonIcon size={13} />}
                    {tag}
                  </span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                  {link && (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="work-card-link"
                    >
                      {link.label} ↗
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
          {/* TODO(Matt): each .build-card-image.is-icon is a small stand-in
              motif (SignalIcon, InfinityIcon, SportIcon, TentIcon, MicrophoneIcon, all
              defined near the top of this file), not a real photo. Swap each
              one for a real <img loading="lazy" width={...} height={...}
              src="/....webp"> using the imageAlt text already wired up as
              the alt attribute once Matt supplies the image. The Breast
              Cancer Research Foundation block's RibbonIcon is the one
              exception meant to stay: it's a real built asset, not a
              placeholder. */}
        </div>
      </section>

      {/* ---------------- 06 CAREER ---------------- */}
      <section className="section pf-section" id="career">
        <div className="container">
          <Reveal className="sec-head">
            <span className="sec-num">06</span>
            <span className="sec-label">Career</span>
          </Reveal>

          <Reveal delay={60}>
            <h2 className="display pf-sec-title">
              Engineer to operator to executive.
            </h2>
          </Reveal>

          <Reveal delay={80}>
            <div className="timeline">
              {[
                {
                  when: "2024 to NOW",
                  who: "G2 · VP, Global Solutions & Customer Success",
                  what: "Architected the AI GTM Operating System; built professional services from inception across three regions; co-launched G2's commercial MCP strategy, now live in Claude, ChatGPT, and Microsoft Copilot. Retention rose from 49% to 80%.",
                  logoSlug: "g2",
                  logoName: "G2",
                },
                {
                  when: "2022 to 2024",
                  who: "Upwork · VP, Enterprise Solutions",
                  what: "Built the enterprise solutions and post-sales model and contributed to 37% enterprise growth.",
                  logoSlug: "upwork",
                  logoName: "Upwork",
                },
                {
                  when: "2020 to 2022",
                  who: "Slack (Salesforce) · Professional Services Leader",
                  what: "Built customer delivery, customer experience, and grew the forward deployed practice from 2 to 65+ architects in 18 months. Through the IPO and the $27B Salesforce acquisition. Named Slack Leader of the Year, 2022.",
                  logoSlug: "slack",
                  logoName: "Slack",
                },
                {
                  when: "2012 to 2020",
                  who: "Alight / Strada · VP, Professional Services",
                  what: "Grew a Workday HCM practice from a $10M acquisition with 60 consultants into a $200M business, through an Aon spin-off and Blackstone acquisition, running the full practice solo for the final year.",
                  logoName: "Alight",
                },
                {
                  when: "2007 to 2012",
                  who: "IBM · Managing Consultant, Global Business Services",
                  what: "Multi-year ERP and service model deployments for financial services, utilities, and heavily regulated industries. Lived in India over a year, built delivery teams in Poland and the Philippines, worked in nearly 40 countries.",
                  logoSlug: "ibm",
                  logoName: "IBM",
                },
                {
                  when: "2000 to 2007",
                  who: "Baxter International · Software Engineer to Technology Project Manager",
                  what: "Built enterprise HR and finance tools in Java and PeopleSoft. Technical lead on a PeopleSoft rollout across 55 countries.",
                  logoName: "Baxter",
                },
              ].map(({ when, who, what, logoSlug, logoName }) => (
                <div key={when} className="tl-row">
                  <div className="tl-visual is-logo">
                    <CompanyLogo name={logoName} slug={logoSlug} />
                  </div>
                  <span className="tl-when">{when}</span>
                  <span className="tl-what">
                    <strong>{who}</strong>
                    <span>{what}</span>
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- CONTACT ---------------- */}
      <section className="section pf-section contact" id="contact">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Let&apos;s build it</span>
            <h2 className="display" style={{ marginTop: 18 }}>
              Let&apos;s talk about AI in the enterprise.
            </h2>
            <p className="lede">
              I speak and write about what it actually takes to get AI
              adopted inside complex organizations.
            </p>
            <div className="contact-actions">
              <a href="mailto:matthew773@gmail.com" className="btn btn-primary">
                Book a talk
              </a>
              <a
                href="https://www.linkedin.com/in/matthewwryan/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                Connect on LinkedIn
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
