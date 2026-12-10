import { useEffect, useState } from "react";
import Theme from "./Theme";

const links = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-black/80 backdrop-blur-sm">
      <div className="max-w-2xl mx-auto px-6 py-5 flex items-center justify-between">
        <a href="#home" className="text-sm font-medium">
          BK
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="link-muted">
              {link.name}
            </a>
          ))}
          <Theme />
        </nav>

        <div className="flex items-center gap-4 md:hidden">
          <Theme />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="text-sm link-muted cursor-pointer"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open && (
        <nav className="md:hidden border-t border-zinc-200 dark:border-zinc-800 px-6 py-4 space-y-3 text-sm">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block link-muted"
            >
              {link.name}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Navbar;
