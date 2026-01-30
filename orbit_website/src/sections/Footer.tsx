import { Facebook, Twitter, Linkedin, Instagram, Youtube, ArrowUpRight, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  // ... (keep links data same) ...
  const footerLinks = {
    whatWeDo: {
      title: 'What We Do',
      links: [
        { label: 'Custom Software Development', href: '#' },
        { label: 'AVANYA AI - ERP & LMS', href: '#' },
        { label: 'Cloud Solutions', href: '#' },
        { label: 'AI/ML Integration', href: '#' },
        { label: 'Digital Marketing', href: '#' },
        { label: 'Data Management', href: '#' },
        { label: 'Cybersecurity', href: '#' },
        { label: 'IT Hardware & AMC', href: '#' }
      ]
    },
    industries: {
      title: 'Industries',
      links: [
        { label: 'EdTech', href: '#' },
        { label: 'Government', href: '#' },
        { label: 'Healthcare', href: '#' },
        { label: 'Finance', href: '#' },
        { label: 'Logistics', href: '#' },
        { label: 'Manufacturing', href: '#' }
      ]
    },
    whoWeAre: {
      title: 'Who We Are',
      links: [
        { label: 'About Us', href: '#' },
        { label: 'Our Team', href: '#' },
        { label: 'Vision & Mission', href: '#' },
        { label: 'Core Values', href: '#' },
        { label: 'Certifications', href: '#' },
        { label: 'Careers', href: '#' }
      ]
    },
    resources: {
      title: 'Resources',
      links: [
        { label: 'Case Studies', href: '#' },
        { label: 'Blog', href: '#' },
        { label: 'Documentation', href: '#' },
        { label: 'API Reference', href: '#' }
      ]
    }
  };

  const socialLinks = [
    { icon: Facebook, href: 'https://facebook.com/orbitavanyatech', label: 'Facebook' },
    { icon: Twitter, href: 'https://twitter.com/orbitavanyatech', label: 'Twitter' },
    { icon: Linkedin, href: 'https://linkedin.com/company/orbitavanyatech', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://instagram.com/orbitavanyatech', label: 'Instagram' },
    { icon: Youtube, href: 'https://youtube.com/orbitavanyatech', label: 'Youtube' }
  ];

  const legalLinks = [
    { label: 'Contact Us', href: '#contact' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Sitemap', href: '#' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Newsletter Section */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="mb-6 lg:mb-0">
              <h3 className="text-2xl font-bold mb-2">Subscribe to the OrbitAvanya Newsletter</h3>
              <p className="text-gray-400">Stay updated with our latest technology news and insights.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-3 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[300px]"
              />
              <a
                href="#"
                className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                Subscribe
                <ArrowUpRight className="ml-2 h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {/* Loop through links as before... keeping it brief here for replacement logic */}
          <div>
            <h4 className="font-semibold mb-4">{footerLinks.whatWeDo.title}</h4>
            <ul className="space-y-2">
              {footerLinks.whatWeDo.links.slice(0, 6).map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

           {/* Industries */}
           <div>
            <h4 className="font-semibold mb-4">{footerLinks.industries.title}</h4>
            <ul className="space-y-2">
              {footerLinks.industries.links.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Who We Are */}
          <div>
            <h4 className="font-semibold mb-4">{footerLinks.whoWeAre.title}</h4>
            <ul className="space-y-2">
              {footerLinks.whoWeAre.links.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4">{footerLinks.resources.title}</h4>
            <ul className="space-y-2">
              {footerLinks.resources.links.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>


          {/* Contact Info - Replaced Orange with Blue */}
          <div id="contact">
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-400">
                  Shastri Nagar CHS, Vashi Naka, Near Hanuman Mandir, Chembur, Mumbai – 400074
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-blue-500 flex-shrink-0" />
                <a href="tel:+917021950643" className="text-sm text-gray-400 hover:text-white transition-colors">
                  +91 7021950643
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-blue-500 flex-shrink-0" />
                <a href="mailto:info@orbitavanyatech.com" className="text-sm text-gray-400 hover:text-white transition-colors">
                  info@orbitavanyatech.com
                </a>
              </li>
            </ul>
          </div>

          {/* Social & Language */}
          <div>
            <h4 className="font-semibold mb-4">Connect With Us</h4>
            <div className="flex space-x-3 mb-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
            
            <h4 className="font-semibold mb-4 mt-6">Certifications</h4>
            <div className="space-y-1">
              <p className="text-xs text-gray-400">ISO 9001:2015 | ISO 27001</p>
              <p className="text-xs text-gray-400">D-U-N-S: 772678096</p>
              <p className="text-xs text-gray-400">GeM: MZKP250012996</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <p className="text-sm text-gray-400">
              Copyright © 2026 OrbitAvanya Tech LLP. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-4">
              {legalLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;