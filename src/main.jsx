import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight, Github, Linkedin, Mail, MapPin,
  Code2, Smartphone, Server, Layers3, X
} from 'lucide-react';
import './style.css';

const projects = [
  {
    name: 'MiniStore Management',
    type: 'Retail Operations Platform',
    category: 'IN ACTIVE USE',
    description:
      'MiniStore connects the checkout counter to inventory, purchasing, and cash management. Staff can scan items and record sales, while owners can see what sold, what needs restocking, and what customers still owe in one dashboard.',
    tags: ['Go', 'React', 'MySQL', 'REST API'],
    wideGallery: true,
    images: [
      { src: '/images/ministore/dashboard.webp', caption: 'Owner dashboard · Sales, low stock, and receivables' },
      { src: '/images/ministore/checkout.webp', caption: 'Point of sale · Barcode search and checkout' },
      { src: '/images/ministore/inventory.webp', caption: 'Inventory · Stock balances and movement history' },
    ],
    detailsTitle: 'Operational highlights',
    details: [
      'Ring up items by barcode, record cash or credit sales, and track installments against customer balances.',
      'Follow stock from supplier order and goods receipt through sales, returns, and stock counts.',
      'Track cash movements by shift and reconcile the till at closing.',
      'Prevent duplicate checkouts on retries with idempotency keys and control staff access with operation-level permissions.',
    ],
    note: 'Delivered and in active use. Screenshots show sample figures from the product guide.',
  },
  {
    name: 'Eazim',
    type: 'Production E-commerce Application',
    category: 'PROFESSIONAL EXPERIENCE',
    description:
      'A commerce platform combining mobile shopping experiences, backend services, and administrative tools to support product management, orders, payments, and fulfillment.',
    role:
      'Contributed to mobile application development, backend APIs, CMS functionality, payment integrations, and order fulfillment workflows.',
    tags: ['React Native', 'Node.js', 'MySQL', 'Vue.js', 'Payment Integration'],
    images: [
      { src: '/images/eazim/mobile-home.png', caption: 'Mobile application' },
      { src: '/images/eazim/mobile-product.png', caption: 'Product experience' },
      { src: '/images/eazim/mobile-commission.png', caption: 'Additional feature' },
      { src: '/images/eazim/cms-dashboard.png', caption: 'Admin CMS' },
    ],
    details: [
      'Mobile application development with React Native',
      'REST API and backend development with Node.js',
      'CMS and administrative workflow development',
      'Payment integrations including QRIS, credit cards, BCA, and Virtual Accounts',
      'Payment callback and webhook processing',
      'Order status handling and duplicate transaction safeguards',
      'Inventory, warehouse, and delivery workflow integration',
    ],
    note: 'PT Bangkit Sukses Sejahtera · Aug 2020 – Nov 2026',
  },
  {
    name: 'Organo',
    type: 'Production E-commerce Application',
    category: 'PROFESSIONAL EXPERIENCE',
    description:
      'A mobile commerce application supported by backend services and administrative systems, with business workflows and integration capabilities.',
    role:
      'Contributed to mobile development, backend services, business features, API integration, and application maintenance.',
    tags: ['React Native', 'Node.js', 'MySQL', 'Vue.js'],
    images: [
      { src: '/images/organo/mobile-home.png', caption: 'Mobile application' },
      { src: '/images/organo/mobile-product.png', caption: 'Product experience' },
      { src: '/images/organo/mobile-feature.png', caption: 'Application feature' },
    ],
    details: [
      'Cross-platform mobile application development',
      'Backend REST API development',
      'Database-driven business workflows',
      'Integration between mobile applications and backend services',
      'Application maintenance and production support',
    ],
    note: 'PT Bangkit Sukses Sejahtera · Aug 2020 – Nov 2026',
  },
  {
    name: 'RentApp',
    type: 'Rental Marketplace · Personal Project',
    category: 'PERSONAL PROJECT',
    description:
      'A rental marketplace concept connecting product owners and renters through listings, rental schedules, transactions, and communication.',
    role:
      'Designed and developed the mobile experience and backend workflows for a rental marketplace.',
    tags: ['React Native', 'Node.js', 'MySQL', 'WebSocket'],
    images: [
      { src: '/images/rentapp/1.jpeg', caption: 'Mobile application' },
      { src: '/images/rentapp/2.jpeg', caption: 'Product experience' },
      { src: '/images/rentapp/3.jpeg', caption: 'Checkout process' },
      { src: '/images/rentapp/6.jpeg', caption: 'Payment process' },
      { src: '/images/rentapp/9.jpeg', caption: 'Renter experience' },
      { src: '/images/rentapp/11.jpeg', caption: 'Lender experience' },
      { src: '/images/rentapp/10.jpeg', caption: 'Chat functionality' },
      { src: '/images/rentapp/12.jpeg', caption: 'Community features' },
      { src: '/images/rentapp/13.jpeg', caption: 'Wallet' },
    ],
    details: [
      'Product listing and category management',
      'Product image handling',
      'Location-based search and radius filtering',
      'Rental scheduling and booking workflows',
      'Midtrans or Xendit payment integration',
      'Chat between renters and lenders',
      'Review and rating workflows',
    ],
    note: 'Personal development project',
  },
];
const archivedProjects = [
  {
    name: 'Exglo',
    tech: ['React Native', 'Node.js', 'MySQL', 'Vue.js'],
    category: 'Admin CMS, Mobile, Backend System, Payment Integration & Delivery Workflow',
  },
  {
    name: 'Cangkel',
    tech: ['React Native', 'Node.js', 'MySQL', 'Vue.js'],
    category: 'Admin CMS, Mobile, Backend System, Payment Integration & Delivery Workflow',
  },
  {
    name: 'Sevensense',
    tech: ['React Native', 'Node.js', 'MySQL', 'Vue.js'],
    category: 'Admin CMS, Mobile, Backend System, Payment Integration & Delivery Workflow',
  },
  {
    name: 'MyMozza',
    tech: ['React Native', 'Node.js', 'MySQL', 'Vue.js'],
    category: 'Admin CMS, Mobile, Backend System, Payment Integration & Delivery Workflow',
  },
  {
    name: 'HRMS & Payroll',
    tech: ['Golang', 'Vue.js', 'MongoDB'],
    category: 'Enterprise System',
  },
  {
    name: 'Network Monitoring System',
    tech: ['PHP', 'MySQL'],
    category: 'Backend System',
  },
  {
    name: 'Decision Support System',
    tech: ['PHP', 'MySQL'],
    category: 'Enterprise System',
  },
  {
    name: 'De-SABAK',
    tech: ['Java', 'Android', 'Web'],
    category: 'Web & Mobile',
  },
  {
    name: 'Tabloid Pulsa',
    tech: ['Java', 'Android'],
    category: 'Mobile Application',
  },
  {
    name: 'RTV Mobile',
    tech: ['Swift', 'Android'],
    category: 'Mobile Application',
  },
  {
    name: 'Dealer Management System',
    tech: ['C#', 'SQL Server'],
    category: 'Enterprise System',
  },
  {
    name: 'SIS',
    tech: ['Java', 'Database'],
    category: 'Information System',
  },
];
const skillGroups = [
  {
    title: 'Backend Development',
    description: 'Backend services, APIs and application logic.',
    skills: [
      'Node.js',
      'Golang',
      'PHP',
      'Java',
      'REST APIs'
    ]
  },
  {
    title: 'Frontend Development',
    description: 'Web applications and user interfaces.',
    skills: [
      'React',
      'Vue.js',
      'JavaScript',
      'jQuery',
      'Bootstrap'
    ]
  },
  {
    title: 'Mobile Development',
    description: 'Cross-platform and native mobile applications.',
    skills: [
      'React Native',
      'Android',
      'Swift',
      'iOS'
    ]
  },
  {
    title: 'Database & Storage',
    description: 'Relational and document-based databases.',
    skills: [
      'MySQL',
      'MongoDB',
      'Oracle',
      'PostgreSQL',
      'SQL Server'
    ]
  },
  {
    title: 'Integration & Tools',
    description: 'Payment systems, integrations and development tools.',
    skills: [
      'Payment Integration',
      'Webhook',
      'Git',
      'API Integration'
    ]
  }
];

const experience = [
  {
    role: 'Software Engineer',
    company: 'PT Bangkit Sukses Sejahtera',
    dates: 'Aug 2020 — Nov 2026',
    detail:
      'E-commerce mobile applications, backend services, admin CMS, payment integrations, shipping integrations, and production support.',
  },
  {
    role: 'Senior Software Engineer',
    company: 'WTN EACIIT Vyasa Pte. Ltd.',
    dates: 'Nov 2018 — Aug 2020',
    detail:
      'HRMS, payroll, and staffing systems using Golang, Vue.js, and MongoDB.',
  },
  {
    role: 'Senior Software Engineer',
    company: 'PT Madina Mitra Teknik',
    dates: 'Jul 2015 — Nov 2018',
    detail:
      'Network monitoring, decision support, and web, JavaFX, and Android application development. Best Employee of the Year 2016.',
  },
  {
    role: 'Independent IT Consultant / Freelance',
    company: 'Independent',
    dates: 'Apr 2015 — Jul 2015',
    detail:
      'Web platforms, Android applications, service platforms, and native iOS development.',
  },
  {
    role: 'Senior Software Engineer',
    company: 'PT Media Andalan Bersama',
    dates: 'Oct 2014 — Apr 2015',
    detail: 'Android Native and iOS application development.',
  },
  {
    role: 'Software Engineer',
    company: 'PT Indomedia Group Pratama',
    dates: 'Jan 2010 — Oct 2014',
    detail:
      'Web and Android development, Java Struts 2 backend services, and Oracle transaction logging.',
  },
  {
    role: 'Junior Software Engineer',
    company: 'PT Bedaplus Solution',
    dates: 'Feb 2008 — Jan 2010',
    detail: 'Java, C# applications, and SQL Server.',
  },
  {
    role: 'Junior Software Engineer',
    company: 'PT EDI Indonesia',
    dates: 'Nov 2007 — Feb 2008',
    detail: 'Reporting solutions using Crystal Reports and Microsoft Access.',
  },
];


function ProjectCard({ project, index, onOpen }) {
  return (
    <article className="project-showcase">
      <div className="project-showcase-header">
        <div>
          <div className="project-index">
            0{index + 1} <Layers3 size={16} />
          </div>
          <h3>{project.name}</h3>
          <div className="project-type">{project.type}</div>
        </div>
        <span className="project-status">{project.category}</span>
      </div>

      <p className="project-description">{project.description}</p>

      {project.images?.length > 0 && (
        <div className={project.wideGallery ? 'project-gallery project-gallery-wide' : 'project-gallery'}>
          {project.images.map((image) => (
            <figure
              className="project-image clickable-image"
              key={image.src}
              onClick={() => onOpen(project, image)}
            >
              <img
                src={image.src}
                alt={`${project.name} - ${image.caption}`}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <figcaption>
                {image.caption} <ArrowUpRight size={14} />
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {project.role && (
        <div className="project-contribution">
          <h4>My contribution</h4>
          <p>{project.role}</p>
        </div>
      )}

      {project.details?.length > 0 && (
        <div className="project-details">
          <h4>{project.detailsTitle ?? 'Technical contributions'}</h4>
          <ul>
            {project.details.slice(0, 4).map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </div>
      )}

      {project.tags?.length > 0 && (
        <div className="tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      )}

      {project.note && <div className="project-note">{project.note}</div>}

      {project.details?.length > 0 && (
        <button
          className="project-detail-button"
          onClick={() => onOpen(project)}
        >
          Explore project <ArrowUpRight size={16} />
        </button>
      )}
    </article>
  );
}

function ProjectModal({ project, image, onClose }) {
  if (!project) return null;

  return (
    <div
      className="project-modal-overlay"
      onClick={onClose}
    >
      <div
        className="project-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Close project details"
        >
          <X size={22} />
        </button>

        {image ? (
          <>
            <div className="modal-eyebrow">{project.category}</div>
            <h2>{project.name}</h2>
            <div className="modal-image-view">
              <img src={image.src} alt={image.caption} />
            </div>
            <p className="modal-image-caption">{image.caption}</p>
          </>
        ) : (
          <>
            <div className="modal-eyebrow">{project.category}</div>
            <h2>{project.name}</h2>
            <p className="modal-project-type">{project.type}</p>

            <p className="modal-description">{project.description}</p>

            {project.role && (
              <div className="modal-block">
                <h3>My role</h3>
                <p>{project.role}</p>
              </div>
            )}

            <div className="modal-block">
              <h3>{project.detailsTitle ?? 'Technical contributions'}</h3>
              <ul>
                {project.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </div>

            <div className="modal-block">
              <h3>Technology stack</h3>
              <div className="tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>

            <div className="modal-block">
              <h3>Project context</h3>
              <p>{project.note}</p>
            </div>

            <div className="modal-gallery">
              {project.images.map((img) => (
                <figure key={img.src}>
                  <img src={img.src} alt={img.caption} />
                  <figcaption>{img.caption}</figcaption>
                </figure>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
function ProjectArchive() {
  return (
    <section id="archive" className="archive-section">
      <div className="archive-heading">
        <span className="section-label">
          ADDITIONAL PROJECT EXPERIENCE
        </span>

        <h2>More projects across my career.</h2>

        <p>
          A collection of systems and applications I have
          contributed to across different domains,
          technologies and platforms.
        </p>
      </div>

      <div className="archive-grid">
        {archivedProjects.map((project, index) => (
          <article className="archive-card" key={project.name}>
            <span className="archive-number">
              {String(index + 1).padStart(2, '0')}
            </span>

            <div className="archive-content">
              <span className="archive-category">
                {project.category}
              </span>

              <h3>{project.name}</h3>

              <div className="archive-tech">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>

            <span className="archive-arrow">↗</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  const openProject = (project, image = null) => {
    setSelectedProject(project);
    setSelectedImage(image);
  };

  const closeProject = () => {
    setSelectedProject(null);
    setSelectedImage(null);
  };

  return (
    <>
      <header className="topbar">
        <a className="brand" href="#home">AR<span>.</span></a>

        <nav>
          <a href="#about">About</a>
          <a href="#projects">Featured</a>
          <a href="#archive">Archive</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="nav-cta" href="mailto:achdanronawijaya@gmail.com">
          Let's talk <ArrowUpRight size={16} />
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="dot" /> OPEN TO OPPORTUNITIES
            </div>

            <h1>
              Senior Software
              <br />
              Engineer <span>building across the stack.</span>
            </h1>

            <p className="lead">
              19 years of software engineering experience in backend
              systems, full-stack development, and mobile applications.
              I build business applications, integrations, and
              production-ready software that solve real-world problems.
            </p>

            <div className="hero-buttons">
              <a className="button primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>

              <a
                className="button secondary"
                href="mailto:achdanronawijaya@gmail.com"
              >
                Contact me <Mail size={17} />
              </a>
            </div>

            <div className="location">
              <MapPin size={15} />
              Indonesia · Open to remote, hybrid & onsite
            </div>
          </div>

          <div className="hero-panel">
            <div className="panel-top">
              <span>ENGINEERING / PROFILE</span>
              <span>01 — 04</span>
            </div>

            <div className="code-card">
              <div className="window-dots"><i /><i /><i /></div>
              <pre><code>
                <span className="code-purple">const</span> engineer = {'{'}<br />
                name: <span className="code-green">"Achdan"</span>,<br />
                role: <span className="code-green">"Senior Engineer"</span>,<br />
                focus: [<br />
                <span className="code-green">"Backend"</span>,<br />
                <span className="code-green">"Full Stack"</span>,<br />
                <span className="code-green">"Mobile"</span><br />
                ],<br />
                mindset: <span className="code-green">"Build. Learn. Deliver."</span><br />
                {' }'};<br />
              </code></pre>
            </div>

            <div className="panel-foot">
              <div>
                <strong>19+</strong>
                <small>Years experience</small>
              </div>

              <div>
                <strong>3</strong>
                <small>Core disciplines</small>
              </div>

              <div>
                <strong>8+</strong>
                <small>Tech ecosystems</small>
              </div>
            </div>
          </div>
        </section>
        <section className="section" id="about">
          <div className="section-heading">
            <div className="eyebrow">01 / ABOUT</div>
            <h2>
              From business problems
              <br />
              to <span>working software.</span>
            </h2>
          </div>

          <div className="about-text">
            <p>
              I am a software engineer with 19 years of experience
              building and maintaining software across a variety of
              business domains, platforms, and technology stacks.
            </p>

            <p>
              Throughout my career, I have worked on backend services,
              web applications, mobile apps, enterprise systems,
              e-commerce platforms, payment integrations, and
              business process automation. My experience spans
              development, system integration, production support,
              and delivering software that supports real business operations.
            </p>

            <p>
              I approach development by understanding business
              requirements, translating them into practical technical
              solutions, and building systems that are maintainable
              and reliable. I am comfortable working across different
              layers of an application and collaborating to deliver
              end-to-end solutions.
            </p>

            <p>
              My current focus is on backend and full-stack engineering,
              while leveraging my broader experience in web and
              mobile development to build complete software solutions.
            </p>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-heading">
            <div className="eyebrow">02 / SELECTED WORK</div>
            <h2>Projects &amp; <span>experience.</span></h2>
            <p className="section-sub">
              Production applications and personal projects covering mobile,
              backend systems, and business workflows.
            </p>
          </div>

          <div className="project-showcase-list">
            {projects.map((project, index) => (
              <ProjectCard
                project={project}
                index={index}
                key={project.name}
                onOpen={openProject}
              />
            ))}
          </div>
        </section>
        <ProjectArchive />
        <section className="section" id="services">
          <div className="section-heading">
            <div className="eyebrow">03 / WHAT I DO</div>
            <h2>Areas of <span>expertise.</span></h2>
          </div>

          <div className="services-grid">
            <article>
              <Server />
              <h3>Backend Engineering</h3>
              <p>
                APIs, business logic, database-driven systems, integrations,
                and backend services.
              </p>
            </article>

            <article>
              <Code2 />
              <h3>Full Stack Development</h3>
              <p>
                Web interfaces and administrative tools integrated with
                backend systems.
              </p>
            </article>

            <article>
              <Smartphone />
              <h3>Mobile Applications</h3>
              <p>
                Cross-platform and native mobile development, API integration,
                and release support.
              </p>
            </article>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-heading">
            <div className="eyebrow">04 / TOOLKIT</div>
            <h2>
              Technologies I <span>work with.</span>
            </h2>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <div className="skill-group" key={group.title}>
                <div className="skill-group-number">
                  0{index + 1}
                </div>

                <h3>{group.title}</h3>

                <p>{group.description}</p>

                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-heading">
            <div className="eyebrow">05 / CAREER</div>
            <h2>Professional <span>journey.</span></h2>
          </div>

          <div className="timeline">
            {experience.map((item) => (
              <article
                className="timeline-item"
                key={item.company + item.dates}
              >
                <div className="timeline-marker" />
                <div className="timeline-content">
                  <div className="timeline-date">{item.dates}</div>
                  <h3>{item.role}</h3>
                  <div className="company">{item.company}</div>
                  <p>{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="eyebrow">06 / GET IN TOUCH</div>
          <h2>Let's build something<br /><span>meaningful.</span></h2>
          <p>
            I'm open to opportunities, collaborations, and conversations
            about software engineering.
          </p>

          <div className="contact-links">
            <a href="mailto:achdanronawijaya@gmail.com">
              <Mail /> Email <ArrowUpRight />
            </a>
            <a
              href="https://www.linkedin.com/in/achdan-rona-91896955/"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin /> LinkedIn <ArrowUpRight />
            </a>
            <a
              href="https://github.com/WaEman"
              target="_blank"
              rel="noreferrer"
            >
              <Github /> GitHub <ArrowUpRight />
            </a>
          </div>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} Achdan Ronawijaya</span>
        <span>Designed &amp; built with care.</span>
      </footer>
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          image={selectedImage}
          onClose={closeProject}
        />
      )}
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
