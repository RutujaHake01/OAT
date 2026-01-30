import { useState, useEffect } from 'react';
import { ChevronDown, Search, Globe, Menu, X } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    {
      label: 'What We Do',
      href: '#',
      dropdown: [
        {
          category: 'Software Development',
          items: ['Custom Software Development', 'Mobile App Development', 'Web Applications', 'API Development & Integration', 'SaaS Product Development']
        },
        {
          category: 'AI & Platforms',
          items: ['AVANYA AI - ERP & LMS', 'AI/ML Integration', 'Analytics & Dashboards', 'School ERP', 'College ERP', 'Learning Management System']
        },
        {
          category: 'Cloud & Infrastructure',
          items: ['Cloud Solutions (AWS, Azure, GCP)', 'Server Migration', 'Cloud Backup & Disaster Recovery', 'Hybrid Cloud Setup']
        },
        {
          category: 'Digital Services',
          items: ['Digital Transformation', 'UI/UX Design', 'Digital Marketing (SEO, PPC, SMM)', 'Website Design & Development']
        },
        {
          category: 'Data Services',
          items: ['Data Entry & Management', 'Data Cleansing & Validation', 'Data Migration', 'OCR & Searchable PDF Creation']
        }
      ]
    },
    {
      label: 'Industries',
      href: '#',
      dropdown: [
        { category: 'EdTech', items: ['Schools & Colleges', 'Training Institutions', 'E-Learning Platforms'] },
        { category: 'Government', items: ['Digital Governance', 'Document Management', 'E-Office Systems'] },
        { category: 'Healthcare', items: ['Clinics & Hospitals', 'Patient Management', 'Medical Records'] },
        { category: 'Finance', items: ['Fintech Solutions', 'Banking Integration', 'Payment Systems'] },
        { category: 'Logistics', items: ['Supply Chain', 'Fleet Management', 'Warehouse Systems'] },
        { category: 'Manufacturing', items: ['Production Planning', 'Quality Control', 'Inventory Management'] }
      ]
    },
    {
      label: 'Who We Are',
      href: '#',
      dropdown: [
        { category: 'About Us', items: [] },
        { category: 'Our Team', items: [] },
        { category: 'Vision & Mission', items: [] },
        { category: 'Core Values', items: [] },
        { category: 'Certifications', items: [] },
        { category: 'Careers', items: [] }
      ]
    },
    {
      label: 'Resources',
      href: '#',
      dropdown: [
        { category: 'Case Studies', items: [] },
        { category: 'Blog', items: [] },
        { category: 'Documentation', items: [] },
        { category: 'API Reference', items: [] }
      ]
    }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
    }`}>
      <div className="w-full">
        {/* Top Banner - Changed to Blue Gradient */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-2 px-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <p className="text-sm">
              ISO Certified Company | Government Registered (GeM, Startup India, MSME)
            </p>
            <a href="tel:+917021950643" className="text-sm hover:underline">
              +91 7021950643
            </a>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className={`px-4 lg:px-8 ${isScrolled ? 'bg-white' : 'bg-white'}`}>
          <div className="max-w-7xl mx-auto flex items-center justify-between h-16">
            {/* Logo */}
            <a href="#" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">O</span>
              </div>
              <div>
                <span className="text-xl font-bold text-gray-900">OrbitAvanya</span>
                <span className="text-xs text-blue-600 block">Tech</span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <a
                    href={item.href}
                    className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
                  >
                    {item.label}
                    {item.dropdown.length > 0 && (
                      <ChevronDown className="ml-1 h-4 w-4" />
                    )}
                  </a>

                  {/* Dropdown Menu */}
                  {item.dropdown.length > 0 && activeDropdown === item.label && (
                    <div className="absolute top-full left-0 w-[600px] bg-white shadow-2xl rounded-lg border border-gray-200 p-6 animate-fadeIn">
                      <div className="grid grid-cols-2 gap-6">
                        {item.dropdown.map((section, idx) => (
                          <div key={idx}>
                            <h4 className="font-semibold text-blue-600 mb-2">
                              {section.category}
                            </h4>
                            {section.items.length > 0 && (
                              <ul className="space-y-1">
                                {section.items.map((subItem, subIdx) => (
                                  <li key={subIdx}>
                                    <a
                                      href="#"
                                      className="text-sm text-gray-600 hover:text-blue-600 hover:underline"
                                    >
                                      {subItem}
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}

              <a
                href="#contact"
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
              >
                Contact Us
              </a>
            </div>

            {/* Right Side Actions */}
            <div className="hidden lg:flex items-center space-x-4">
              <button className="p-2 text-gray-600 hover:text-blue-600 transition-colors">
                <Search className="h-5 w-5" />
              </button>
              <button className="flex items-center space-x-1 px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                <Globe className="h-4 w-4" />
                <span>en</span>
                <ChevronDown className="h-3 w-3" />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-gray-600"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-2 space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-100 rounded-md"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-100 rounded-md"
              >
                Contact Us
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;