import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  FileText,
  GraduationCap,
  HeartPulse,
  Landmark,
  ShieldCheck,
  Users,
  BriefcaseBusiness,
  MapPin,
  Mail,
  UserPlus,
  ExternalLink,
} from 'lucide-react';

import RegionalExplorer from './components/RegionalExplorer';

type PolicyArea = {
  number: string;
  title: string;
  description: string;
  icon: typeof Landmark;
};


// These are layout placeholders, not an approved or complete party manifesto.
// Replace the descriptions with policy wording supplied and approved by the organisation.
const policyAreas: PolicyArea[] = [
  {
    number: '01',
    title: 'Economic opportunity',
    description: 'Approved policy details on jobs, enterprise, productivity and economic development will appear here.',
    icon: BriefcaseBusiness,
  },
  {
    number: '02',
    title: 'Security and stability',
    description: 'This section will present the organisation’s verified positions on safety, justice and national stability.',
    icon: ShieldCheck,
  },
  {
    number: '03',
    title: 'Youth and innovation',
    description: 'Programmes and policy proposals concerning young people, skills, innovation and participation.',
    icon: GraduationCap,
  },
  {
    number: '04',
    title: 'Healthcare and social protection',
    description: 'Approved information about healthcare access, public health and social support priorities.',
    icon: HeartPulse,
  },
  {
    number: '05',
    title: 'Education and skills',
    description: 'Policy documents covering learning, education standards, research and workforce development.',
    icon: BookOpen,
  },
  {
    number: '06',
    title: 'Governance and institutions',
    description: 'Verified proposals relating to public institutions, accountability and effective service delivery.',
    icon: Landmark,
  },
];

function DemoRegistrationForm({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  };

  return (
    <form className="registration-card" onSubmit={handleSubmit}>
      <div className="registration-card-heading">
        <span className="service-icon"><UserPlus size={21} /></span>
        <div>
          <span className="service-kicker">REGISTRATION PREVIEW</span>
          <h3>{title}</h3>
        </div>
      </div>
      <p>{description}</p>

      <label>
        Full name
        <input name="fullName" type="text" placeholder="Enter full name" required />
      </label>
      <div className="registration-form-row">
        <label>
          Email address
          <input name="email" type="email" placeholder="name@example.com" required />
        </label>
        <label>
          Phone number
          <input name="phone" type="tel" placeholder="080 0000 0000" required />
        </label>
      </div>
      <label>
        State of residence
        <select name="state" defaultValue="" required>
          <option value="" disabled>Select state</option>
          {[
            'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa',
            'Benue', 'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo',
            'Ekiti', 'Enugu', 'Federal Capital Territory', 'Gombe', 'Imo',
            'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi',
            'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo',
            'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba',
            'Yobe', 'Zamfara',
          ].map((state) => <option key={state} value={state}>{state}</option>)}
        </select>
      </label>

      <label className="registration-consent">
        <input type="checkbox" required />
        <span>I understand this is a demonstration form. My details will not be sent or stored.</span>
      </label>

      <button className="button button-primary registration-submit" type="submit">
        Preview registration <ArrowRight size={16} />
      </button>

      {submitted && (
        <div className="demo-success" role="status">
          <CheckCircle2 size={17} />
          Demonstration complete. No information was transmitted or saved.
        </div>
      )}
      <small className="form-footnote">
        Official eligibility requirements, privacy notice and submission process must be confirmed before launch.
      </small>
    </form>
  );
}

function App() {
  return (
    <div className="site-shell">

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span /> NIGERIA DEMOCRATIC CONGRESS</div>
            <h1>A digital platform for <em>membership, opportunity and civic information.</em></h1>
            <p className="hero-lede">
              Explore membership and youth registration, discover opportunities, and access practical information and official resources for voter services.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#services">Explore services <ArrowRight size={17} /></a>
              <a className="button button-secondary" href="#about">About the platform</a>
            </div>
            <div className="hero-note">
              <CheckCircle2 size={17} /> One accessible place for services and verified public information.
            </div>
          </div>

          <div className="hero-visual" aria-label="Nigerian students at an education and community event">
            <div
              className="hero-image"
              style={{
                backgroundImage:
                  'url("https://images.pexels.com/photos/32408520/pexels-photo-32408520/free-photo-of-group-of-young-adults-smiling-outdoors.jpeg?auto=compress&cs=tinysrgb&w=1800")'
              }}
            />
            <div className="hero-image-shade" />
            <div className="hero-caption">
              <span className="caption-icon"><Users size={19} /></span>
              <span><strong>One connected platform</strong><small>Membership · Opportunities · Civic information</small></span>
              <ArrowUpRight className="caption-arrow" size={19} />
            </div>
            <div className="hero-side-label">NIGERIA <span>•</span> DIGITAL SERVICES</div>
            <a
              className="hero-photo-credit"
              href="https://unsplash.com/photos/a-group-of-young-men-standing-next-to-each-other-Z-KCM4gK8C8"
              target="_blank"
              rel="noreferrer"
            >
              Photo: Emmanuel Ikwuegbu / Unsplash
            </a>
          </div>
        </section>

        <section className="quick-links section-wrap" aria-label="Quick access">
          <a href="#membership-registration" className="quick-link">
            <span className="quick-icon"><UserPlus size={20} /></span>
            <span><strong>Membership registration</strong><small>Explore the registration preview</small></span>
            <ArrowUpRight size={18} />
          </a>
          <a href="#opportunities" className="quick-link">
            <span className="quick-icon"><BriefcaseBusiness size={20} /></span>
            <span><strong>Jobs and grants</strong><small>Browse opportunity categories</small></span>
            <ArrowUpRight size={18} />
          </a>
          <a href="#pvc-guide" className="quick-link">
            <span className="quick-icon"><MapPin size={20} /></span>
            <span><strong>PVC information</strong><small>Access official INEC resources</small></span>
            <ArrowUpRight size={18} />
          </a>
        </section>

        <section className="featured-leadership-section section-wrap" id="featured-leadership">
          <div className="services-heading">
            <div>
              <div className="eyebrow eyebrow-muted"><span /> NDC 2027 PRESIDENTIAL TICKET</div>
              <h2>Meet the candidates.</h2>
              <p>Introducing the Nigeria Democratic Congress candidates for the 2027 general election.</p>
            </div>
            <span className="services-count">NATIONAL CANDIDATES</span>
          </div>

          <div className="featured-candidate-grid">
            <article className="featured-candidate-card">
              <img
                className="featured-candidate-image"
                src="https://upload.wikimedia.org/wikipedia/commons/0/0d/H.E._Peter_Obi.jpg"
                alt="Peter Obi"
                loading="lazy"
              />
              <div className="featured-candidate-copy">
                <span className="featured-candidate-role">Presidential Candidate</span>
                <h3>Peter Obi</h3>
                <p>Named by the NDC as its presidential candidate for the 2027 general election.</p>
                <small className="featured-candidate-credit">
                  Photo: <a href="https://commons.wikimedia.org/wiki/File:H.E._Peter_Obi.jpg" target="_blank" rel="noreferrer">Dgr8Josh / Wikimedia Commons</a> · CC BY 4.0
                </small>
              </div>
            </article>

            <article className="featured-candidate-card">
              <img
                className="featured-candidate-image"
                src="https://upload.wikimedia.org/wikipedia/commons/8/81/Rabiu_Kwankwaso_%28cropped%29.jpg"
                alt="Rabiu Musa Kwankwaso"
                loading="lazy"
              />
              <div className="featured-candidate-copy">
                <span className="featured-candidate-role">Vice-Presidential Candidate</span>
                <h3>Rabiu Musa Kwankwaso</h3>
                <p>Named by the NDC as its vice-presidential candidate for the 2027 general election.</p>
                <small className="featured-candidate-credit">
                  Photo: <a href="https://commons.wikimedia.org/wiki/File:Rabiu_Kwankwaso_(cropped).jpg" target="_blank" rel="noreferrer">Voice of America / Wikimedia Commons</a> · Public domain in the United States
                </small>
              </div>
            </article>
          </div>

          <p className="featured-leadership-source">
            Candidate roles: <a href="https://www.channelstv.com/2026/10/25/ndc-unveils-campaign-council-names-dickson-obi-kwankwaso-as-members/" target="_blank" rel="noreferrer">NDC campaign council announcement, reported by Channels Television on 25 October 2026</a>.
          </p>
        </section>

        <section className="services-section section-wrap" id="services">
          <div className="services-heading">
            <div>
              <div className="eyebrow eyebrow-muted"><span /> PLATFORM SERVICES</div>
              <h2>The services visitors came here to find.</h2>
              <p>Four key service areas, brought together in one accessible digital experience.</p>
            </div>
            <span className="services-count">04 CORE SERVICES</span>
          </div>

          <div className="service-grid">
            <a className="service-card" href="#membership-registration">
              <span className="service-icon"><Users size={22} /></span>
              <span className="service-number">01 / MEMBERSHIP</span>
              <h3>Become a member</h3>
              <p>Explore the proposed membership registration process and the information required to get started.</p>
              <span className="service-action">Explore registration <ArrowUpRight size={16} /></span>
            </a>
            <a className="service-card" href="#youth-registration">
              <span className="service-icon"><GraduationCap size={22} /></span>
              <span className="service-number">02 / YOUTH</span>
              <h3>Youth registration</h3>
              <p>A dedicated entry point for young people interested in the organisation’s youth structure.</p>
              <span className="service-action">Explore youth registration <ArrowUpRight size={16} /></span>
            </a>
            <a className="service-card" href="#opportunities">
              <span className="service-icon"><BriefcaseBusiness size={22} /></span>
              <span className="service-number">03 / OPPORTUNITIES</span>
              <h3>Jobs, grants and learning</h3>
              <p>A central place to browse employment, grant, scholarship and skills-development categories.</p>
              <span className="service-action">Browse opportunities <ArrowUpRight size={16} /></span>
            </a>
            <a className="service-card" href="#pvc-guide">
              <span className="service-icon"><MapPin size={22} /></span>
              <span className="service-number">04 / PVC & LOCATIONS</span>
              <h3>PVC and location guide</h3>
              <p>Find official voter-service guidance, registration-centre links and polling-unit information.</p>
              <span className="service-action">View PVC resources <ArrowUpRight size={16} /></span>
            </a>
          </div>
        </section>

        <section className="registration-section" id="registration">
          <div className="section-wrap">
            <div className="services-heading">
              <div>
                <div className="eyebrow"><span /> JOINING THE ORGANISATION</div>
                <h2>Membership starts with a simple process.</h2>
                <p>These forms demonstrate the proposed registration experience. They do not submit or store personal information.</p>
              </div>
              <span className="services-count services-count-light">FORM PREVIEW</span>
            </div>

            <div className="registration-grid">
              <div id="membership-registration">
                <DemoRegistrationForm
                  title="NDC membership"
                  description="A proposed registration flow for people who wish to register as members."
                />
              </div>
              <div id="youth-registration">
                <DemoRegistrationForm
                  title="NDC youth registration"
                  description="A separate proposed registration flow for young people interested in the youth structure."
                />
              </div>
            </div>
            <p className="registration-disclaimer">
              The organisation must confirm eligibility rules, consent wording, privacy terms and the authorised registration process before these forms are connected to a live database.
            </p>
          </div>
        </section>

        <section className="opportunities-section section-wrap" id="opportunities">
          <div className="services-heading">
            <div>
              <div className="eyebrow eyebrow-muted"><span /> OPPORTUNITIES HUB</div>
              <h2>Find opportunities in one place.</h2>
              <p>A proposed directory for verified opportunities from approved organisations and programme partners.</p>
            </div>
            <span className="services-count">DIRECTORY PREVIEW</span>
          </div>

          <div className="opportunity-grid">
            <article className="opportunity-card">
              <span className="service-icon"><BriefcaseBusiness size={22} /></span>
              <span className="service-kicker">CAREER</span>
              <h3>Job opportunities</h3>
              <p>Browse employment notices, application requirements and closing dates when verified listings are published.</p>
              <span className="opportunity-status">Listings to be added</span>
            </article>
            <article className="opportunity-card">
              <span className="service-icon"><Landmark size={22} /></span>
              <span className="service-kicker">FUNDING</span>
              <h3>Grants and support</h3>
              <p>Discover eligible grant programmes, funding information and official application links.</p>
              <span className="opportunity-status">Listings to be added</span>
            </article>
            <article className="opportunity-card">
              <span className="service-icon"><GraduationCap size={22} /></span>
              <span className="service-kicker">LEARNING</span>
              <h3>Scholarships and training</h3>
              <p>Find scholarships, vocational training and skills-development opportunities.</p>
              <span className="opportunity-status">Listings to be added</span>
            </article>
          </div>
          <div className="opportunity-note">
            <CheckCircle2 size={18} />
            Opportunity listings will include the provider, eligibility criteria, deadline and official application link. No unverified vacancies or grants are displayed in this preview.
          </div>
        </section>

        <section className="pvc-section" id="pvc-guide">
          <div className="section-wrap">
            <div className="pvc-heading">
              <div>
                <div className="eyebrow eyebrow-light"><span /> PVC INFORMATION CENTRE</div>
                <h2>Access voter services through official INEC channels.</h2>
                <p>Use the official resources below for registration status, PVC services and location information. NDC does not issue PVCs.</p>
              </div>
              <div className="pvc-badge"><ShieldCheck size={17} /> OFFICIAL RESOURCE LINKS</div>
            </div>

            <div className="pvc-resource-grid">
              <a href="https://cvr.inecnigeria.org/public/getStarted" target="_blank" rel="noreferrer" className="pvc-resource-card">
                <span className="pvc-resource-number">01</span>
                <h3>Voter registration and PVC services</h3>
                <p>Visit INEC’s Continuous Voter Registration portal for available voter services and current status.</p>
                <span>Open INEC portal <ExternalLink size={15} /></span>
              </a>
              <a href="https://cvr.inecnigeria.org/pu_locator" target="_blank" rel="noreferrer" className="pvc-resource-card">
                <span className="pvc-resource-number">02</span>
                <h3>Find a polling unit</h3>
                <p>Use the official locator to look up polling-unit information and location guidance.</p>
                <span>Open polling-unit locator <ExternalLink size={15} /></span>
              </a>
              <a href="https://inecnigeria.org/press/get-your-downloadable-pvc" target="_blank" rel="noreferrer" className="pvc-resource-card">
                <span className="pvc-resource-number">03</span>
                <h3>Downloadable PVC guidance</h3>
                <p>Read INEC’s instructions for eligible downloadable PVC applications.</p>
                <span>Read INEC guidance <ExternalLink size={15} /></span>
              </a>
            </div>
            <div className="pvc-note">
              <MapPin size={18} />
              Need an in-person service? Use the INEC portal to check available registration centres and confirm the correct location before travelling.
            </div>
          </div>
        </section>

        <section className="about-section section-wrap" id="about">
          <div className="section-heading">
            <div className="eyebrow eyebrow-muted"><span /> ABOUT THE PLATFORM</div>
            <h2>One place for the information that matters.</h2>
          </div>
          <div className="about-content">
            <p className="about-lede">
              The NDC Digital Platform is being designed as a clear, accessible public resource for membership services, youth registration, opportunity information, policy resources and verified announcements.
            </p>
            <div className="about-points">
              <div><CheckCircle2 size={18} /><span>Membership and youth registration pathways.</span></div>
              <div><CheckCircle2 size={18} /><span>Organised opportunity and public information directory.</span></div>
              <div><CheckCircle2 size={18} /><span>Mobile-friendly access to official voter-service resources.</span></div>
            </div>
          </div>
        </section>

        <section className="agenda-section" id="agenda">
          <div className="section-wrap">
            <div className="agenda-heading">
              <div>
                <div className="eyebrow"><span /> POLICY INFORMATION</div>
                <h2>Explore the policy areas.</h2>
                <p>Browse the subject areas planned for the policy library. Full descriptions and documents will be added after review and approval.</p>
              </div>
              <a className="text-link" href="#contact">Request more information <ArrowUpRight size={17} /></a>
            </div>

            <div className="policy-grid">
              {policyAreas.map((area) => {
                const Icon = area.icon;
                return (
                  <article className="policy-card" key={area.number}>
                    <div className="policy-card-top">
                      <span className="policy-icon"><Icon size={22} strokeWidth={1.8} /></span>
                      <span className="policy-number">{area.number}</span>
                    </div>
                    <h3>{area.title}</h3>
                    <p>{area.description}</p>
                    <span className="policy-status">Draft topic · awaiting approved content</span>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <RegionalExplorer />

        <section className="updates-section section-wrap" id="updates">
          <div className="updates-heading">
            <div>
              <div className="eyebrow eyebrow-muted"><span /> NEWSROOM</div>
              <h2>Latest updates.</h2>
              <p>Announcements and public statements will be published here with clear dates and source details.</p>
            </div>
            <span className="updates-label"><CalendarDays size={16} /> PUBLIC UPDATES</span>
          </div>
          <div className="empty-updates">
            <span className="empty-icon"><FileText size={25} /></span>
            <div>
              <h3>No verified announcements have been added yet.</h3>
              <p>This preview does not contain invented news or event listings. Once authorised content is supplied, updates can be published through the administration dashboard.</p>
            </div>
            <ChevronDown className="empty-chevron" size={20} />
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <div>
              <div className="eyebrow eyebrow-light"><span /> CONTACT AND INFORMATION</div>
              <h2>Need verified information?</h2>
              <p>Official addresses, telephone numbers, email contacts and state-office details will be displayed here after confirmation.</p>
            </div>
            <div className="contact-card">
              <div className="contact-card-icon"><Mail size={21} /></div>
              <div><strong>Official contact details</strong><span>Awaiting confirmation from the organisation</span></div>
              <ArrowUpRight size={19} />
            </div>
          </div>
        </section>
      </main>

    </div>
  );
}

export default App;
