const links = [
  { label: "GitHub", href: "https://github.com/0505Keitan" },
  { label: "X", href: "https://x.com/0505Keitan" },
];

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-neutral-100 px-4 py-8">
      <div className="flex items-center justify-between text-sm text-neutral-400">
        <span>&copy; {new Date().getFullYear()} 0505Keitan</span>
        <nav className="flex gap-4">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
