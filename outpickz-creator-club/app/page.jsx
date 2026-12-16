"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import {
  ArrowRight,
  ChevronRight,
  FilePenLine,
  UsersRound,
  Gift,
  CirclePlay,
  ChartNoAxesCombined,
  Megaphone,
  Handshake,
  Star,
  Check,
  Mail,
  Menu,
  X,
  Instagram,
  Facebook,
  Youtube,
  Video,
  ExternalLink,
  Sparkles,
  CookingPot,
  Headphones,
  ShoppingBag,
  PackageOpen,
  MessageSquareText,
  Clapperboard,
  ChevronDown,
} from "lucide-react";

// HOW IT WORKS

const steps = [
  {
    Icon: FilePenLine,
    title: "Apply to Join",
    description: "Fill out a simple application form.",
  },
  {
    Icon: UsersRound,
    title: "Profile Review",
    description: "Our team reviews your profile and content.",
  },
  {
    Icon: Gift,
    title: "Receive Products",
    description: "If selected, you'll receive products from Outpickz.",
  },
  {
    Icon: CirclePlay,
    title: "Create & Share",
    description: "Create content on your social platforms.",
  },
  {
    Icon: ChartNoAxesCombined,
    title: "Grow Together",
    description: "Build your audience and unlock future paid collaborations.",
  },
];

// BENEFITS

const benefits = [
  {
    Icon: Gift,
    text: "Free products for content creation",
  },
  {
    Icon: Megaphone,
    text: "Exposure through Outpickz platform",
  },
  {
    Icon: Handshake,
    text: "Opportunity for long-term partnerships",
  },
  {
    Icon: Star,
    text: "Chance to get paid collaborations in future",
  },
];

// CONTENT CATEGORIES

const categories = [
  {
    Icon: Sparkles,
    title: "Beauty & Lifestyle",
  },
  {
    Icon: CookingPot,
    title: "Home & Kitchen",
  },
  {
    Icon: Headphones,
    title: "Tech & Gadgets",
  },
  {
    Icon: ShoppingBag,
    title: "Everyday Essentials",
  },
];

// WHAT WE EXPECT

const expectations = [
  "Creative and engaging content",
  "Timely delivery of posts/reels",
  "Authentic reviews and presentation",
  "Willingness to collaborate on a barter basis",
];

// CONTENT FORMATS

const contentFormats = [
  {
    Icon: PackageOpen,
    title: "Unboxing Videos",
    description:
      "Share first impressions and highlight the product experience.",
  },
  {
    Icon: MessageSquareText,
    title: "Product Reviews",
    description:
      "Give your audience an authentic look at how products work for you.",
  },
  {
    Icon: Clapperboard,
    title: "Lifestyle Reels & Posts",
    description: "Show how products fit naturally into your everyday life.",
  },
];

// FAQ

const faqs = [
  [
    "How do I join the Creator Club?",
    "Use the Apply Now button to tell us about yourself and your content. Our team will review your profile and contact you if you are selected.",
  ],
  [
    "Is there a minimum follower requirement?",
    "Influencers, students, small creators, and anyone passionate about creating engaging content are welcome to apply. Our team reviews your profile and content.",
  ],
  [
    "How does a barter collaboration work?",
    "Creators receive selected products from Outpickz in exchange for content such as reels, posts and reviews.",
  ],
  [
    "Can I choose the products I receive?",
    "Product availability and selection will be discussed with the team as part of your collaboration.",
  ],
  [
    "Are paid collaborations available?",
    "The Creator Club is a barter-based program with opportunities for potential future paid collaborations. Paid work is not guaranteed.",
  ],
  [
    "When will I hear back after applying?",
    "Our team will review your profile and contact you if you are selected for collaboration.",
  ],
];

// FOOTER LINKS

const footerGroups = [
  {
    heading: "Important Links",
    links: [
      ["About us", "/about-us"],
      ["Track your shipment", "/track-order"],
      ["Cart", "/cart"],
      ["Blogs", "/blogs"],
      ["Dropshipping", "/dropshipping"],
    ],
  },
  {
    heading: "Help & Support",
    links: [
      ["Return and Exchange Policy", "/return-policy"],
      ["Privacy Policy", "/privacy-policy"],
      ["Terms and Conditions", "/terms-and-conditions"],
      ["Shipping and Delivery", "/shipping-policy"],
      ["Support", "/support"],
    ],
  },
];

// CONFIGURATION

const storeUrl = (process.env.NEXT_PUBLIC_STORE_URL || "").replace(/\/$/, "");

const applicationUrl = process.env.NEXT_PUBLIC_APPLICATION_URL;

const email = "contactoutpickz@gmail.com";

const socials = [
  {
    Icon: Facebook,
    name: "Facebook",
    url: process.env.NEXT_PUBLIC_FACEBOOK_URL,
  },
  {
    Icon: Instagram,
    name: "Instagram",
    url: process.env.NEXT_PUBLIC_INSTAGRAM_URL,
  },
  {
    Icon: Youtube,
    name: "YouTube",
    url: process.env.NEXT_PUBLIC_YOUTUBE_URL,
  },
];

// LOGO COMPONENT

function Logo() {
  return (
    <a
      className="brand"
      href={storeUrl || "#overview"}
      aria-label="Outpickz home"
    >
      <Image
        src="/images/logo.webp"
        width={172}
        height={54}
        alt="OUTPICKZ"
        priority
      />
    </a>
  );
}

// SECTION HEADING COMPONENT

function SectionHeading({ children, id }) {
  return (
    <div className="section-heading">
      <span aria-hidden="true" />

      <h2 id={id}>{children}</h2>

      <span aria-hidden="true" />
    </div>
  );
}

// MAIN PAGE

export default function CreatorClub() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const [active, setActive] = useState("overview");

  const [draftOpened, setDraftOpened] = useState(false);

  const application = useRef(null);

  // ACTIVE NAVIGATION

  useEffect(() => {
    const ids = ["overview", "about", "benefits", "faq"];

    const onScroll = () => {
      const current = [...ids]
        .reverse()
        .find(
          (id) =>
            document.getElementById(id)?.getBoundingClientRect().top <= 150,
        );

      setActive(current || "overview");
    };

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // OPEN APPLICATION FORM

  function openApplication() {
    setMobileOpen(false);

    if (applicationUrl) {
      window.location.assign(applicationUrl);
      return;
    }

    setDraftOpened(false);

    application.current?.showModal();
  }

  // APPLICATION FORM SUBMIT

  function submitApplication(event) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const body = [
      "Hello Outpickz team,",
      "",
      "I would like to apply for the Creator Club.",
      "",
      "Name: " + data.get("name"),
      "Email: " + data.get("email"),
      "Platform: " + data.get("platform"),
      "Profile URL: " + data.get("profile"),
      "About me: " + data.get("message"),
    ].join("\n");

    window.location.href =
      "mailto:" +
      email +
      "?subject=" +
      encodeURIComponent("Creator Club application") +
      "&body=" +
      encodeURIComponent(body);

    setDraftOpened(true);
  }

  return (
    <>
      {/* ================= NAVBAR ================= */}

      <header className="site-header">
        <div className="nav-container">
          <Logo />

          <button
            className="menu-toggle"
            type="button"
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            aria-controls="main-nav"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>

          <nav
            id="main-nav"
            aria-label="Main navigation"
            className={mobileOpen ? "navigation is-open" : "navigation"}
          >
            {[
              ["overview", "Overview"],
              ["about", "About the Club"],
              ["benefits", "Benefits"],
              ["faq", "FAQs"],
            ].map(([id, label]) => (
              <a
                href={"#" + id}
                key={id}
                className={active === id ? "nav-link active" : "nav-link"}
                onClick={() => {
                  setActive(id);
                  setMobileOpen(false);
                }}
              >
                {label}
              </a>
            ))}

            <button
              className="button primary mobile-apply"
              onClick={openApplication}
            >
              Apply Now <ArrowRight size={17} />
            </button>
          </nav>

          <button
            className="button primary header-apply"
            onClick={openApplication}
          >
            Apply Now <ArrowRight size={17} />
          </button>
        </div>
      </header>

      <main id="overview">
        {/* ================= HERO BANNER ================= */}

        <section className="hero" aria-labelledby="hero-heading">
          <div className="hero-photo">
            <Image
              src="/images/creator-desk.webp"
              alt="A bright creator studio with ring light, laptop and blush pink headphones"
              fill
              priority
              sizes="(max-width: 820px) 100vw, 57vw"
            />
          </div>

          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">The OUTPICKZ Creator Club</p>

              <h1 id="hero-heading">
                Create, Collaborate,
                <br className="desktop-break" />
                Grow with Outpickz.
              </h1>

              <p className="hero-description">
                Join the Outpickz Creator Club and turn your creativity into
                exciting brand collaborations.
              </p>

              <div className="hero-actions">
                <button className="button primary" onClick={openApplication}>
                  Join the Creator Club
                  <ArrowRight size={18} />
                </button>

                <a className="button secondary" href="#about">
                  Learn More
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="page-container">
          {/* ================= ABOUT CLUB ================= */}

          <section
            id="about"
            className="about-panel"
            aria-labelledby="about-heading"
          >
            <h2 id="about-heading">
              What is Outpickz
              <br />
              Creator Club?
            </h2>

            <div className="about-divider" />

            <p>
              It's a collaboration program where creators receive products from
              Outpickz in exchange for content like reels, posts, and reviews.
              It’s a great opportunity to build your portfolio while working
              with a growing brand.
            </p>

            <div className="about-decoration" aria-hidden="true">
              <Video strokeWidth={1.25} />
            </div>
          </section>

          {/* ================= HOW IT WORKS ================= */}

          <section
            className="process section-space"
            id="how-it-works"
            aria-labelledby="process-heading"
          >
            <SectionHeading id="process-heading">How It Works</SectionHeading>

            <ol className="steps">
              {steps.map(({ Icon, title, description }, index) => (
                <li className="step" key={title}>
                  <div className="step-icon">
                    <Icon size={39} strokeWidth={1.55} aria-hidden="true" />
                  </div>

                  {index < steps.length - 1 && (
                    <ArrowRight
                      className="step-arrow"
                      size={18}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  )}

                  <h3>{title}</h3>

                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* ================= BENEFITS ================= */}

          <section
            id="benefits"
            className="benefits section-space"
            aria-labelledby="benefits-heading"
          >
            <SectionHeading id="benefits-heading">What You Get</SectionHeading>

            <div className="benefits-grid">
              {benefits.map(({ Icon, text }) => (
                <article className="benefit-card" key={text}>
                  <Icon size={44} strokeWidth={1.45} aria-hidden="true" />

                  <p>{text}</p>
                </article>
              ))}
            </div>
          </section>

          {/* ================= CONTENT CATEGORIES ================= */}

          <section
            id="categories"
            className="extra-section section-space"
            aria-labelledby="categories-heading"
          >
            <SectionHeading id="categories-heading">
              Create What You Love
            </SectionHeading>

            <p className="section-description">
              Explore exciting product categories and create content that
              reflects your unique style.
            </p>

            <div className="category-grid">
              {categories.map(({ Icon, title }) => (
                <article className="category-card" key={title}>
                  <div className="extra-icon">
                    <Icon size={30} strokeWidth={1.5} aria-hidden="true" />
                  </div>

                  <h3>{title}</h3>
                </article>
              ))}
            </div>
          </section>

          {/* ================= WHO CAN JOIN ================= */}

          <section className="who-section" aria-labelledby="who-heading">
            <div className="who-photo">
              <Image
                src="/images/creator-camera.webp"
                alt="Camera mounted on a tripod in a bright creator studio"
                fill
                sizes="(max-width: 820px) 100vw, 43vw"
              />
            </div>

            <div className="who-copy">
              <h2 id="who-heading">Who Can Join?</h2>

              <p>
                Anyone who creates content — influencers, students, small
                creators, or anyone passionate about content creation. If you
                can create engaging content, you can be part of Outpickz Creator
                Club.
              </p>
            </div>
          </section>

          {/* ================= WHAT WE EXPECT ================= */}

          <section
            className="expect-section section-space"
            aria-labelledby="expect-heading"
          >
            <SectionHeading id="expect-heading">What We Expect</SectionHeading>

            <div className="expect-content">
              <ul>
                {expectations.map((item) => (
                  <li key={item}>
                    <span className="check">
                      <Check size={20} strokeWidth={2.4} aria-hidden="true" />
                    </span>

                    {item}
                  </li>
                ))}
              </ul>

              <div className="plant-image" aria-hidden="true">
                <Image
                  src="/images/creator-plant.webp"
                  alt=""
                  fill
                  sizes="30vw"
                />
              </div>
            </div>
          </section>

          {/* ================= CONTENT FORMATS ================= */}

          <section
            id="content-formats"
            className="extra-section section-space"
            aria-labelledby="formats-heading"
          >
            <SectionHeading id="formats-heading">
              Content Formats We Love
            </SectionHeading>

            <div className="format-grid">
              {contentFormats.map(({ Icon, title, description }) => (
                <article className="format-card" key={title}>
                  <div className="extra-icon">
                    <Icon size={29} strokeWidth={1.5} aria-hidden="true" />
                  </div>

                  <h3>{title}</h3>

                  <p>{description}</p>
                </article>
              ))}
            </div>
          </section>

          {/* ================= FAQ SECTION ================= */}

          <section
            id="faq"
            className="extra-section faq-section section-space"
            aria-labelledby="faq-heading"
          >
            <SectionHeading id="faq-heading">
              Frequently Asked Questions
            </SectionHeading>

            <div className="faq-accordion">
              {faqs.map(([question, answer]) => (
                <details className="faq-item" key={question}>
                  <summary>
                    <span>{question}</span>

                    <ChevronDown
                      size={18}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </summary>

                  <p>{answer}</p>
                </details>
              ))}
            </div>

            <p className="faq-contact">
              Still have a question?{" "}
              <a href={"mailto:" + email}>Contact our team</a>
            </p>
          </section>

          {/* ================= HOW TO APPLY ================= */}

          <section
            id="apply"
            className="apply-panel"
            aria-labelledby="apply-heading"
          >
            <div>
              <h2 id="apply-heading">How to Apply</h2>

              <p>
                Click Apply Now to fill out the application form. Our team will
                review your profile and contact you if you're selected for
                collaboration.
              </p>
            </div>

            <button className="button primary" onClick={openApplication}>
              Apply Now <ArrowRight size={19} />
            </button>
          </section>
        </div>
      </main>

      {/* ================= FOOTER ================= */}

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <Logo />

            <p>Build your business. We'll handle the rest.</p>

            <div className="socials">
              {socials.map(({ Icon, name, url }) =>
                url ? (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={name}
                  >
                    <Icon size={20} />
                  </a>
                ) : (
                  <span
                    key={name}
                    title={name + " — link not configured"}
                    aria-label={name}
                  >
                    <Icon size={20} />
                  </span>
                ),
              )}
            </div>
          </div>

          {footerGroups.map((group) => (
            <div className="footer-group" key={group.heading}>
              <h3>{group.heading}</h3>

              <ul>
                {group.links.map(([label, route]) => (
                  <li key={label}>
                    <a href={storeUrl + route}>
                      <ChevronRight size={14} />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="footer-contact">
            <h3>Contact Us</h3>

            <a href={"mailto:" + email}>
              <Mail size={18} />
              {email}
            </a>
          </div>
        </div>

        <div className="copyright">
          Copyright © {new Date().getFullYear()} OUTPICKZ PRIVATE LIMITED. All
          Rights Reserved
        </div>
      </footer>

      {/* ================= APPLICATION MODAL ================= */}

      <dialog
        className="modal"
        ref={application}
        aria-labelledby="application-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            application.current.close();
          }
        }}
      >
        <div className="modal-content">
          <button
            className="close-modal"
            onClick={() => application.current.close()}
            aria-label="Close application"
          >
            <X size={22} />
          </button>

          <h2 id="application-title">Join the Creator Club</h2>

          <p>Tell us a little about yourself and your content.</p>

          <form onSubmit={submitApplication} className="application-form">
            <label>
              Full name
              <input
                name="name"
                autoComplete="name"
                required
                placeholder="Your name"
              />
            </label>

            <label>
              Email address
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@example.com"
              />
            </label>

            <label>
              Content platform
              <select name="platform" required defaultValue="">
                <option disabled value="">
                  Choose a platform
                </option>

                <option>Instagram</option>
                <option>YouTube</option>
                <option>Facebook</option>
                <option>Other</option>
              </select>
            </label>

            <label>
              Social profile URL
              <input
                type="url"
                name="profile"
                required
                placeholder="https://..."
              />
            </label>

            <label>
              About your content
              <textarea
                name="message"
                rows="3"
                placeholder="Tell us about your content and audience"
              />
            </label>

            <p className="form-note">
              This opens a draft in your email app. Review and send it yourself
              to submit the application.
            </p>

            <button type="submit" className="button primary">
              Open email draft
              <ExternalLink size={16} />
            </button>

            {draftOpened && (
              <p className="form-note" role="status">
                If your email app opened, please review the draft and send it.
                You can also contact {email} directly.
              </p>
            )}
          </form>
        </div>
      </dialog>
    </>
  );
}
