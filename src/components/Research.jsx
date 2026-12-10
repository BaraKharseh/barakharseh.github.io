const research = [
  {
    role: "Neurophysiology Research Student",
    org: "Krembil Brain Institute",
    period: "Aug 2025 - Present",
    description:
      "Analyzed 30+ Parkinson's deep brain stimulation recordings to measure beta frequency shifts in the subthalamic nucleus during an auditory cognitive task. Co-authoring a manuscript in preparation for journal submission.",
    tech: ["Python"],
  },
  {
    role: "Cancer Genomics Research Student",
    org: "SickKids",
    period: "Sep 2024 - May 2025",
    description:
      "Led a 13,313-sample childhood cancer analysis, building gene co-essentiality networks and interpretable tumour classification models to identify novel gene targets. Presented at the Temerty Faculty of Medicine Research Showcase.",
    tech: ["Python", "Pandas", "PyVis", "XGBoost", "SHAP", "SLURM"],
  },
];

const Research = () => {
  return (
    <section
      id="research"
      className="scroll-mt-20 py-8 border-t border-zinc-200 dark:border-zinc-800"
    >
      <h2 className="section-label">Research</h2>
      <ul className="space-y-8">
        {research.map((item) => (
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

export default Research;
