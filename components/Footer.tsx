import Link from "next/link";
import { BookOpen, Github, Twitter, Mail } from "lucide-react";

const FOOTER_LINKS = {
  Catalog:   [
    { label: "Browse All",    href: "/catalog"                       },
    { label: "Engineering",   href: "/catalog?subject=Engineering"   },
    { label: "Sciences",      href: "/catalog?subject=Sciences"      },
    { label: "Literature",    href: "/catalog?subject=Literature"    },
    { label: "Law",           href: "/catalog?subject=Law"           },
  ],
  Resources: [
    { label: "Digital Library",    href: "/catalog?format=ebook"   },
    { label: "New Arrivals",       href: "/catalog?sort=year_new"  },
    { label: "Help & Support",     href: "#"                        },
    { label: "Library Hours",      href: "#"                        },
  ],
  Connect: [
    { label: "GitHub",   href: "https://github.com",  external: true },
    { label: "Twitter",  href: "https://twitter.com", external: true },
    { label: "Contact",  href: "mailto:library@uni.edu"              },
  ],
};

export function Footer() {
  return (
    <footer
      role="contentinfo"
      className="border-t mt-20"
      style={{ borderColor: "var(--border)", background: "var(--bg-surface)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 mb-4 group"
              aria-label="UniLib — Home"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: "var(--accent)" }}
                aria-hidden
              >
                <BookOpen size={16} className="text-white" />
              </div>
              <span
                className="font-display text-xl font-semibold"
                style={{ color: "var(--text-primary)" }}
              >
                Uni<span style={{ color: "var(--accent)" }}>Lib</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs"
              style={{ color: "var(--text-muted)" }}>
              Modern university library portal. Search, browse, and reserve from
              thousands of academic titles.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3 mt-4">
              {[
                { icon: Github,  href: "https://github.com",        label: "GitHub"  },
                { icon: Twitter, href: "https://twitter.com",       label: "Twitter" },
                { icon: Mail,    href: "mailto:library@uni.edu",    label: "Email"   },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="w-8 h-8 rounded-lg flex items-center justify-center border transition-all hover:scale-110 hover:border-[var(--accent)]"
                  style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h3
                className="text-xs font-semibold uppercase tracking-widest mb-4"
                style={{ color: "var(--text-muted)" }}
              >
                {title}
              </h3>
              <ul className="flex flex-col gap-2.5" role="list">
                {links.map(({ label, href, external }: any) => (
                  <li key={label}>
                    <Link
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="text-sm transition-colors hover:text-[var(--accent)]"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-12 pt-6 border-t"
          style={{ borderColor: "var(--border)" }}
        >
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            © {new Date().getFullYear()} UniLib. Built with Next.js &amp; Open
            Library API. For educational use.
          </p>
          <div className="flex items-center gap-4">
            {["Privacy Policy", "Terms of Use", "Accessibility"].map((item) => (
              <Link
                key={item}
                href="#"
                className="text-xs transition-colors hover:text-[var(--accent)]"
                style={{ color: "var(--text-muted)" }}
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
