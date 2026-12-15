import { useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  MapPin,
  Clock,
  Search,
  ArrowRight,
  ArrowUpRight,
  Users,
  Building2,
  Globe,
  CalendarCheck
} from "lucide-react";

const categories = [
  "All Events",
  "Conferences",
  "Youth Programmes",
  "Community",
  "Policy Meetings"
] as const;

type Category = (typeof categories)[number];

interface EventItem {
  id: string;
  title: string;
  description: string;
  category: Exclude<Category, "All Events">;
  date: string;
  location: string;
  status: "Upcoming" | "Ongoing" | "Completed";
  registrationUrl?: string;
}

// Official events will eventually be loaded from Supabase.
const events: EventItem[] = [];

const eventTypes = [
  {
    title: "Conferences",
    description: "National conferences, meetings and discussions.",
    icon: Building2,
    category: "Conferences"
  },
  {
    title: "Youth Programmes",
    description: "Programmes focused on youth development.",
    icon: Users,
    category: "Youth Programmes"
  },
  {
    title: "Community Events",
    description: "Community engagements and public activities.",
    icon: Globe,
    category: "Community"
  },
  {
    title: "Policy Meetings",
    description: "Policy discussions and institutional engagements.",
    icon: CalendarCheck,
    category: "Policy Meetings"
  }
];

export default function Events() {

  const [activeCategory, setActiveCategory] =
    useState<Category>("All Events");

  const [searchQuery, setSearchQuery] = useState("");

  const filteredEvents = events.filter((event) => {

    const matchesCategory =
      activeCategory === "All Events" ||
      event.category === activeCategory;

    const search = searchQuery.toLowerCase();

    const matchesSearch =
      event.title.toLowerCase().includes(search) ||
      event.description.toLowerCase().includes(search) ||
      event.location.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;

  });

  return (

    <main className="events-page">

      {/* NAVIGATION */}

      <nav className="events-nav">

        <Link to="/" className="events-logo">
          NDC<span>.</span>
          <small>DIGITAL PLATFORM</small>
        </Link>

        <div className="events-nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/agenda">Agenda</Link>
          <Link to="/leadership">Leadership</Link>
          <Link to="/newsroom">Newsroom</Link>
          <Link to="/events">Events</Link>
        </div>

        <Link to="/contact" className="events-nav-button">
          Contact Us
        </Link>

      </nav>


      {/* HERO */}

      <section className="events-hero">

        <div className="events-hero-content">

          <div className="events-eyebrow">
            <span></span>
            EVENTS & ENGAGEMENT
          </div>

          <h1>
            Bringing People
            <br />
            <span>Together.</span>
          </h1>

          <p>
            Discover official events, conferences, community
            engagements and programmes through the NDC
            digital events centre.
          </p>

          <a href="#events-directory" className="events-hero-button">
            Explore Events
            <ArrowRight size={18} />
          </a>

        </div>

        <div className="events-hero-visual">

          <div className="events-visual-circle"></div>

          <div className="events-visual-content">

            <CalendarDays size={65} strokeWidth={1} />

            <span>THE EVENTS CENTRE</span>

            <h2>
              CONNECT.
              <br />
              ENGAGE.
              <br />
              PARTICIPATE.
            </h2>

            <div className="events-visual-line"></div>

            <small>NIGERIA DEMOCRATIC CONGRESS</small>

          </div>

        </div>

      </section>


      {/* INTRODUCTION */}

      <section className="events-intro">

        <div>

          <span className="events-section-label">
            THE NDC EVENTS CENTRE
          </span>

          <h2>
            Every gathering.
            <br />
            One central platform.
          </h2>

        </div>

        <p>
          Access published information about official events,
          programmes and organisational activities. Each event
          listing will include its date, venue, description
          and registration information where applicable.
        </p>

      </section>


      {/* EVENT CATEGORIES */}

      <section className="events-categories">

        <div className="events-section-heading">

          <div>

            <span className="events-section-label">
              EXPLORE EVENT CATEGORIES
            </span>

            <h2>Find your area of interest.</h2>

          </div>

        </div>


        <div className="events-category-grid">

          {eventTypes.map((item) => {

            const Icon = item.icon;

            return (

              <button
                className="events-category-card"
                key={item.title}
                onClick={() =>
                  setActiveCategory(item.category as Category)
                }
              >

                <div className="events-category-icon">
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


      {/* EVENT DIRECTORY */}

      <section
        className="events-directory"
        id="events-directory"
      >

        <div className="events-directory-heading">

          <div>

            <span className="events-section-label">
              EVENT DIRECTORY
            </span>

            <h2>Discover upcoming events.</h2>

            <p>
              Find published events and their official details.
            </p>

          </div>

          <span className="events-count">
            {filteredEvents.length} EVENTS
          </span>

        </div>


        {/* SEARCH */}

        <div className="events-search">

          <Search size={19} />

          <input
            type="search"
            placeholder="Search events, venues and activities..."
            value={searchQuery}
            onChange={(event) =>
              setSearchQuery(event.target.value)
            }
          />

        </div>


        {/* FILTERS */}

        <div className="events-filters">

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


        {/* EVENT RESULTS */}

        {filteredEvents.length > 0 ? (

          <div className="events-list">

            {filteredEvents.map((event) => (

              <article className="event-card" key={event.id}>

                <div className="event-card-icon">
                  <CalendarDays size={27} />
                </div>

                <div className="event-card-content">

                  <div className="event-card-meta">

                    <span>{event.category}</span>

                    <span className={`event-status ${event.status.toLowerCase()}`}>
                      {event.status}
                    </span>

                  </div>

                  <h3>{event.title}</h3>

                  <p>{event.description}</p>

                  <div className="event-details">

                    <span>
                      <CalendarDays size={15} />
                      {event.date}
                    </span>

                    <span>
                      <MapPin size={15} />
                      {event.location}
                    </span>

                  </div>

                </div>

                {event.registrationUrl && (
                  <a
                    href={event.registrationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="event-registration-button"
                  >
                    Register <ArrowUpRight size={17} />
                  </a>
                )}

              </article>

            ))}

          </div>

        ) : (

          <div className="events-empty">

            <div className="events-empty-icon">
              <CalendarDays size={37} />
            </div>

            <h3>
              {searchQuery
                ? "No matching events found."
                : "No published events at the moment."}
            </h3>

            <p>
              {searchQuery
                ? "Try another search or select a different category."
                : "Official events and activities will appear here once their details have been approved and published."}
            </p>

            {searchQuery && (

              <button onClick={() => setSearchQuery("")}>
                Clear Search
              </button>

            )}

          </div>

        )}

      </section>


      {/* EVENT INFORMATION */}

      <section className="events-information">

        <div className="events-information-icon">
          <Clock size={29} />
        </div>

        <div>

          <span>EVENT INFORMATION</span>

          <h2>Stay informed about upcoming activities.</h2>

          <p>
            Check the events directory for verified dates,
            locations, programme details and registration
            information.
          </p>

        </div>

        <Link to="/newsroom">
          Visit Newsroom <ArrowRight size={17} />
        </Link>

      </section>


      {/* FOOTER */}

      <footer className="events-footer">

        <div>
          <h2>NDC<span>.</span></h2>
          <p>Nigeria Democratic Congress</p>
        </div>

        <div className="events-footer-links">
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