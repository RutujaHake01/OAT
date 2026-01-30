import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Search, Play } from 'lucide-react';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const slides = [
    {
      title: 'AI-Powered Digital Transformation',
      subtitle: 'Empowering businesses with intelligent automation',
      stats: [
        { value: '24+', label: 'Projects delivered since 2022' },
        { value: '30%', label: 'Average cost reduction for clients' },
        { value: '96%', label: 'Sprint acceptance rate' },
        { value: '100%', label: 'Security incident-free record' }
      ]
    },
    {
      title: 'AVANYA AI Platform',
      subtitle: 'ERP & LMS solutions for modern organizations',
      stats: [
        { value: '3', label: 'Core Products (School ERP, College ERP, LMS)' },
        { value: '30 Days', label: 'Average implementation time' },
        { value: '99.9%', label: 'Uptime guarantee' },
        { value: '24/7', label: 'Support availability' }
      ]
    },
    {
      title: 'ISO Certified Excellence',
      subtitle: 'Quality-driven technology solutions',
      stats: [
        { value: '8', label: 'ISO Certifications including 9001, 27001' },
        { value: '20+', label: 'Years combined team experience' },
        { value: '3', label: 'Government registrations (GeM, MSME, DPIIT)' },
        { value: '500+', label: 'Enterprise implementations' }
      ]
    }
  ];

  const highlights = [
    {
      tag: 'Success Story',
      category: 'EdTech',
      title: 'Accelerated release cycles from months to days',
      description: 'OrbitAvanya Tech helped educational institutions transform their digital infrastructure with our AVANYA AI platform, enabling faster product delivery and improved student engagement.',
      source: 'Client Impact Report'
    },
    {
      tag: 'Innovation',
      category: 'AI/ML',
      title: 'AI-powered analytics dashboards for real-time insights',
      source: 'Technology Update | January 2026'
    },
    {
      tag: 'Recognition',
      category: 'Quality',
      title: 'CMMI Maturity Level 3 and ISO 27001 certified processes',
      source: 'Quality Assurance'
    }
  ];

  const mediaMentions = [
    { title: 'OrbitAvanya Tech completes 24 projects across fintech and edtech sectors', source: 'Company Update', date: 'January 2026' },
    { title: 'New AI-powered e-Office system launched for government digitization', source: 'Product Launch', date: 'December 2025' },
    { title: 'Achieves ISO 22301 certification for business continuity management', source: 'Certification News', date: 'November 2025' },
    { title: 'Partners with leading logistics company for digital transformation', source: 'Partnership Announcement', date: 'October 2025' }
  ];

  return (
    // Background updated to White -> Soft Beige gradient for a cleaner look
    <section ref={heroRef} className="relative min-h-screen pt-32 pb-16 overflow-hidden bg-gradient-to-br from-white via-white to-soft-beige/40">
      
      {/* Animated Background - Updated to Aqua and Coral accents for subtle vibrancy */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-secondary-aqua/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-primary-blue/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-coral-accent/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        {/* Hero Content */}
        <div className={`grid lg:grid-cols-2 gap-12 items-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Left Column */}
          <div className="space-y-8">
            <div className="space-y-4">
              {/* Main Title: Deep Navy for strong emphasis */}
              <h1 className="text-5xl lg:text-6xl font-bold text-deep-navy leading-tight">
                {slides[currentSlide].title}
              </h1>
              {/* Subtitle: Dark Gray for readability */}
              <p className="text-xl text-dark-gray/80">
                {slides[currentSlide].subtitle}
              </p>
            </div>

            <a
              href="#services"
              // CTA: Primary Blue background, Orbit Blue hover
              className="inline-flex items-center px-6 py-3 bg-primary-blue text-white font-medium rounded-lg hover:bg-orbit-blue transition-colors shadow-sm group"
            >
              Explore Our Solutions
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>

            {/* AI Chat Box */}
            <div className="bg-white rounded-lg shadow-lg p-6 border border-light-gray">
              <p className="text-sm text-dark-gray mb-4">Have questions? Our <span className="font-semibold text-orbit-blue">AI consultant</span> can help you find the right solution.</p>
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  placeholder="Ask about our services..."
                  className="flex-1 px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-blue/50 text-dark-gray placeholder-muted-foreground"
                />
                <button className="p-2 bg-primary-blue text-white rounded-lg hover:bg-orbit-blue transition-colors">
                  <Search className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            {slides[currentSlide].stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md p-6 border border-light-gray hover:shadow-xl hover:border-secondary-aqua/30 transition-all animate-fadeIn"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Stats: Deep Navy for professional contrast */}
                <div className="text-3xl font-bold text-deep-navy mb-2">{stat.value}</div>
                <p className="text-sm text-dark-gray/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="flex justify-center space-x-2 mb-16">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentSlide ? 'bg-orbit-blue' : 'bg-gray-300'
              }`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>

        {/* Latest Highlights Section */}
        <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl font-bold text-deep-navy mb-8">Latest Highlights</h2>
          
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {highlights.map((item, index) => (
              <article key={index} className="bg-white rounded-lg shadow-sm border border-light-gray overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="flex items-center space-x-2 mb-3">
                    {/* Tag: Light Blue bg with Orbit Blue text */}
                    <span className="px-2 py-1 bg-blue-50 text-orbit-blue text-xs font-medium rounded border border-blue-100">{item.tag}</span>
                    <span className="text-xs text-muted-foreground">{item.category}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-deep-navy mb-2 hover:text-orbit-blue cursor-pointer transition-colors">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="text-sm text-dark-gray/80 mb-3">{item.description}</p>
                  )}
                  <p className="text-xs text-muted-foreground">{item.source}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Media Mentions - Background updated to Light Gray */}
          <div className="bg-light-gray/50 rounded-lg p-6 border border-light-gray">
            <h3 className="text-lg font-semibold text-deep-navy mb-4">Company Updates</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {mediaMentions.map((item, index) => (
                <a
                  key={index}
                  href="#"
                  className="flex items-start justify-between p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow group border border-transparent hover:border-secondary-aqua/20"
                >
                  <div>
                    <h4 className="font-medium text-dark-gray group-hover:text-orbit-blue mb-1 transition-colors">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.source}</p>
                  </div>
                  <Play className="h-5 w-5 text-gray-400 group-hover:text-accent-red group-hover:translate-x-1 transition-all" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;