import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  ArrowRight,
  ArrowUpRight,
  Newspaper,
  Megaphone,
  FileText,
  CalendarDays,
  Mail
} from "lucide-react";

const categories = [
  "All",
  "Announcements",
  "Press Releases",
  "Policy Updates",
  "Events"
] as const;

type Category = (typeof categories)[number];

interface Article {
  id: string;
  title: string;
  excerpt: string;
  category: Exclude<Category, "All">;
  date: string;
  image: string;
  featured?: boolean;
}

// Published articles will eventually be loaded from Supabase.
// Do not add unverified announcements or fabricated news here.
const articles: Article[] = [];

const contentTypes = [
  {
    title: "Announcements",
    description: "Official organisational notices and announcements.",
    icon: Megaphone,
    category: "Announcements"
  },
  {
    title: "Press Releases",
    description: "Statements and media communications.",
    icon: Newspaper,
    category: "Press Releases"
  },
  {
    title: "Policy Publications",
    description: "Policy documents and national development publications.",
    icon: FileText,
    category: "Policy Updates"
  },
  {
    title: "Events",
    description: "Official events, programmes and activities.",
    icon: CalendarDays,
    category: "Events"
  }
];

export default function Newsroom() {
  const [activeCategory, setActiveCategory] =
    useState<Category>("All");

  const [searchQuery, setSearchQuery] = useState("");

  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      activeCategory === "All" ||
      article.category === activeCategory;

    const search = searchQuery.toLowerCase();

    const matchesSearch =
      article.title.toLowerCase().includes(search) ||
      article.excerpt.toLowerCase().includes(search) ||
      article.category.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="newsroom-page">

      {/* NAVIGATION */}

      <nav className="newsroom-nav">

        <Link to="/" className="newsroom-logo">
          NDC<span>.</span>
          <small>NIGERIA DEMOCRATIC CONGRESS</small>
        </Link>

        <div className="newsroom-nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/agenda">Agenda</Link>
          <Link to="/leadership">Leadership</Link>
          <Link to="/newsroom">Newsroom</Link>
        </div>

        <Link to="/contact" className="newsroom-nav-button">
          Contact Us
        </Link>

      </nav>


      {/* HERO */}

      <section className="newsroom-hero">

        <div className="newsroom-hero-content">

          <div className="newsroom-eyebrow">
            <span></span>
            OFFICIAL INFORMATION CENTRE
          </div>

          <h1>
            The NDC
            <br />
            <span>Newsroom.</span>
          </h1>

          <p>
            Explore organisational announcements, press releases,
            policy publications and official updates through
            one central information platform.
          </p>

          <a href="#latest-updates" className="newsroom-hero-button">
            Explore Publications
            <ArrowRight size={18} />
          </a>

        </div>

        <div className="newsroom-hero-visual">

          <div className="newsroom-visual-circle"></div>

          <div className="newsroom-visual-content">

            <Newspaper size={65} strokeWidth={1} />

            <span>THE INFORMATION CENTRE</span>

            <h2>NEWS<br />& UPDATES</h2>

            <div className="newsroom-visual-line"></div>

            <small>NIGERIA DEMOCRATIC CONGRESS</small>

          </div>

        </div>

      </section>


      {/* INTRODUCTION */}

      <section className="newsroom-intro">

        <div>
          <span className="newsroom-section-label">
            INFORMATION & PUBLICATIONS
          </span>

          <h2>
            Stay informed.
            <br />
            Find official information.
          </h2>
        </div>

        <p>
          This newsroom provides a central location for
          approved party communications and publications.
          Each published item should include its original
          source and publication date.
        </p>

      </section>


      {/* CONTENT CATEGORIES */}

      <section className="newsroom-types">

        <div className="newsroom-section-heading">

          <div>
            <span className="newsroom-section-label">
              EXPLORE THE NEWSROOM
            </span>

            <h2>Browse by category.</h2>
          </div>

        </div>

        <div className="newsroom-type-grid">

          {contentTypes.map((item) => {

            const Icon = item.icon;

            return (

              <button
                className="newsroom-type-card"
                key={item.title}
                onClick={() => {
                  setActiveCategory(item.category as Category);

                  document.getElementById("latest-updates")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >

                <div className="newsroom-type-icon">
                  <Icon size={25} />
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <span>
                  Explore <ArrowUpRight size={16} />
                </span>

              </button>

            );

          })}

        </div>

      </section>


      {/* LATEST UPDATES */}

      <section
        className="newsroom-latest"
        id="latest-updates"
      >

        <div className="newsroom-latest-heading">

          <div>
            <span className="newsroom-section-label">
              THE LATEST
            </span>

            <h2>Latest publications.</h2>
          </div>

          <span className="newsroom-publication-count">
            {filteredArticles.length} PUBLICATIONS
          </span>

        </div>


        {/* SEARCH */}

        <div className="newsroom-search">

          <Search size={19} />

          <input
            type="search"
            placeholder="Search publications, announcements..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

        </div>


        {/* CATEGORY FILTER */}

        <div className="newsroom-filters">

          {categories.map((category) => (

            <button
              key={category}
              className={
                activeCategory === category ? "active" : ""
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>

          ))}

        </div>


        {/* PUBLICATION RESULTS */}

        {filteredArticles.length > 0 ? (

          <div className="newsroom-article-grid">

            {filteredArticles.map((article) => (

              <article
                className="newsroom-article-card"
                key={article.id}
              >

                <div className="newsroom-article-image">

                  <img
                    src={article.image}
                    alt=""
                  />

                  {article.featured && (
                    <span className="newsroom-featured-label">
                      FEATURED
                    </span>
                  )}

                </div>

                <div className="newsroom-article-content">

                  <span className="newsroom-article-category">
                    {article.category}
                  </span>

                  <h3>{article.title}</h3>

                  <p>{article.excerpt}</p>

                  <div className="newsroom-article-bottom">
                    <span>{article.date}</span>
                    <ArrowUpRight size={19} />
                  </div>

                </div>

              </article>

            ))}

          </div>

        ) : (

          <div className="newsroom-empty">

            <div className="newsroom-empty-icon">
              <FileText size={35} />
            </div>

            <h3>
              {searchQuery
                ? "No matching publications found."
                : "Publications will appear here."}
            </h3>

            <p>
              {searchQuery
                ? "Try another search term or select a different category."
                : "The newsroom is being configured. Approved announcements, press releases and publications will be added here."}
            </p>

            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
              >
                Clear Search
              </button>
            )}

          </div>

        )}

      </section>


      {/* SUBSCRIPTION INFORMATION */}

      <section className="newsroom-subscribe">

        <div className="newsroom-subscribe-icon">
          <Mail size={27} />
        </div>

        <div>
          <span>STAY INFORMED</span>

          <h2>One place for official information.</h2>

          <p>
            Visit the newsroom for approved announcements,
            publications and organisational updates.
          </p>
        </div>

        <Link to="/contact">
          Contact Us <ArrowRight size={17} />
        </Link>

      </section>


      {/* FOOTER */}

      <footer className="newsroom-footer">

        <div>
          <h2>NDC<span>.</span></h2>
          <p>Nigeria Democratic Congress</p>
        </div>

        <div className="newsroom-footer-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/agenda">Agenda</Link>
          <Link to="/leadership">Leadership</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <p>© 2026 NDC Digital Platform.</p>

      </footer>

    </main>
  );
}