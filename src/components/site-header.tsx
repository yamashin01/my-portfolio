import Link from "next/link";
import { siteConfig } from "@/config/site";

const navItems = [
  { href: "/works", label: "Works" },
  { href: "/posts", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-black/10 dark:border-white/15">
      <nav
        aria-label="メインメニュー"
        className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-4"
      >
        <Link href="/" className="font-bold">
          {siteConfig.name}
        </Link>
        <ul className="flex gap-5 text-sm">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="hover:underline">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
