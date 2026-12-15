import { Link } from "react-router-dom";

export default function About() {
  return (
    <main className="about-page">

      <nav className="about-nav">
        <Link to="/" className="about-logo">
          YOUTH FOR <span>NDC</span>
        </Link>

        <div className="about-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/agenda">Our Agenda</Link>
          <Link to="/leadership">Leadership</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <Link to="/agenda" className="about-button">
          Explore Agenda
        </Link>
      </nav>

      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-label">
            ABOUT THE MOVEMENT
          </span>

          <h1>
            A New Generation.
            <br />
            A New Direction.
          </h1>

          <p>
            Learn about the National Democratic Congress,
            its organisational structure, principles and
            stated vision for Nigeria.
          </p>

          <Link to="/agenda" className="hero-cta">
            Explore Our Agenda →
          </Link>
        </div>

        <div className="about-hero-image">
          <img
            src="https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=1200"
            alt="Government and democratic institutions"
          />
        </div>
      </section>

      <section className="about-intro">
        <span className="about-label">WHO WE ARE</span>

        <h2>
          Understanding the NDC
        </h2>

        <p>
          The National Democratic Congress is presented here
          as a political organisation whose identity, history,
          leadership and policy direction will be documented
          through its officially approved publications.
        </p>
      </section>

      <section className="about-pillars">

        <article className="about-card">
          <span>01</span>
          <h3>Our Vision</h3>
          <p>
            The organisation's officially approved long-term
            vision and aspirations for Nigeria.
          </p>
        </article>

        <article className="about-card">
          <span>02</span>
          <h3>Our Mission</h3>
          <p>
            The organisation's officially approved mission
            and institutional objectives.
          </p>
        </article>

        <article className="about-card">
          <span>03</span>
          <h3>Our Principles</h3>
          <p>
            The values and guiding principles established
            in the party's official constitution.
          </p>
        </article>

      </section>

      <section className="about-structure">
        <div>
          <span className="about-label">
            ORGANISATIONAL STRUCTURE
          </span>

          <h2>
            Building an organised
            national institution.
          </h2>

          <p>
            Explore the party's national, state and local
            organisational structures as officially published.
          </p>

          <Link to="/leadership" className="hero-cta">
            View Leadership →
          </Link>
        </div>

        <div className="structure-box">
          <div>National Organisation</div>
          <div>State Organisations</div>
          <div>Local Government Organisations</div>
          <div>Ward Organisations</div>
        </div>
      </section>

      <footer className="about-footer">
        <h2>YOUTH FOR NDC</h2>
        <p>
          Official information and organisational resources.
        </p>
        <p>© 2026. All rights reserved.</p>
      </footer>

    </main>
  );
}