const links = [
  { label: "GitHub", href: "https://github.com/BaraKharseh", external: true },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/barakharseh/",
    external: true,
  },
  { label: "Email", href: "mailto:bkharseh@gmail.com", external: false },
  {
    label: "Resume",
    href: `${import.meta.env.BASE_URL}Bara_Kharseh_2026_Resume.pdf`,
    external: true,
  },
];

const Home = () => {
  return (
    <section id="home" className="scroll-mt-20 pt-32 pb-8">
      <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
        Bara Kharseh
      </h1>
      <p className="mt-3 text-zinc-600 dark:text-zinc-400 leading-relaxed">
        Full-Stack Software Engineer · AI/ML in Healthcare
      </p>
      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            {...(link.external
              ? { target: "_blank", rel: "noreferrer" }
              : {})}
            className="link-muted underline-offset-4 hover:underline"
          >
            {link.label}
          </a>
        ))}
      </div>
    </section>
  );
};

export default Home;
