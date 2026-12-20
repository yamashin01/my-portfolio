import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Contact" };

// 問い合わせフォームは送信先のサーバーが必要になるため、フェーズ1ではリンクだけにしています。
export default function ContactPage() {
  const { contact, links } = siteConfig;

  return (
    <div>
      <h1 className="text-2xl font-bold">Contact</h1>
      <p className="mt-4 leading-relaxed">{contact.message}</p>

      <ul className="mt-6 space-y-3">
        {contact.email && (
          <li>
            <a href={`mailto:${contact.email}`} className="underline">
              {contact.email}
            </a>
          </li>
        )}
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="underline" target="_blank" rel="noreferrer">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
