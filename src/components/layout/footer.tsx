
import Link from 'next/link';
import { Github, Twitter, Linkedin, Bot } from 'lucide-react';

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Contact Us', href: '/contact' },
  { name: 'Blog', href: '/blog' },
  { name: 'Dashboard', href: '/dashboard' },
];

const resourcesLinks = [
  { name: 'Support', href: '#' },
  { name: 'FAQs', href: '#' },
  { name: 'Privacy Policy', href: '#' },
  { name: 'Terms of Service', href: '#' },
];

const socialLinks = [
    { name: 'GitHub', href: '#', icon: <Github className="w-6 h-6" /> },
    { name: 'Twitter', href: '#', icon: <Twitter className="w-6 h-6" /> },
    { name: 'LinkedIn', href: '#', icon: <Linkedin className="w-6 h-6" /> },
]

export default function Footer() {
  return (
    <footer className="bg-muted text-muted-foreground border-t">
      <div className="container mx-auto py-12 px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Branding */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Bot className="w-8 h-8 text-primary" />
              <h3 className="text-2xl font-bold text-foreground">
                AB ToolKit
              </h3>
            </Link>
            <p className="text-sm leading-relaxed">
              Innovating for a better tomorrow. We are committed to delivering high-quality AI-powered SEO tools that empower businesses and individuals.
            </p>
            <div className="flex space-x-5 pt-2">
                {socialLinks.map((social) => (
                    <a key={social.name} href={social.href} className="text-muted-foreground hover:text-primary transition-transform transform hover:scale-110">
                        {social.icon}
                    </a>
                ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-foreground">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map(link => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-primary hover:underline">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-foreground">Resources</h3>
            <ul className="space-y-3">
               {resourcesLinks.map(link => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-primary hover:underline">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-foreground">Contact Us</h3>
            <p>123 Tech Avenue, Innovation City, 98765</p>
            <p>Email: info@abtoolkit.com</p>
            <p>Phone: +1 (555) 123-4567</p>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="py-7 border-t border-border">
          <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between">
            <span className="text-sm">
              © {new Date().getFullYear()} AB ToolKit. All rights reserved.
            </span>

            <span className="text-sm text-gray-500 dark:text-gray-400 mt-2 lg:mt-0">
      Developed by 
      <a href="https://abnahid.com" className="hover:text-indigo-600 dark:hover:text-indigo-400 font-medium ml-1">
        AB Nahid Agency
      </a>
    </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
