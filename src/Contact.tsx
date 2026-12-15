import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  ArrowRight,
  Send,
  MessageSquare,
  Building2,
  ChevronDown,
  ShieldCheck
} from "lucide-react";

export default function Contact() {

  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    category: "",
    message: ""
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      category: "",
      message: ""
    });
  }

  return (

    <main className="contact-page">

      {/* NAVIGATION */}

      <nav className="contact-nav">

        <Link to="/" className="contact-logo">
          NDC<span>.</span>
          <small>DIGITAL PLATFORM</small>
        </Link>

        <div className="contact-nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/agenda">Agenda</Link>
          <Link to="/leadership">Leadership</Link>
          <Link to="/newsroom">Newsroom</Link>
        </div>

        <Link to="/contact" className="contact-nav-button">
          Contact Us
        </Link>

      </nav>


      {/* HERO */}

      <section className="contact-hero">

        <div className="contact-hero-content">

          <div className="contact-eyebrow">
            <span></span>
            GET IN TOUCH
          </div>

          <h1>
            We're Here
            <br />
            <span>To Listen.</span>
          </h1>

          <p>
            Have a question, enquiry or request?
            Use our contact centre to reach the
            appropriate administrative team.
          </p>

          <a href="#contact-form" className="contact-hero-button">
            Send an Enquiry
            <ArrowRight size={18} />
          </a>

        </div>

        <div className="contact-hero-visual">

          <div className="contact-visual-circle"></div>

          <div className="contact-visual-content">

            <MessageSquare size={65} strokeWidth={1} />

            <span>OPEN COMMUNICATION</span>

            <h2>
              YOUR VOICE.
              <br />
              YOUR ENQUIRY.
            </h2>

            <div className="contact-visual-line"></div>

            <small>NIGERIA DEMOCRATIC CONGRESS</small>

          </div>

        </div>

      </section>


      {/* INTRODUCTION */}

      <section className="contact-intro">

        <div>

          <span className="contact-section-label">
            CONTACT INFORMATION
          </span>

          <h2>
            Let's start
            a conversation.
          </h2>

        </div>

        <p>
          This contact centre is designed to provide
          a central point for enquiries relating to
          organisational information, publications,
          programmes and administrative matters.
        </p>

      </section>


      {/* CONTACT INFORMATION */}

      <section className="contact-information">

        <article className="contact-info-card">

          <div className="contact-info-icon">
            <Building2 size={25} />
          </div>

          <span>OFFICE INFORMATION</span>

          <h3>National Secretariat</h3>

          <p>
            Official office contact details and
            administrative information will be
            published following verification.
          </p>

          <span className="contact-verification">
            DETAILS AWAITING CONFIRMATION
          </span>

        </article>


        <article className="contact-info-card">

          <div className="contact-info-icon">
            <Mail size={25} />
          </div>

          <span>EMAIL ENQUIRIES</span>

          <h3>Official Email</h3>

          <p>
            The verified official email address
            will be published here.
          </p>

          <span className="contact-verification">
            EMAIL AWAITING CONFIRMATION
          </span>

        </article>


        <article className="contact-info-card">

          <div className="contact-info-icon">
            <Phone size={25} />
          </div>

          <span>PHONE ENQUIRIES</span>

          <h3>Telephone Contact</h3>

          <p>
            Verified administrative telephone
            contact information will appear here.
          </p>

          <span className="contact-verification">
            NUMBER AWAITING CONFIRMATION
          </span>

        </article>

      </section>


      {/* CONTACT FORM */}

      <section
        className="contact-form-section"
        id="contact-form"
      >

        <div className="contact-form-information">

          <span className="contact-section-label">
            SEND AN ENQUIRY
          </span>

          <h2>
            How can
            we help you?
          </h2>

          <p>
            Complete the enquiry form with accurate
            information and select the category that
            best describes your request.
          </p>

          <div className="contact-form-benefits">

            <div>
              <ShieldCheck size={20} />
              <span>Privacy-conscious enquiry handling</span>
            </div>

            <div>
              <MessageSquare size={20} />
              <span>Organised enquiry categories</span>
            </div>

            <div>
              <Clock size={20} />
              <span>Centralised communication platform</span>
            </div>

          </div>

          <div className="contact-note">
            <strong>Important</strong>

            <p>
              Do not submit passwords, financial details,
              identity numbers or other sensitive personal
              information through this form.
            </p>
          </div>

        </div>


        <div className="contact-form-card">

          {submitted ? (

            <div className="contact-success">

              <div>
                <ShieldCheck size={42} />
              </div>

              <h3>Demo submission completed.</h3>

              <p>
                Your form passed the local interface
                demonstration. No message has been transmitted
                or stored. The backend connection will be
                implemented in a later development phase.
              </p>

              <button
                onClick={() => setSubmitted(false)}
              >
                Submit Another Enquiry
              </button>

            </div>

          ) : (

            <form onSubmit={handleSubmit}>

              <div className="contact-form-heading">

                <span>CONTACT FORM</span>

                <h3>Send us a message.</h3>

              </div>


              <div className="contact-input-group">

                <label htmlFor="contact-name">
                  Full Name
                </label>

                <input
                  id="contact-name"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value
                    })
                  }
                  required
                  minLength={2}
                  maxLength={100}
                />

              </div>


              <div className="contact-input-group">

                <label htmlFor="contact-email">
                  Email Address
                </label>

                <input
                  id="contact-email"
                  type="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      email: e.target.value
                    })
                  }
                  required
                  maxLength={254}
                />

              </div>


              <div className="contact-input-group">

                <label htmlFor="contact-category">
                  Enquiry Category
                </label>

                <div className="contact-select-wrapper">

                  <select
                    id="contact-category"
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        category: e.target.value
                      })
                    }
                    required
                  >

                    <option value="">
                      Select enquiry category
                    </option>

                    <option value="General Enquiry">
                      General Enquiry
                    </option>

                    <option value="Media Enquiry">
                      Media Enquiry
                    </option>

                    <option value="Policy Information">
                      Policy Information
                    </option>

                    <option value="Event Enquiry">
                      Event Enquiry
                    </option>

                    <option value="Technical Support">
                      Technical Support
                    </option>

                    <option value="Administrative Enquiry">
                      Administrative Enquiry
                    </option>

                  </select>

                  <ChevronDown size={17} />

                </div>

              </div>


              <div className="contact-input-group">

                <label htmlFor="contact-subject">
                  Subject
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  placeholder="What is your enquiry about?"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      subject: e.target.value
                    })
                  }
                  required
                  maxLength={150}
                />

              </div>


              <div className="contact-input-group">

                <label htmlFor="contact-message">
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  placeholder="Write your message here..."
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      message: e.target.value
                    })
                  }
                  required
                  minLength={10}
                  maxLength={3000}
                />

              </div>


              <button
                type="submit"
                className="contact-submit-button"
              >
                Submit Enquiry
                <Send size={17} />
              </button>


              <p className="contact-form-disclaimer">
                Demonstration form. Backend delivery
                is not yet connected.
              </p>

            </form>

          )}

        </div>

      </section>


      {/* FAQ */}

      <section className="contact-faq">

        <div className="contact-faq-heading">

          <span className="contact-section-label">
            INFORMATION CENTRE
          </span>

          <h2>
            Frequently asked questions.
          </h2>

          <p>
            Basic information about using this
            digital platform.
          </p>

        </div>


        <div className="contact-faq-list">

          <details>
            <summary>
              How can I contact the national secretariat?
              <ChevronDown size={18} />
            </summary>

            <p>
              The verified secretariat contact details will
              be published in the official contact directory.
            </p>
          </details>


          <details>
            <summary>
              Where can I find official announcements?
              <ChevronDown size={18} />
            </summary>

            <p>
              Visit the Newsroom section for approved
              announcements and publications.
            </p>
          </details>


          <details>
            <summary>
              Where can I find information about the agenda?
              <ChevronDown size={18} />
            </summary>

            <p>
              Visit the National Agenda section to explore
              published policy categories and documents.
            </p>
          </details>


          <details>
            <summary>
              How can I report a technical problem?
              <ChevronDown size={18} />
            </summary>

            <p>
              Select Technical Support in the contact form
              and provide a description of the issue.
            </p>
          </details>

        </div>

      </section>


      {/* FOOTER */}

      <footer className="contact-footer">

        <div>
          <h2>NDC<span>.</span></h2>
          <p>Nigeria Democratic Congress</p>
        </div>

        <div className="contact-footer-links">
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