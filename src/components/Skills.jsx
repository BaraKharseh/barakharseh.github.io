const skillGroups = [
  {
    category: "Languages",
    items: "Python, JavaScript, SQL, Java, R, HTML/CSS",
  },
  {
    category: "Frameworks & Testing",
    items: "React, Django, Flask, Tailwind CSS, Celery, PyTest, JUnit",
  },
  {
    category: "ML & Data",
    items: "Pandas, NumPy, Scikit-learn, XGBoost, SHAP",
  },
  {
    category: "Tools & Infrastructure",
    items: "PostgreSQL, REST APIs, Docker, Nginx, Git, Linux/Unix, SLURM, Jupyter",
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="scroll-mt-20 py-8 border-t border-zinc-200 dark:border-zinc-800"
    >
      <h2 className="section-label">Skills</h2>
      <dl className="space-y-3 text-sm">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="flex flex-col sm:flex-row sm:gap-4"
          >
            <dt className="font-medium sm:w-44 shrink-0">{group.category}</dt>
            <dd className="text-zinc-600 dark:text-zinc-400">{group.items}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default Skills;
