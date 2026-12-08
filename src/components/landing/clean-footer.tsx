import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { CuteCatMascot } from "@/components/ui/cute-illustrations";

const FOOTER_GROUPS = [
  {
    title: "Platform",
    links: [
      { label: "Campus Feed", href: "/feeds" },
      { label: "Academic Vault", href: "/academics" },
      { label: "Campus Courses", href: "/courses" },
      { label: "Campus Match", href: "/dating" },
      { label: "1,350+ Colleges", href: "/colleges" },
      { label: "Clubs & Hubs", href: "/communities" },
    ],
  },
  {
    title: "Ecosystem",
    links: [
      { label: "DSALoop (DSA & System Design)", href: "https://dsaloop.campusloop.space" },
      { label: "Opportunities", href: "https://opportunities.campusloop.space" },
      { label: "baby (Calm AI Journal)", href: "https://baby.campusloop.space" },
      { label: "About baby", href: "https://baby.campusloop.space/about" },
      { label: "Campus AI Assistant", href: "/ai" },
      { label: "Developer & MCP Portal", href: "/developer" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Student Safety", href: "/safety" },
      { label: "Contact Us", href: "/contact" },
      { label: "Pitch Deck", href: "/pitch" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Help & FAQs", href: "/help" },
      { label: "Request College Hub", href: "/college-request" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Visual Sitemap", href: "/sitemap" },
    ],
  },
] as const;

export function CleanFooter() {
  return (
    <footer className="border-t border-border/40 bg-background text-foreground select-none">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
          {/* Brand info */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <div className="size-8.5 rounded-2xl bg-canvas/50 border border-border/70 flex items-center justify-center transition-ui duration-300 group-hover:scale-105 group-hover:-rotate-3 shadow-2xs">
                <CuteCatMascot size={30} />
              </div>
              <span className="font-heading text-lg font-bold tracking-tight text-foreground">
                Campus<span className="text-primary font-bold">Loop</span>
              </span>
            </Link>

            <p className="mt-3.5 max-w-sm text-xs leading-relaxed text-muted-foreground">
              Where your campus actually talks. One connected digital home for college life in India. Candid discussions, 45,000+ peer notes &amp; PYQs, and student communities across 1,350+ colleges.
            </p>

            <div className="mt-4 flex items-center gap-2 text-[11px] font-medium text-muted-foreground">
              <ShieldCheck className="size-3.5 text-primary" />
              <span>100% Gated by Institutional Student Email &amp; ID</span>
            </div>

            {/* Social channels with official priorities: Instagram > LinkedIn > X > Discord */}
            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
              <a
                href="https://www.instagram.com/campusloop.space/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-bold hover:bg-primary/20 transition-colors shadow-2xs"
                aria-label="Instagram @campusloop.space (Highlighted)"
              >
                <span>Instagram</span>
                <span className="text-[10px] opacity-75">@campusloop.space</span>
              </a>
              <span className="text-muted-foreground/40 hidden sm:inline">•</span>
              <a
                href="https://www.linkedin.com/company/mycampusloop/?viewAsMember=true"
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground hover:text-foreground font-semibold transition-colors"
                aria-label="LinkedIn CampusLoop"
              >
                LinkedIn
              </a>
              <span className="text-muted-foreground/40 hidden sm:inline">•</span>
              <a
                href="https://x.com/company/mycampusloop/"
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground hover:text-foreground font-semibold transition-colors"
                aria-label="X @mycampusloop"
              >
                X (Twitter)
              </a>
              <span className="text-muted-foreground/40 hidden sm:inline">•</span>
              <a
                href="https://discord.gg/j5kVeK4e8r"
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground hover:text-foreground font-semibold transition-colors"
                aria-label="Discord CampusLoop community"
              >
                Discord
              </a>
            </div>
          </div>

          {/* Grouped Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.title}>
                <p className="text-xs font-black uppercase tracking-wider text-foreground">
                  {group.title}
                </p>
                <ul className="mt-3.5 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      {link.href.startsWith("http") ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="size-3 opacity-0 -translate-x-1 translate-y-1 transition-ui group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0" />
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="group inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="size-3 opacity-0 -translate-x-1 translate-y-1 transition-ui group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0" />
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-muted-foreground">
          <p>© {new Date().getFullYear()} CampusLoop. Founded at BIT Mesra. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-foreground transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">
              Terms
            </Link>
            <Link href="/sitemap" className="hover:text-foreground transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
