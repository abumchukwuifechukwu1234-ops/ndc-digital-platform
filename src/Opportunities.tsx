import { useState } from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  BriefcaseBusiness,
  Lightbulb,
  BookOpen,
  HandCoins,
  Users,
  Search,
  ArrowRight,
  ArrowUpRight,
  Clock,
  FileSearch
} from "lucide-react";

const categories = [
  {
    name: "All Opportunities",
    icon: BriefcaseBusiness,
    description: "Explore all available opportunities."
  },
  {
    name: "Scholarships",
    icon: GraduationCap,
    description: "Educational funding and scholarships."
  },
  {
    name: "Internships",
    icon: BriefcaseBusiness,
    description: "Internship and graduate opportunities."
  },
  {
    name: "Training",
    icon: BookOpen,
    description: "Professional training and development."
  },
  {
    name: "Entrepreneurship",
    icon: Lightbulb,
    description: "Business development and enterprise support."
  },
  {
    name: "Grants",
    icon: HandCoins,
    description: "Verified funding and grant opportunities."
  },
  {
    name: "Youth Programmes",
    icon: Users,
    description: "Youth development initiatives."
  }
] as const;

type Category = (typeof categories)[number]["name"];

interface Opportunity {
  id: string;
  title: string;
  organisation: string;
  category: Exclude<Category, "All Opportunities">;
  description: string;
  deadline: string;
  status: "Open" | "Upcoming" | "Closed";
  applicationUrl: string;
}

// Opportunities will eventually come from Supabase.
// Only verified programmes should be published here.
const opportunities: Opportunity[] = [];

export default function Opportunities() {

  const [activeCategory, setActiveCategory] =
    useState<Category>("All Opportunities");

  const [searchQuery, setSearchQuery] = useState("");

  const filteredOpportunities = opportunities.filter((item) => {

    const matchesCategory =
      activeCategory === "All Opportunities" ||
      item.category === activeCategory;

    const search = searchQuery.toLowerCase();

    const matchesSearch =
      item.title.toLowerCase().includes(search) ||
      item.organisation.toLowerCase().includes(search) ||
      item.description.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;

  });

  return (

    <main className="opportunities-page">

      {/* NAVIGATION */}

      <nav className="opportunities-nav">

        <Link to="/" className="opportunities-logo">
          NDC<span>.</span>
          <small>DIGITAL PLATFORM</small>
        </Link>

        <div className="opportunities-nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/agenda">Agenda</Link>
          <Link to="/leadership">Leadership</Link>
          <Link to="/newsroom">Newsroom</Link>
        </div>

        <Link to="/contact" className="opportunities-nav-button">
          Contact Us
        </Link>

      </nav>


      {/* HERO */}

      <section className="opportunities-hero">

        <div className="opportunities-hero-content">

          <div className="opportunities-eyebrow">
            <span></span>
            OPPORTUNITIES & DEVELOPMENT
          </div>

          <h1>
            Discover.
            <br />
            <span>Learn. Grow.</span>
          </h1>

          <p>
            Explore a central directory for educational,
            professional and entrepreneurial opportunities.
            Find relevant programmes and access their
            official application information.
          </p>

          <a
            href="#opportunity-directory"
            className="opportunities-hero-button"
          >
            Explore Opportunities
            <ArrowRight size={18} />
          </a>

        </div>


        <div className="opportunities-hero-visual">

          <div className="opportunities-visual-circle"></div>

          <div className="opportunities-visual-content">

            <Lightbulb size={65} strokeWidth={1} />

            <span>YOUR NEXT CHAPTER</span>

            <h2>
              POSSIBILITIES
              <br />
              START HERE.
            </h2>

            <div className="opportunities-visual-line"></div>

            <small>LEARNING • GROWTH • DEVELOPMENT</small>

          </div>

        </div>

      </section>


      {/* INTRODUCTION */}

      <section className="opportunities-intro">

        <div>

          <span className="opportunities-section-label">
            THE OPPORTUNITY DIRECTORY
          </span>

          <h2>
            Finding opportunities
            should be easier.
          </h2>

        </div>

        <p>
          This directory is designed to organise opportunities
          across education, employment, enterprise and skills
          development. Each listing will include its source,
          eligibility requirements and application information.
        </p>

      </section>


      {/* CATEGORIES */}

      <section className="opportunities-categories">

        <div className="opportunities-section-heading">

          <div>

            <span className="opportunities-section-label">
              EXPLORE CATEGORIES
            </span>

            <h2>What are you looking for?</h2>

          </div>

        </div>


        <div className="opportunities-category-grid">

          {categories.map((category) => {

            const Icon = category.icon;

            return (

              <button
                key={category.name}
                className={`opportunities-category-card ${
                  activeCategory === category.name ? "active" : ""
                }`}
                onClick={() => setActiveCategory(category.name)}
                aria-pressed={activeCategory === category.name}
              >

                <div className="opportunities-category-icon">
                  <Icon size={25} />
                </div>

                <h3>{category.name}</h3>

                <p>{category.description}</p>

                <span>
                  Explore <ArrowUpRight size={16} />
                </span>

              </button>

            );

          })}

        </div>

      </section>


      {/* OPPORTUNITY DIRECTORY */}

      <section
        className="opportunities-directory"
        id="opportunity-directory"
      >

        <div className="opportunities-directory-heading">

          <div>

            <span className="opportunities-section-label">
              OPPORTUNITY DIRECTORY
            </span>

            <h2>Available opportunities.</h2>

            <p>
              Browse verified listings and their official
              application information.
            </p>

          </div>

          <span className="opportunities-count">
            {filteredOpportunities.length} LISTINGS
          </span>

        </div>


        {/* SEARCH */}

        <div className="opportunities-search">

          <Search size={19} />

          <input
            type="search"
            placeholder="Search opportunities, organisations..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />

        </div>


        {/* FILTER TABS */}

        <div className="opportunities-filter-tabs">

          {categories.map((category) => (

            <button
              key={category.name}
              className={
                activeCategory === category.name ? "active" : ""
              }
              onClick={() => setActiveCategory(category.name)}
            >
              {category.name}
            </button>

          ))}

        </div>


        {/* RESULTS */}

        {filteredOpportunities.length > 0 ? (

          <div className="opportunities-list">

            {filteredOpportunities.map((item) => (

              <article
                className="opportunity-item"
                key={item.id}
              >

                <div className="opportunity-item-icon">
                  <BriefcaseBusiness size={25} />
                </div>

                <div className="opportunity-item-content">

                  <div className="opportunity-item-meta">
                    <span>{item.category}</span>

                    <span className={`opportunity-status ${item.status.toLowerCase()}`}>
                      {item.status}
                    </span>
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <div className="opportunity-item-details">

                    <span>{item.organisation}</span>

                    <span>
                      <Clock size={14} />
                      Deadline: {item.deadline}
                    </span>

                  </div>

                </div>

                <a
                  href={item.applicationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="opportunity-apply-button"
                  aria-label={`View ${item.title}`}
                >
                  <ArrowUpRight size={20} />
                </a>

              </article>

            ))}

          </div>

        ) : (

          <div className="opportunities-empty">

            <div className="opportunities-empty-icon">
              <FileSearch size={36} />
            </div>

            <h3>
              {searchQuery
                ? "No matching opportunities found."
                : "New opportunities will appear here."}
            </h3>

            <p>
              {searchQuery
                ? "Try another search term or select a different category."
                : "The directory is being prepared. Verified opportunities and their application details will be published here."}
            </p>

            {searchQuery && (

              <button onClick={() => setSearchQuery("")}>
                Clear Search
              </button>

            )}

          </div>

        )}

      </section>


      {/* INFORMATION BANNER */}

      <section className="opportunities-information">

        <div className="opportunities-information-icon">
          <GraduationCap size={30} />
        </div>

        <div>

          <span>IMPORTANT INFORMATION</span>

          <h2>Always verify before applying.</h2>

          <p>
            Every published opportunity should provide
            an identifiable source, eligibility information
            and an official application destination.
          </p>

        </div>

        <Link to="/contact">
          Get in Touch <ArrowRight size={17} />
        </Link>

      </section>


      {/* FOOTER */}

      <footer className="opportunities-footer">

        <div>
          <h2>NDC<span>.</span></h2>
          <p>Nigeria Democratic Congress</p>
        </div>

        <div className="opportunities-footer-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/agenda">Agenda</Link>
          <Link to="/leadership">Leadership</Link>
          <Link to="/newsroom">Newsroom</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <p>© 2026 NDC Digital Platform.</p>

      </footer>

    </main>

  );
}