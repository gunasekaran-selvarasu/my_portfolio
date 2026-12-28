'use client';

import { useState } from 'react';
import { m as motion, AnimatePresence } from 'framer-motion';
import { Calendar, ChevronDown, ChevronUp, ExternalLink, GraduationCap, MapPin } from 'lucide-react';
import SectionHeading from './SectionHeading';

interface Position {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
  tech: string[];
  product?: { name: string; url: string };
}

export default function Experience() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const experiences: Position[] = [
    {
      role: 'Software Developer',
      company: 'Sirasoft Consultancy Pvt Ltd',
      period: 'Sep 2026 – Present',
      location: 'Chennai, India',
      summary: 'Working on FSqlStudio (FSQL), a modern SQL IDE that gives teams direct, read-only access to Oracle Fusion Cloud data.',
      bullets: [
        'Developing FSqlStudio, a web and desktop product for writing, running, and exporting SQL queries against Oracle Fusion.',
        'Working across the stack with React.js, TypeScript, Redux Toolkit, Ant Design, and Tailwind CSS on the frontend, and Node.js, Express.js, MySQL, and the Qdrant vector database on the backend.',
        'Building with REST APIs and JWT-based authentication.'
      ],
      tech: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Qdrant', 'TypeScript', 'Redux Toolkit', 'Ant Design', 'Tailwind CSS', 'JWT', 'REST APIs'],
      product: { name: 'FSqlStudio', url: 'https://fsql.sirasoft.tech/' }
    },
    {
      role: 'Senior Software Engineer',
      company: 'Doodleblue Innovations',
      period: 'Jun 2025 – Apr 2026',
      location: 'Chennai, India',
      summary: 'Led engineering squads delivering fullstack TypeScript web applications, scalable Node.js/Express REST microservices, and modular React/Ant Design frontends.',
      bullets: [
        'Headed full-stack squads, mentoring engineers on end-to-end TypeScript, Node.js API best practices, and clean architecture.',
        'Designed and integrated resilient RESTful microservices using Node.js, Express, and MongoDB, optimizing database querying and data pipelines.',
        'Implemented secure stateless authentication using JWT and OAuth 2.0 with automated token refresh cycles and role-based permissions.',
        'Established modular React + TS enterprise architectures using Ant Design & Tailwind CSS, boosting development cycle velocity by 30%.',
        'Spearheaded state management pipelines using Redux Toolkit to seamlessly synchronize real-time data flows between client and backend.'
      ],
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'TypeScript', 'Redux Toolkit', 'Ant Design', 'Tailwind CSS', 'JWT', 'REST APIs']
    },
    {
      role: 'Software Developer',
      company: 'W2S Solutions',
      period: 'Jan 2024 – May 2025',
      location: 'Chennai, India',
      summary: 'Engineered cloud-native full-stack client and server applications, focusing on Next.js SSR, MySQL database schemas, and automated AWS DevOps pipelines.',
      bullets: [
        'Architected full-featured cloud SaaS applications using Next.js (SSR / Server Components) and Node.js backend services.',
        'Designed high-traffic relational MySQL database schemas, indexing strategies, and multi-tenancy auth flows with secure JWT session management.',
        'Optimized AWS cloud infrastructure (S3 bucket configurations, CloudFront CDN caching, EC2 provisioning) reducing hosting cost metrics.',
        'Integrated automated CI/CD workflows utilizing GitHub Actions for rapid deployments, reducing release cycles down to minutes.'
      ],
      tech: ['Next.js', 'React.js', 'Node.js', 'MySQL', 'MongoDB', 'AWS', 'EC2', 'S3', 'GitHub Actions', 'JWT', 'SSR']
    },
    {
      role: 'Senior Programmer Analyst',
      company: 'Genxlead Solutions',
      period: 'Nov 2023 – Dec 2023',
      location: 'Chennai, India',
      summary: 'Provided fast-paced full-stack technical consulting, database migrations, and cloud solutions for rapid business milestone executions.',
      bullets: [
        'Executed client consultations to identify system bottlenecks and establish immediate full-stack feature delivery plans.',
        'Refactored legacy backend routes and frontend scripts into modern, typed TypeScript and modular REST API services.',
        'Leveraged AWS cloud configurations (including Route 53 routing tables and Amplify deployments) to decrease latency metrics.'
      ],
      tech: ['TypeScript', 'Node.js', 'JavaScript', 'AWS Amplify', 'Route 53', 'REST APIs', 'MySQL']
    },
    {
      role: 'Programmer Analyst',
      company: 'Touchmark Descience',
      period: 'Aug 2020 – Aug 2023',
      location: 'Chennai, India',
      summary: 'Delivered multiple full-stack client platforms, engineered transactional payment pipelines, and achieved critical performance optimizations.',
      bullets: [
        '3-year tenure delivering end-to-end React/Node.js web applications, ensuring high accessibility (a11y) standards and responsive scaling with Material UI and Tailwind CSS.',
        'Integrated multi-currency payment checkouts (RazorPay and PayPal) with backend webhooks for secure transactional validation and database logging.',
        'Configured multi-tier AWS deployments including Route 53 domain mappings, S3 static assets, and basic AWS WAF firewalls.',
        'Achieved a 35%+ average performance boost on core web vitals through bundle analysis, database query indexing, and caching.'
      ],
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'Material UI', 'Tailwind CSS', 'AWS', 'RazorPay', 'PayPal']
    }
  ];

  const education = [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'E.G.S. Pillay Engineering College (Autonomous)',
      result: 'CGPA 8.95 out of 10, First Class with Distinction'
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'E.G.S. Pillay Arts and Science College',
      result: '79.5%, First Class'
    }
  ];

  const toggleAccordion = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section id="experience" className="scroll-mt-20 py-20 lg:py-28" aria-label="Work Experience and Career History">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading label="Experience" title="Where I've" accent="worked">
          Five roles since August 2020, all in Chennai.
        </SectionHeading>

        {/* Vertical Timeline */}
        <div className="mx-auto max-w-4xl space-y-8 border-l-2 border-line pl-8 md:pl-10">
          {experiences.map((exp, index) => {
            const isExpanded = expandedIndex === index;
            const contentId = `exp-content-${index}`;
            const headerId = `exp-header-${index}`;

            return (
              <div key={index} data-reveal="up" className="relative">
                {/* Timeline Marker, centred on the line */}
                <div
                  className={`${index === 0 ? 'ping isolate' : ''} absolute -left-[45px] md:-left-[53px] top-5 h-6 w-6 rounded-full border-2 transition-colors duration-300 ${isExpanded
                    ? 'brand-gradient border-transparent'
                    : 'bg-card border-line'
                    }`}
                  aria-hidden="true"
                />

                {/* Experience Card */}
                <div className="surface">
                  {/* Header Row (Accessible Toggle) */}
                  <button
                    id={headerId}
                    type="button"
                    onClick={() => toggleAccordion(index)}
                    aria-expanded={isExpanded}
                    aria-controls={contentId}
                    className="relative flex w-full cursor-pointer flex-col gap-4 rounded-[1.25rem] p-6 text-left md:flex-row md:items-center md:justify-between"
                  >
                    <div className="space-y-1 pr-10 md:pr-0">
                      <h3 className="text-xl font-bold text-ink">{exp.role}</h3>
                      <p className="font-medium text-link">{exp.company}</p>
                    </div>

                    <div className="flex flex-col gap-2 text-sm text-ink-soft sm:flex-row sm:items-center sm:gap-4">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                        {exp.location}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line bg-well text-ink-soft max-md:absolute max-md:top-6 max-md:right-6">
                        {isExpanded ? <ChevronUp className="h-4 w-4" aria-hidden="true" /> : <ChevronDown className="h-4 w-4" aria-hidden="true" />}
                      </span>
                    </div>
                  </button>

                  {/* Summary / Expandable Area */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        id={contentId}
                        role="region"
                        aria-labelledby={headerId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                      >
                        <div className="space-y-4 px-6 pb-6">
                          <p className="leading-relaxed text-ink">
                            {exp.summary}
                          </p>

                          <ul className="space-y-2.5">
                            {exp.bullets.map((bullet, bIndex) => (
                              <li key={bIndex} className="flex items-start gap-2.5 leading-relaxed text-ink-soft">
                                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-link" aria-hidden="true" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>

                          {exp.product && (
                            <a
                              href={exp.product.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-sm font-semibold text-link hover:underline"
                              aria-label={`Visit ${exp.product.name} (opens in new tab)`}
                            >
                              <span>Visit {exp.product.name}</span>
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}

                          {/* Tech Stack */}
                          <div className="flex flex-wrap gap-2 pt-2">
                            {exp.tech.map((t, tIndex) => (
                              <span key={tIndex} className="chip text-ink">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>

        {/* Education */}
        <h3 className="mt-16 mb-6 text-center text-3xl font-black text-ink">Education</h3>
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          {education.map((edu) => (
            <div key={edu.degree} data-reveal="up" className="surface group p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl brand-gradient text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                <GraduationCap className="h-6 w-6" aria-hidden="true" />
              </span>
              <h4 className="mt-5 text-lg font-bold text-ink">{edu.degree}</h4>
              <p className="mt-1 text-ink-soft">{edu.institution}</p>
              <p className="mt-3 font-medium text-ink">{edu.result}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
