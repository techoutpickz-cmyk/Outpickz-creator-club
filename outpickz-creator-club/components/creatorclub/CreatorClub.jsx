"use client";

import Image from "next/image";
import CreatorClubForm from "./CreatorClubForm";
import { useEffect, useRef, useState } from "react";
import useScrollReveal from "./useScrollReveal";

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
    title: "Beauty & Lifestyle",
    image: "/images/category-beauty.webp",
    alt: "Blush cosmetics and skincare products on an ivory surface",
  },
  {
    title: "Home & Kitchen",
    image: "/images/category-kitchen.webp",
    alt: "Cream cookware, ceramic mug and wooden kitchen utensils",
  },
  {
    title: "Tech & Gadgets",
    image: "/images/category-tech.webp",
    alt: "Neutral wireless headphones, earbuds, smartwatch and power bank",
  },
  {
    title: "Everyday Essentials",
    image: "/images/category-essentials.webp",
    alt: "Rose tote bag, reusable bottle, notebook and umbrella",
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

// FOOTER LINKS

const footerGroups = [
  {
    heading: "Important Links",
    links: [
      ["About Us", "https://outpickz.com/about-us"],
      ["Track Your Shipment", "https://outpickz.com/track"],
    ],
  },
];
// CONFIGURATION

const storeUrl = (process.env.NEXT_PUBLIC_STORE_URL || "").replace(/\/$/, "");

const email = "contactoutpickz@gmail.com";

const socials = [
  {
    Icon: Facebook,
    name: "Facebook",
    url: "https://www.facebook.com/outpickz/?rdid=mWgRvvfrVSsA0Jkm",
  },
  {
    Icon: Instagram,
    name: "Instagram",
    url: "https://www.instagram.com/outpickz?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw%3D%3D",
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
    <div className="section-heading" data-cc-reveal="heading">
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

  const [showModal, setShowModal] = useState(false);

  const mainRef = useRef(null);
  useScrollReveal(mainRef);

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
    setShowModal(true);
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

      <main id="overview" ref={mainRef}>
        {/* ================= HERO BANNER ================= */}

        <section className="hero" aria-labelledby="hero-heading">
          <div className="hero-photo">
            <Image
              src="/images/creator-hero-banner.webp"
              alt="A blush pink creator studio with podcast microphone, camera, headphones and laptop"
              fill
              priority
              sizes="100vw"
            />
          </div>

          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">The OUTPICKZ Creator Club</p>

              <h1 id="hero-heading">
                Create, Collaborate,
                <br className="desktop-break" />
                Grow with <span className="hero-brand-name">Outpickz.</span>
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
            <h2 id="about-heading" data-cc-reveal="about">
              What is Outpickz
              <br />
              Creator Club?
            </h2>

            <div className="about-divider" />

            <p data-cc-reveal="about">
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
            className="cc-journey section-space"
            id="how-it-works"
            aria-labelledby="process-heading"
          >
            <div className="cc-journey-heading" data-cc-reveal="heading">
              <h2 id="process-heading">
                How It
                <br className="cc-journey-break" /> Works
              </h2>
            </div>

            <ol className="cc-journey-steps">
              {steps.map(({ Icon, title, description }, index) => (
                <li className="cc-journey-step" key={title} data-cc-reveal="step">
                  <span className="cc-journey-icon" aria-hidden="true">
                    <Icon size={34} strokeWidth={1.65} />
                  </span>
                  <div className="cc-journey-copy">
                    <h3>
                      <span className="cc-journey-number" aria-hidden="true">
                        {index + 1}.
                      </span>{" "}
                      {title}
                    </h3>
                    <p>{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* ================= BENEFITS ================= */}

          <section
            id="benefits"
            className="cc-rewards section-space"
            aria-labelledby="benefits-heading"
          >
            <h2 id="benefits-heading" data-cc-reveal="heading">What You Get</h2>

            <div className="cc-rewards-feature">
              <div className="cc-rewards-photo" aria-hidden="true">
                <Image
                  src="/images/creator-gift-banner.webp"
                  alt=""
                  fill
                  sizes="(max-width: 820px) 90vw, 92vw"
                />
              </div>
              <div className="cc-rewards-feature-copy" data-cc-reveal="benefit">
                <h3>{benefits[0].text}</h3>
              </div>
            </div>

            <div className="cc-rewards-grid">
              {benefits.slice(1).map(({ Icon, text }) => (
                <article className="cc-rewards-card" key={text} data-cc-reveal="benefit">
                  <Icon size={42} strokeWidth={1.55} aria-hidden="true" />
                  <h3>{text}</h3>
                </article>
              ))}
            </div>
          </section>

          {/* ================= CONTENT CATEGORIES ================= */}

          <section
            id="categories"
            className="cc-categories section-space"
            aria-labelledby="categories-heading"
          >
            <div className="cc-categories-heading">
              <h2 id="categories-heading" data-cc-reveal="category-heading">
                Create What You <span>Love</span>
              </h2>
              <p data-cc-reveal="category-heading">
                Explore exciting product categories and create content that
                reflects your unique style.
              </p>
            </div>

            <div className="cc-categories-grid">
              {categories.map(({ title, image, alt }) => (
                <article className="cc-category" key={title}>
                  <div className="cc-category-photo">
                    <Image
                      src={image}
                      alt={alt}
                      fill
                      sizes="(max-width: 820px) 46vw, 23vw"
                    />
                  </div>
                  <h3 data-cc-reveal="category">{title}</h3>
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
              <h2 id="who-heading" data-cc-reveal="who">Who Can Join?</h2>

              <p data-cc-reveal="who">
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
                  <li key={item} data-cc-reveal="expectation">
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
                <article className="format-card" key={title} data-cc-reveal="format">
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
                <details className="faq-item" key={question} data-cc-reveal="faq">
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

            <p className="faq-contact" data-cc-reveal="faq">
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
              <h2 id="apply-heading" data-cc-reveal="apply">How to Apply</h2>

              <p data-cc-reveal="apply">
                Click Apply Now to fill out the application form. Our team will
                review your profile and contact you if you're selected for
                collaboration.
              </p>
            </div>

            <button className="button primary" onClick={openApplication} data-cc-reveal="apply">
              Apply Now <ArrowRight size={19} />
            </button>
          </section>
        </div>
      </main>

      {/* ================= FOOTER ================= */}

      {/* ================= FOOTER ================= */}

      <footer className="footer">
        <div className="footer-inner">
          {/* FOOTER BRAND */}

          <div className="footer-brand">
            <Logo />

            <p>Build your business. We'll handle the rest.</p>

            <div className="socials">
              {socials.map(({ Icon, name, url }) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* IMPORTANT LINKS */}

          {footerGroups.map((group) => (
            <div className="footer-group" key={group.heading}>
              <h3>{group.heading}</h3>

              <ul>
                {group.links.map(([label, route]) => (
                  <li key={label}>
                    <a href={route}>
                      <ChevronRight size={14} />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* CONTACT US */}

          <div className="footer-contact">
            <h3>Contact Us</h3>

            <a href={"mailto:" + email}>
              <Mail size={18} />
              {email}
            </a>
          </div>
        </div>

        {/* COPYRIGHT */}

        <div className="copyright">
          Copyright © {new Date().getFullYear()} OUTPICKZ PRIVATE LIMITED. All
          Rights Reserved
        </div>
      </footer>

      {/* ================= APPLICATION MODAL ================= */}

      <CreatorClubForm showModal={showModal} setShowModal={setShowModal} />
    </>
  );
}
