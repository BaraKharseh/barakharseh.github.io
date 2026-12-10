const experience = [
  {
    role: "Full-stack Software Developer Intern",
    org: "SickKids",
    period: "May 2024 - May 2025",
    description: (
      <>
        Designed, built, and launched CAPYBARA, a clinical validation portal for
        pathologists at SickKids, Mount Sinai, and Aga Khan Nairobi to evaluate
        whether{" "}
        <a
          href="https://otter.ccm.sickkids.ca/app/"
          target="_blank"
          rel="noreferrer"
          className="link-inline inline-flex items-center gap-0.5"
        >
          OTTER
          <span className="text-zinc-400 no-underline" aria-hidden="true">
            ↗
          </span>
        </a>{" "}
        (an AI tumour-classification app used by 40+ institutions in 10+
        countries) is ready for bedside clinical use. Built APIs linking both
        systems so clinicians can upload de-identified patient metadata, slide
        scans, and TPM files, trigger OTTER inference automatically, review
        their data side by side with OTTER&apos;s prediction, and log their
        ICD-O diagnosis and agreement, scaling to 400+ patient files in 8
        months under research ethics constraints. Also pair-programmed with a
        senior ML scientist on OTTER itself, owning its PDF export,
        data-sharing, and usage analytics features, and partnered directly with
        pathologists from demos through staging and production releases.
      </>
    ),
    tech: ["Python", "Django", "PostgreSQL", "REST APIs", "Docker", "Nginx", "SQL"],
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="scroll-mt-20 py-8 border-t border-zinc-200 dark:border-zinc-800"
    >
      <h2 className="section-label">Experience</h2>
      <ul className="space-y-8">
        {experience.map((item) => (
          <li key={`${item.role}-${item.org}`}>
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <h3 className="font-medium">
                {item.role}
                <span className="text-zinc-500 dark:text-zinc-400 font-normal">
                  {" "}
                  · {item.org}
                </span>
              </h3>
              <span className="text-sm text-zinc-500 dark:text-zinc-400 shrink-0">
                {item.period}
              </span>
            </div>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {item.description}
            </p>
            <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tools used">
              {item.tech.map((tool) => (
                <li key={tool} className="tech-tag">
                  {tool}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Experience;
