import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ShieldCheck,
  Building2,
  ExternalLink
} from "lucide-react";

const leaders = [
  {
    initials: "CZ",
    name: "Sen. Cleopas Moses Zuwoghe",
    position: "National Chairman",
    category: "National Executive",
  },
  {
    initials: "IE",
    name: "Barr. Ikenna Morgan Enekweizu",
    position: "National Secretary",
    category: "National Executive",
  },
  {
    initials: "JO",
    name: "Mr John Odey",
    position: "National Treasurer",
    category: "National Executive",
  },
  {
    initials: "MS",
    name: "Hon. Mainasara Abubakar Sani",
    position: "National Financial Secretary",
    category: "National Executive",
  },
  {
    initials: "RE",
    name: "Barr. Reuben Egwuaba",
    position: "National Legal Adviser",
    category: "National Executive",
  },
];

export default function Leadership() {
  return (
    <main className="leadership-page">

      {/* NAVIGATION */}

      <nav className="leadership-nav">

        <Link to="/" className="leadership-logo">
          NDC<span>.</span>
          <small>NIGERIA DEMOCRATIC CONGRESS</small>
        </Link>

        <div className="leadership-nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/agenda">Agenda</Link>
          <Link to="/leadership">Leadership</Link>
          <Link to="/newsroom">Newsroom</Link>
        </div>

        <Link to="/contact" className="leadership-nav-button">
          Contact Us
        </Link>

      </nav>


      {/* HERO */}

      <section className="leadership-hero">

        <div className="leadership-hero-content">

          <div className="leadership-eyebrow">
            <span></span>
            PARTY ADMINISTRATION
          </div>

          <h1>
            The People Behind
            <br />
            <span>Our Organisation.</span>
          </h1>

          <p>
            Meet the national officers listed on the
            Independent National Electoral Commission's
            official NDC party profile.
          </p>

          <a href="#national-leaders" className="leadership-cta">
            Explore Leadership
            <ArrowUpRight size={18} />
          </a>

        </div>

        <div className="leadership-hero-art">

          <div className="leadership-hero-symbol">
            <Building2 size={75} strokeWidth={1} />
            <span>NATIONAL LEADERSHIP</span>
            <strong>NDC</strong>
          </div>

        </div>

      </section>


      {/* INTRODUCTION */}

      <section className="leadership-intro">

        <div>
          <span className="leadership-section-label">
            NATIONAL EXECUTIVE
          </span>

          <h2>
            Leadership and
            <br />
            Administration.
          </h2>
        </div>

        <p>
          This directory presents the five national officers
          appearing on INEC's published NDC profile.
          Their listed positions are reproduced for
          public information and verification.
        </p>

      </section>


      {/* LEADERSHIP CARDS */}

      <section
        className="leadership-directory"
        id="national-leaders"
      >

        <div className="leadership-directory-heading">

          <div>
            <span className="leadership-section-label">
              OFFICIAL PARTY PROFILE
            </span>

            <h2>National Officers</h2>
          </div>

          <span className="leadership-total">
            {leaders.length.toString().padStart(2, "0")} LISTED OFFICERS
          </span>

        </div>


        <div className="leadership-grid">

          {leaders.map((leader) => (

            <article className="leader-card" key={leader.position}>

              <div className="leader-card-top">

                <div className="leader-avatar">
                  {leader.initials}
                </div>

                <ArrowUpRight
                  size={21}
                  className="leader-arrow"
                />

              </div>

              <div className="leader-information">

                <span className="leader-category">
                  {leader.category}
                </span>

                <h3>{leader.name}</h3>

                <p>{leader.position}</p>

              </div>

              <div className="leader-card-bottom">

                <span>
                  <ShieldCheck size={14} />
                  INEC LISTED
                </span>

                <span className="court-order">
                  BY COURT ORDER
                </span>

              </div>

            </article>

          ))}

        </div>

      </section>


      {/* SECRETARIAT */}

      <section className="leadership-secretariat">

        <div className="secretariat-information">

          <span className="leadership-section-label">
            NATIONAL SECRETARIAT
          </span>

          <h2>
            The Administrative
            Centre.
          </h2>

          <p>
            Official secretariat information published
            on the INEC party profile.
          </p>

          <div className="secretariat-address">
            <Building2 size={21} />

            <div>
              <strong>National Secretariat</strong>

              <p>
                No. 4 Odenna Close, Off Libreville Street,
                Wuse II, Abuja.
              </p>
            </div>

          </div>

          <a
            href="https://inecnigeria.org/parties/nigeria-democratic-congress"
            target="_blank"
            rel="noreferrer"
            className="secretariat-link"
          >
            Verify on INEC
            <ExternalLink size={16} />
          </a>

        </div>


        <div className="secretariat-card">

          <div className="secretariat-card-icon">
            <Building2 size={30} />
          </div>

          <span>ORGANISATIONAL DIRECTORY</span>

          <h3>National Office</h3>

          <div className="secretariat-divider"></div>

          <p>Abuja, Nigeria</p>

          <span className="secretariat-status">
            OFFICIAL INEC PROFILE
          </span>

        </div>

      </section>


      {/* FOOTER */}

      <footer className="leadership-footer">

        <div>
          <h2>NDC<span>.</span></h2>
          <p>Nigeria Democratic Congress</p>
        </div>

        <div className="leadership-footer-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/agenda">Agenda</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <p>© 2026 NDC Digital Platform.</p>

      </footer>

    </main>
  );
}