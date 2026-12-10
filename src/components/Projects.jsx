const projects = [
  {
    title: "LLM Classifier for Student Survey Responses",
    description:
      "Built the data preprocessing pipeline for a 4-person ML project predicting which LLM (ChatGPT, Claude, or Gemini) a student is describing across 825 survey responses. Combined TF-IDF text features, Likert ratings, and one-hot multi-select features with student-grouped splits to prevent data leakage; the best model (Random Forest) reached 72% held-out accuracy over Logistic Regression and Neural Network baselines.",
    tech: ["Python", "Scikit-learn", "NLP", "TF-IDF"],
  },
  {
    title: "SciRef",
    description:
      "Full-stack web app that generates customizable scientific references from journal URLs.",
    tech: ["React", "Flask", "Tailwind CSS", "JavaScript"],
    url: "https://github.com/tkharseh/sci-ref",
  },
  {
    title: "Clinic Management System",
    description:
      "Terminal clinic management app with 50+ commands for appointments, prescriptions, and scheduling.",
    tech: ["Java", "Clean Architecture", "MVC"],
    url: "https://github.com/The-CSC207-Group/Project207",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="scroll-mt-20 py-8 border-t border-zinc-200 dark:border-zinc-800"
    >
      <h2 className="section-label">Projects</h2>
      <ul className="space-y-6">
        {projects.map((project) => (
          <li key={project.title}>
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="group block"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-medium group-hover:underline underline-offset-4">
                    {project.title}
                  </h3>
                  <span className="text-zinc-400 shrink-0" aria-hidden="true">
                    ↗
                  </span>
                </div>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {project.description}
                </p>
                {project.tech && (
                  <ul
                    className="mt-2.5 flex flex-wrap gap-1.5"
                    aria-label="Tools used"
                  >
                    {project.tech.map((tool) => (
                      <li key={tool} className="tech-tag">
                        {tool}
                      </li>
                    ))}
                  </ul>
                )}
              </a>
            ) : (
              <div>
                <h3 className="font-medium">{project.title}</h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {project.description}
                </p>
                {project.tech && (
                  <ul
                    className="mt-2.5 flex flex-wrap gap-1.5"
                    aria-label="Tools used"
                  >
                    {project.tech.map((tool) => (
                      <li key={tool} className="tech-tag">
                        {tool}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Projects;
