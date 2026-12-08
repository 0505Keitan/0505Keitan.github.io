import Link from "next/link";

const nav = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
];

export default function Header() {
  return (
    <header className="mx-auto flex max-w-4xl items-center justify-between px-4 pt-8">
      <Link href="/" className="text-sm font-semibold tracking-tight no-underline">
        0505Keitan
      </Link>
      <nav className="flex gap-4">
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="text-sm text-neutral-400 hover:text-neutral-900 transition-colors no-underline"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
