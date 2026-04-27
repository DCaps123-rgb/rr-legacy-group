'use client';

import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-obsidian border-t border-cool-gray/10">
      <div className="container mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-muted-gold to-electric-blue rounded-lg flex items-center justify-center">
                <span className="text-obsidian font-bold text-lg">RR</span>
              </div>
              <div>
                <div className="font-semibold text-soft-white text-sm">
                  RR Legacy Group
                </div>
              </div>
            </div>
            <p className="text-cool-gray/70 text-sm leading-relaxed">
              Building advanced ventures, proprietary systems, and intelligent
              commercial infrastructure.
            </p>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-soft-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              {['About', 'Ventures', 'Systems', 'Philosophy'].map((item) => (
                <li key={item}>
                  <Link
                    href={`#${item.toLowerCase()}`}
                    className="text-cool-gray/80 hover:text-muted-gold text-sm transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ventures */}
          <div>
            <h3 className="text-soft-white font-semibold mb-4">Ventures</h3>
            <ul className="space-y-2">
              {['HyperFlow AI', 'AutoIntel', 'Development Vision'].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-cool-gray/80 hover:text-muted-gold text-sm transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-soft-white font-semibold mb-4">Connect</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="mailto:contact@rrlegacygroup.com"
                  className="text-cool-gray/80 hover:text-muted-gold text-sm transition-colors"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-cool-gray/80 hover:text-muted-gold text-sm transition-colors"
                >
                  Partnerships
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-cool-gray/80 hover:text-muted-gold text-sm transition-colors"
                >
                  Careers
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-cool-gray/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-cool-gray/60 text-sm">
            © {currentYear} RR Legacy Group. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-cool-gray/60 hover:text-muted-gold text-sm transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-cool-gray/60 hover:text-muted-gold text-sm transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
