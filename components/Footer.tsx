import Link from 'next/link'

const footerLinks = {
  company: [
    { href: '/about', label: 'About Us' },
    { href: '/services', label: 'Services' },
    { href: '/process', label: 'Process' },
    { href: '/contact', label: 'Contact' },
  ],
  legal: [
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms & Conditions' },
  ],
  resources: [
    { href: '/industries', label: 'Industries' },
    { href: '/technologies', label: 'Technologies' },
  ],
}

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-secondary-dark via-secondary to-secondary-dark text-gray-300 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-white font-heading font-extrabold text-2xl mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Visionic Technologies
            </h3>
            <p className="text-sm mb-4 font-semibold text-blue-200">
              Vision. Innovation. Reality.
            </p>
            <p className="text-sm text-gray-400 leading-relaxed">
              Enterprise-grade digital solutions for your business.
            </p>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white transition-colors hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 mb-6">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div>
              <h4 className="text-white font-semibold mb-2">Contact</h4>
              <a
                href="mailto:hello@visionictech.com"
                className="text-sm hover:text-white transition-colors font-semibold text-blue-200 hover:text-accent-light"
              >
                hello@visionictech.com
              </a>
              <p className="text-sm mt-2">India • Global Delivery</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Visionic Technologies. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

