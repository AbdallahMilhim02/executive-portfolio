"use client";

import Image from "next/image";
import Link from "next/link";
import { useContact } from "./ContactProvider";
import { profile } from "@/lib/profile";
import { Monogram } from "./Monogram";
import { showNowSection } from "@/lib/data";

const allLinks = [
  { href: "/#capabilities", label: "Capabilities" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/#now", label: "Now" },
  { href: "/#background", label: "Background" },
];
const links = allLinks.filter((l) => showNowSection || l.href !== "/#now");

export function Navbar({ photoSrc }: { photoSrc: string | null }) {
  const { open } = useContact();
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/70 bg-white/80 backdrop-blur dark:border-zinc-800/70 dark:bg-zinc-950/80">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-2.5 font-serif text-lg tracking-tight">
          {photoSrc ? (
            <Image
              src={photoSrc}
              alt=""
              width={56}
              height={56}
              priority
              className="h-7 w-7 shrink-0 rounded-full object-cover ring-1 ring-zinc-200 dark:ring-zinc-700"
            />
          ) : (
            <Monogram />
          )}
          {profile.name}
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hidden rounded-md px-3 py-1.5 text-zinc-600 transition hover:text-zinc-950 sm:block dark:text-zinc-400 dark:hover:text-white">
              {l.label}
            </Link>
          ))}
          <button onClick={open} className="ml-2 rounded-md bg-zinc-900 px-3 py-1.5 font-medium text-white transition hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200">
            Contact
          </button>
        </nav>
      </div>
    </header>
  );
}
