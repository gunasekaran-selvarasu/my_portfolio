import { CircleCheck, Cloud, Database, MonitorSmartphone, ShieldCheck } from 'lucide-react';
import SectionHeading from './SectionHeading';

const services = [
  {
    title: 'Frontend',
    Icon: MonitorSmartphone,
    tile: 'from-indigo-500 to-indigo-700',
    description: 'Fast interfaces with React.js and Next.js, typed end to end with TypeScript.',
    points: ['Server-side rendering and SEO', 'Component libraries with Tailwind CSS, Material UI and Ant Design', 'State management with Redux Toolkit'],
  },
  {
    title: 'Backend and data',
    Icon: Database,
    tile: 'from-blue-500 to-blue-700',
    description: 'REST APIs with Node.js and Express, backed by MySQL or MongoDB.',
    points: ['Relational schemas and indexing', 'MongoDB aggregation pipelines', 'API contracts and middleware'],
  },
  {
    title: 'Sign-in and payments',
    Icon: ShieldCheck,
    tile: 'from-purple-500 to-purple-700',
    description: 'Secure accounts and checkouts that hold up in production.',
    points: ['JWT with refresh rotation', 'OAuth 2.0 with Google and GitHub, OTP and MFA', 'RazorPay and PayPal webhooks'],
  },
  {
    title: 'Cloud and team leadership',
    Icon: Cloud,
    tile: 'from-sky-600 to-indigo-600',
    description: 'AWS deployments, and engineering squads that ship on them.',
    points: ['EC2, S3, CloudFront, Route 53 and Amplify', 'CI/CD with GitHub Actions', 'Mentoring, architecture and code reviews'],
  },
];

export default function Services() {
  return (
    <section id="cloud" className="scroll-mt-20 py-20 lg:py-28" aria-label="Services">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading label="Services" title="What I can" accent="build for you">
          From a single feature to a full product, including the cloud it runs on.
        </SectionHeading>

        <ul className="grid gap-6 md:grid-cols-2">
          {services.map(({ title, Icon, tile, description, points }, index) => (
            <li key={title} data-tilt data-reveal={index % 2 ? 'right' : 'left'} className="surface shine group p-6 sm:p-8">
              <span className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br text-white transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-6 ${tile}`}>
                <Icon className="h-7 w-7" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-2xl font-bold">{title}</h3>
              <p className="mt-2 text-ink-soft">{description}</p>
              <ul className="mt-5 space-y-2.5">
                {points.map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-link" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
