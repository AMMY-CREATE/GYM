import { Dumbbell, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';

const footerLinks = {
  company: [
    { label: 'About Us', href: '#about' },
    { label: 'Our Team', href: '#trainers' },
    { label: 'Careers', href: '#' },
    { label: 'Blog', href: '#' },
  ],
  programs: [
    { label: 'Strength Training', href: '#programs' },
    { label: 'CrossFit', href: '#programs' },
    { label: 'Personal Training', href: '#programs' },
    { label: 'Group Classes', href: '#programs' },
  ],
  support: [
    { label: 'Contact Us', href: '#contact' },
    { label: 'FAQs', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
  ],
};

const socialLinks = [
  { icon: Instagram, href: '#' },
  { icon: Facebook, href: '#' },
  { icon: Twitter, href: '#' },
  { icon: Youtube, href: '#' },
];

export const Footer = () => {
  return (
    <footer className="bg-background border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-2 mb-6">
              <Dumbbell className="w-8 h-8 text-primary" />
              <span className="font-display text-2xl tracking-wider">
                IRON <span className="text-primary">FORGE</span>
              </span>
            </a>
            <p className="text-muted-foreground mb-6 max-w-sm">
              Transform your body and mind at Iron Forge Gym. Where champions are built and legends are forged.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display text-xl mb-6 capitalize">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © 2025 Iron Forge Gym. All rights reserved.
          </p>
          <p className="text-muted-foreground text-sm">
            Forged with 💪 for champions
          </p>
        </div>
      </div>
    </footer>
  );
};
