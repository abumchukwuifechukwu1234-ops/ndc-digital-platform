import { Link } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  ShieldCheck,
  Lightbulb,
  HeartPulse,
  GraduationCap,
  Landmark,
  ArrowUpRight,
} from "lucide-react";

const pillars = [
  {
    number: "01",
    title: "Economic Transformation",
    subtitle: "Jobs, Enterprise & Productivity",
    description:
      "Explore the published policy priorities relating to economic transformation and job creation.",
    icon: BriefcaseBusiness,
  },
  {
    number: "02",
    title: "National Security",
    subtitle: "Safety, Stability & National Unity",
    description:
      "Explore the published policy priorities relating to national security and stability.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Youth Development",
    subtitle: "Innovation & Opportunities",
    description:
      "Explore the published policy priorities relating to youth development and innovation.",
    icon: Lightbulb,
  },
  {
    number: "04",
    title: "Healthcare & Social Protection",
    subtitle: "Health & Human Welfare",
    description:
      "Published priorities include strengthening primary healthcare, health insurance, healthcare infrastructure and social support for vulnerable citizens.",
    icon: HeartPulse,
  },
  {
    number: "05",
    title: "Education Reform",
    subtitle: "Knowledge & Human Capital",
    description:
      "Published priorities include curriculum modernisation, teacher development, digital literacy and improved research funding.",
    icon: GraduationCap,
  },
  {
    number: "06",
    title: "Governance Reform",
    subtitle: "Accountability & Institutions",
    description:
      "Published priorities include transparent procurement, digital government processes and stronger public accountability.",
    icon: Landmark,
  },
];

export default function Agenda() {
  return (
    <main className="agenda-page">

      {/* NAVIGATION */}

      <nav className="agenda-nav">

        <Link to="/" className="agenda-brand">
          NDC<span>.</span>
          <small>SERVICE TO THE PEOPLE</small>
        </Link>

        <div className="agenda-nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/agenda">Our Agenda</Link>
          <Link to="/leadership">Leadership</Link>
          <Link to="/newsroom">Newsroom</Link>
        </div>

        <Link to="/contact" className="agenda-nav-button">
          Contact Us
        </Link>

      </nav>

      {/* HERO */}

      <section className="agenda-hero">

        <div className="agenda-hero-content">

          <div className="agenda-eyebrow">
            <span></span>
            OUR NATIONAL PRIORITIES
          </div>

          <h1>
            A Vision for
            <br />
            <span>Nigeria's Future.</span>
          </h1>

          <p>
            Explore the six policy priority areas published
            in the NDC's current online policy framework.
            Discover the issues and priorities shaping
            its stated national development agenda.
          </p>

          <a href="#policy-pillars" className="agenda-hero-button">
            Explore the Priorities
            <ArrowRight size={18} />
          </a>

        </div>

        <div className="agenda-hero-art">

          <div className="agenda-art-circle"></div>

          <div className="agenda-art-content">
            <span>POLICY FRAMEWORK</span>
            <h2>06</h2>
            <p>Published Core Policy Pillars</p>
            <div className="agenda-art-line"></div>
            <strong>NIGERIA</strong>
            <small>Service to the People</small>
          </div>

        </div>

      </section>

      {/* INTRODUCTION */}

      <section className="agenda-intro">

        <div className="agenda-intro-number">
          01 / 06
        </div>

        <div>
          <span className="agenda-section-label">
            THE POLICY FRAMEWORK
          </span>

          <h2>
            Six priorities.
            <br />
            One national conversation.
          </h2>
        </div>

        <p>
          This section presents the policy categories displayed
          in the NDC-branded website. Detailed commitments,
          implementation timelines and supporting documents
          should be published alongside their authorised
          source materials.
        </p>

      </section>

      {/* POLICY CARDS */}

      <section className="agenda-pillars" id="policy-pillars">

        <div className="agenda-section-heading">

          <div>
            <span className="agenda-section-label">
              POLICY PRIORITIES
            </span>

            <h2>Explore the six pillars.</h2>
          </div>

          <span className="agenda-count">
            06 POLICY AREAS
          </span>

        </div>

        <div className="agenda-card-grid">

          {pillars.map((pillar) => {

            const Icon = pillar.icon;

            return (

              <article className="agenda-card" key={pillar.number}>

                <div className="agenda-card-top">

                  <span className="agenda-number">
                    {pillar.number}
                  </span>

                  <div className="agenda-icon">
                    <Icon size={25} />
                  </div>

                  <ArrowUpRight
                    className="agenda-card-arrow"
                    size={21}
                  />

                </div>

                <div className="agenda-card-content">

                  <h3>{pillar.title}</h3>

                  <span className="agenda-subtitle">
                    {pillar.subtitle}
                  </span>

                  <p>{pillar.description}</p>

                </div>

                <div className="agenda-card-bottom">
                  <span>POLICY AREA {pillar.number}</span>
                  <ArrowRight size={18} />
                </div>

              </article>

            );

          })}

        </div>

      </section>

      {/* POLICY INFORMATION */}

      <section className="agenda-document">

        <div>
          <span className="agenda-section-label">
            POLICY DOCUMENTATION
          </span>

          <h2>
            Transparency begins
            with clear documentation.
          </h2>

          <p>
            Approved policy documents, implementation plans
            and supporting publications can be made available
            through this section.
          </p>
        </div>

        <div className="agenda-document-box">

          <div className="agenda-document-icon">
            <Landmark size={30} />
          </div>

          <h3>National Policy Library</h3>

          <p>
            Official policy publications and supporting
            documents will appear here once authorised
            materials are supplied.
          </p>

          <span className="agenda-document-status">
            CONTENT COLLECTION IN PROGRESS
          </span>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="agenda-footer">

        <div>
          <h2>NDC<span>.</span></h2>
          <p>Service to the People.</p>
        </div>

        <div className="agenda-footer-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/leadership">Leadership</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <p className="agenda-copyright">
          © 2026 NDC Digital Platform.
        </p>

      </footer>

    </main>
  );
}