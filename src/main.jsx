import React from 'react';
import { createRoot } from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import {
  ArrowUpRight,
  Code2,
  Database,
  Mail,
  Server,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import './styles.css';

const projects = [
  {
    title: 'iStudio By SPVI',
    category: 'Apple Premium Reseller',
    image: '/projects/istudio-by-spvi.jpg',
    url: 'https://www.istudiobyspvi.com/',
    summary:
      'Retail commerce platform for Apple products and accessories, supporting a polished product discovery and shopping experience.',
    tags: ['eCommerce', 'Retail', 'Catalog'],
    stack: ['NestJS', 'Vue', 'CMS', 'Postgres', 'Redis', '2C2P', 'KBank', 'Mailchimp', 'S3', 'AWS'],
  },
  {
    title: 'Pre Order by SPVI',
    category: 'Reservation Flow',
    image: '/projects/preorder-by-spvi.jpg',
    url: 'https://preorder.istudiobyspvi.com/',
    summary:
      'Pre-order platform that helps customers reserve high-demand Apple launches before products officially arrive in stores.',
    tags: ['Booking', 'Launch', 'Operations'],
    stack: ['Lambda', 'Serverless', 'DynamoDB', 'CMS', 'NestJS', 'Postgres', 'Mailchimp', 'S3'],
  },
  {
    title: 'Jim Thompson',
    category: 'Luxury Commerce',
    image: '/projects/jim-thompson.jpg',
    url: 'https://www.jimthompson.com/',
    summary:
      'Elegant storefront for Thai silk, fashion, home decor, and brand storytelling across a premium global audience.',
    tags: ['Commerce', 'CMS', 'Luxury'],
    stack: ['NestJS', 'Postgres', 'CMS', 'SMS Service', 'Stripe', 'PayPal'],
  },
  {
    title: 'Jim Thompson Fabric',
    category: 'Textile Catalog',
    image: '/projects/jim-thompson-fabric.jpg',
    url: 'https://www.jimthompsonfabrics.com/',
    summary:
      'Fabric discovery experience for premium patterns, materials, and collections used by designers and trade customers.',
    tags: ['Catalog', 'Search', 'B2B'],
    stack: ['NestJS', 'Directus', 'Postgres', 'Nuxt'],
  },
  {
    title: 'The Touch Clinic',
    category: 'Wellness Platform',
    image: '/projects/the-touch-clinic.jpg',
    url: 'https://www.thetouchexclusive.com/',
    summary:
      'Service-focused clinic website supporting treatment discovery for skincare, beauty, wellness, and anti-aging customers.',
    tags: ['Services', 'Content', 'Clinic'],
    stack: ['NestJS', 'Product Service', 'YouTube API', 'Import', 'Export', 'MongoDB'],
  },
  {
    title: 'True Shopping',
    category: 'Online Retail',
    image: '/projects/true-shopping.jpg',
    url: 'https://www.true-shopping.com/',
    summary:
      'Retail platform connecting TV shopping, online commerce, and product operations for a broad Thai customer base.',
    tags: ['Marketplace', 'Retail', 'Media'],
    stack: ['Vue', 'NestJS', 'User System', 'Frontend', 'Backend'],
  },
  {
    title: 'Tourism Thailand',
    category: 'Travel Discovery',
    image: '/projects/tourism-thailand.jpg',
    url: 'https://www.tourismthailand.org/',
    summary:
      'Destination platform for discovering Thai culture, cities, beaches, events, and practical travel inspiration.',
    tags: ['Travel', 'Content', 'Discovery'],
    stack: ['Data Integration', 'PHP', 'MariaDB'],
  },
  {
    title: 'Todo Angular Go',
    category: 'Personal Project',
    url: 'https://todo-angular-go-frontend.vercel.app/',
    summary:
      'Personal todo application built to practice a full-stack workflow with an Angular frontend and Go-powered back-end services.',
    tags: ['Personal', 'Productivity', 'Full Stack'],
    stack: ['Angular', 'Go', 'Vercel', 'REST API'],
    preview: 'todo',
  },
];

const strengths = [
  {
    icon: Server,
    title: 'Back-end systems',
    text: 'APIs, integrations, and workflows built for stable day-to-day operations.',
  },
  {
    icon: Database,
    title: 'Commerce logic',
    text: 'Product catalogs, order journeys, and business rules that need to stay consistent.',
  },
  {
    icon: ShieldCheck,
    title: 'Production mindset',
    text: 'Maintainable code, practical architecture, and deployable increments.',
  },
];

function App() {
  return (
    <>
      <main>
        <header className="site-header">
          <a className="brand" href="#top" aria-label="Thanawat Pibunnirote home">
            TP
          </a>
          <nav aria-label="Primary navigation">
            <a href="#work">Work</a>
            <a href="#expertise">Expertise</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="eyebrow">
              <Sparkles size={16} aria-hidden="true" />
              Back-End Developer
            </p>
            <h1>Thanawat Pibunnirote</h1>
            <p className="intro">
              I build reliable back-end platforms for commerce, service, travel, and digital
              product teams, with a focus on clean systems that keep user experiences fast and
              dependable.
            </p>
            <div className="hero-actions">
              <a className="primary-action" href="#work">
                View work <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a className="secondary-action" href="#contact">
                Contact
              </a>
            </div>
          </div>

          <aside className="hero-panel" aria-label="Profile highlights">
            <div>
              <span>8</span>
              <p>featured projects</p>
            </div>
            <div>
              <span>API</span>
              <p>system-first mindset</p>
            </div>
            <div>
              <span>TH</span>
              <p>Thailand-based developer</p>
            </div>
          </aside>
        </section>

        <section className="expertise" id="expertise">
          <div className="section-heading">
            <p className="eyebrow">Expertise</p>
            <h2>Quiet infrastructure for visible products.</h2>
          </div>
          <div className="strength-grid">
            {strengths.map((item) => {
              const Icon = item.icon;
              return (
                <article className="strength" key={item.title}>
                  <Icon size={24} aria-hidden="true" />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="work" id="work">
          <div className="section-heading">
            <p className="eyebrow">Selected Work</p>
            <h2>Projects across commerce, services, tourism, retail operations, and personal product work.</h2>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <a className="project-image" href={project.url} target="_blank" rel="noreferrer">
                  {project.image ? (
                    <img src={project.image} alt={`${project.title} website screenshot`} loading="lazy" />
                  ) : (
                    <div className="todo-preview" aria-hidden="true">
                      <div className="todo-window">
                        <span />
                        <span />
                        <span />
                      </div>
                      <div className="todo-lines">
                        <span className="done">Build Angular UI</span>
                        <span>Connect Go API</span>
                        <span>Ship on Vercel</span>
                      </div>
                    </div>
                  )}
                </a>
                <div className="project-body">
                  <div>
                    <p className="project-category">{project.category}</p>
                    <h3>{project.title}</h3>
                  </div>
                  <p>{project.summary}</p>
                  <div className="stack-group" aria-label={`${project.title} technology stack`}>
                    <p>Technology Stack</p>
                    <div className="stack-tags">
                      {project.stack.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </div>
                  <div className="project-footer">
                    <div className="tags" aria-label={`${project.title} tags`}>
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <a
                      className="visit-link"
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Visit ${project.title}`}
                    >
                      <ArrowUpRight size={20} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact" id="contact">
          <div>
            <p className="eyebrow">Contact</p>
            <h2>Let’s build something steady, useful, and ready for real users.</h2>
          </div>
          <a className="contact-card" href="mailto:p.thanawats@gmail.com">
            <Mail size={20} aria-hidden="true" />
            <span>p.thanawats@gmail.com</span>
            <Code2 size={20} aria-hidden="true" />
          </a>
        </section>
      </main>
      <Analytics />
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
