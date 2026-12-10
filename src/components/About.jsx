import profilePic from "../images/profile.jpg";

const About = () => {
  return (
    <section
      id="about"
      className="scroll-mt-20 py-8 border-t border-zinc-200 dark:border-zinc-800"
    >
      <h2 className="section-label">About</h2>
      <div className="flex flex-col sm:flex-row gap-8 items-center">
        <img
          src={profilePic}
          alt="Bara Kharseh"
          width={200}
          height={200}
          className="w-44 h-44 sm:w-48 sm:h-48 rounded-md object-cover shrink-0"
        />
        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
          I graduated with High Distinction from the University of Toronto in
          June 2026 with an HBSc in Computer Science and Human Biology (GPA
          3.90, Dean&apos;s List every year). I&apos;ve designed and shipped
          clinical web software and AI tools at SickKids and conducted research
          in cancer genomics and neurophysiology. I&apos;m looking for full-time
          roles building reliable, user-facing software and AI products in
          health tech and biotech. In my free time, I play soccer, train
          calisthenics, and read a lot. Feel free to reach out by{" "}
          <a href="mailto:bkharseh@gmail.com" className="link-inline">
            email
          </a>{" "}
          or on{" "}
          <a
            href="https://www.linkedin.com/in/barakharseh/"
            target="_blank"
            rel="noreferrer"
            className="link-inline"
          >
            LinkedIn
          </a>
          .
        </p>
      </div>
    </section>
  );
};

export default About;
