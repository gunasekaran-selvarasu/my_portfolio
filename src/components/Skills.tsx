import { ExternalLink } from 'lucide-react';
import SectionHeading from './SectionHeading';

const skillGroups = [
  { name: 'Frontend', skills: ['React.js', 'Next.js (SSR)', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Material UI', 'Ant Design', 'Redux Toolkit'] },
  { name: 'Backend and data', skills: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB', 'MySQL'] },
  { name: 'Security and payments', skills: ['JWT', 'OAuth 2.0', 'OTP and MFA', 'RazorPay', 'PayPal'] },
  { name: 'Cloud and delivery', skills: ['EC2', 'S3', 'Amplify', 'CloudFront', 'Route 53', 'WAF', 'GitHub Actions', 'Git'] },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 py-20 lg:py-28" aria-label="Technical Skills and Fullstack Architecture">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading label="Skills" title="What I" accent="work with">
          The tools I use to take a product from database schema to finished interface.
        </SectionHeading>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <dl data-reveal="left" className="surface divide-y divide-line px-6 sm:px-8">
            {skillGroups.map((group) => (
              <div key={group.name} className="grid gap-3 py-6 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6 lg:py-7">
                <dt className="text-lg font-bold">{group.name}</dt>
                <dd className="flex flex-wrap content-start items-start gap-2">
                  {group.skills.map((skill) => (
                    <span key={skill} className="chip skill-chip text-[15px]">{skill}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>

          <div data-reveal="right" className="surface flex flex-col items-center p-6 text-center">
            <h3 className="text-xl font-bold">AWS Certified Cloud Practitioner</h3>
            <p className="mt-1 text-ink-soft">Issued by Amazon Web Services</p>
            {/* The Credly badge draws dark text on a transparent page, so it always gets a white background */}
            <div className="mt-5 min-h-[270px] w-full max-w-[300px] overflow-hidden rounded-xl bg-white" style={{ colorScheme: 'light' }}>
              <iframe
                src="https://www.credly.com/embedded_badge/da73f66c-5901-455c-a2c6-0748ee3e55af"
                width="300"
                height="270"
                title="AWS Certified Cloud Practitioner Credly Verification Badge"
                loading="lazy"
                className="w-full border-0"
                scrolling="no"
              />
            </div>
            <a
              href="https://www.credly.com/badges/da73f66c-5901-455c-a2c6-0748ee3e55af/public_url"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary mt-5 w-full"
              aria-label="Verify AWS Cloud Practitioner Credential on Credly (opens in new tab)"
            >
              Verify credential
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
