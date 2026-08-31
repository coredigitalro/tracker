"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Program", sub: "săptămână & faze" },
  { href: "/gym", label: "Sală", sub: "antrenamente & corp" },
  { href: "/business", label: "Business", sub: "clienți & venituri" },
  { href: "/sanatate", label: "Sănătate", sub: "jurnal observații" },
  { href: "/chat", label: "Chat", sub: "asistent AI" },
  { href: "/date", label: "Date", sub: "backup & memorie" },
];

export default function NavRail() {
  const pathname = usePathname();

  return (
    <nav className="md:w-56 shrink-0 border-b md:border-b-0 md:border-r border-line bg-paper-raised md:min-h-screen">
      <div className="px-5 pt-6 pb-4 md:pb-8">
        <span className="font-display italic text-2xl tracking-tight text-ink">
          Regim
        </span>
        <p className="text-[13px] text-ink-faint mt-1 leading-snug">
          Toamna 2026
        </p>
      </div>
      <ul className="flex flex-wrap md:flex-col px-3 pb-4 md:pb-6 gap-1">
        {LINKS.map((link) => {
          const active =
            link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
          return (
            <li key={link.href} className="md:flex-none">
              <Link
                href={link.href}
                className={`block rounded-md px-3 py-2 transition-colors ${
                  active
                    ? "bg-ink text-paper"
                    : "text-ink-soft hover:bg-line/40 hover:text-ink"
                }`}
              >
                <span className="block text-[14px] font-medium leading-tight">
                  {link.label}
                </span>
                <span
                  className={`hidden md:block text-[12px] mt-0.5 leading-tight ${
                    active ? "text-paper/70" : "text-ink-faint"
                  }`}
                >
                  {link.sub}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
