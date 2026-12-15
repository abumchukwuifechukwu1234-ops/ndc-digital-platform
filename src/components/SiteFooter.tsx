import { Link } from "react-router-dom";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-main">
        <div className="site-footer-brand">
          <Link to="/" className="site-footer-logo" aria-label="NDC home">
            <img
              className="site-footer-logo-image"
              src={`${import.meta.env.BASE_URL}ndc-logo.jpeg`}
              alt="Nigeria Democratic Congress logo"
              width="56"
              height="68"
            />
          </Link>
          <p>
            Nigeria Democratic Congress. Public information, publications and
            organisational resources.
          </p>
        </div>

        <div className="site-footer-column">
          <h4>Explore</h4>
          <Link to="/about">About</Link>
          <Link to="/agenda">National Agenda</Link>
          <Link to="/leadership">Leadership</Link>
          <Link to="/opportunities">Opportunities</Link>
        </div>

        <div className="site-footer-column">
          <h4>Information</h4>
          <Link to="/newsroom">Newsroom</Link>
          <Link to="/events">Events</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="site-footer-column">
          <h4>Organisation</h4>
          <Link to="/leadership">National Leadership</Link>
          <Link to="/agenda">Policy Priorities</Link>
          <Link to="/contact">Enquiries</Link>
        </div>
      </div>

      <div className="site-footer-bottom">
        <span>© {new Date().getFullYear()} NDC Digital Platform · Design preview</span>
        <span>Content and official brand assets require organisational approval.</span>
      </div>
    </footer>
  );
}
