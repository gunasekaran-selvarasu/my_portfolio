interface SectionHeadingProps {
  label: string;
  title: string;
  /** Last part of the title, drawn in the brand gradient */
  accent: string;
  children?: React.ReactNode;
}

export default function SectionHeading({ label, title, accent, children }: SectionHeadingProps) {
  return (
    <div data-reveal="up" className="mx-auto mb-12 max-w-3xl text-center lg:mb-16">
      <p className="mb-4 inline-block rounded-full bg-link/10 px-4 py-1.5 text-sm font-bold text-link">{label}</p>
      <h2 className="text-4xl leading-tight font-black tracking-tight text-balance sm:text-5xl lg:text-6xl">
        {title} <span className="text-gradient">{accent}</span>
      </h2>
      {children && <p className="mt-4 text-lg text-pretty text-ink-soft">{children}</p>}
    </div>
  );
}
