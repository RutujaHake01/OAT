import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, GraduationCap, Building2, Truck, CreditCard, Heart, Shield } from 'lucide-react';

const CaseStudies = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const caseStudies = [
    {
      id: 1,
      category: 'edtech',
      icon: GraduationCap,
      title: 'Educational Institution Digital Transformation with AVANYA AI',
      description: 'Implemented comprehensive School ERP and Learning Management System.',
      tags: ['EdTech', 'ERP', 'LMS'],
      color: 'from-sky-500 to-sky-600',
      result: '40% reduction in admin overhead'
    },
    {
      id: 2,
      category: 'government',
      icon: Building2,
      title: 'Government Office Digitization with e-Office System',
      description: 'Deployed AI-powered e-Office system for file movement and tracking.',
      tags: ['Government', 'Digital Transformation'],
      color: 'from-blue-500 to-blue-600',
      result: '60% faster file processing'
    },
    {
      id: 3,
      category: 'logistics',
      icon: Truck,
      title: 'Logistics Company Operations Optimization',
      description: 'Built custom logistics management platform with real-time tracking.',
      tags: ['Logistics', 'Custom Software'],
      color: 'from-indigo-500 to-indigo-600',
      result: '30% cost reduction achieved'
    },
    {
      id: 4,
      category: 'fintech',
      icon: CreditCard,
      title: 'Fintech Platform with Secure Payment Integration',
      description: 'Developed secure fintech solution with payment gateway integration.',
      tags: ['Fintech', 'Cybersecurity'],
      color: 'from-violet-500 to-violet-600',
      result: '100% security compliance'
    },
    {
      id: 5,
      category: 'healthcare',
      icon: Heart,
      title: 'Healthcare Patient Management System',
      description: 'Created comprehensive patient management and medical records system.',
      tags: ['Healthcare', 'Data Management'],
      color: 'from-rose-500 to-rose-600',
      result: '95% patient satisfaction rate'
    },
    {
      id: 6,
      category: 'cybersecurity',
      icon: Shield,
      title: 'Enterprise Security Audit and VAPT',
      description: 'Conducted comprehensive vulnerability assessment and penetration testing.',
      tags: ['Cybersecurity', 'VAPT'],
      color: 'from-teal-500 to-teal-600',
      result: 'Zero security incidents'
    }
  ];

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'edtech', label: 'EdTech' },
    { id: 'government', label: 'Government' },
    { id: 'logistics', label: 'Logistics' },
    { id: 'fintech', label: 'Fintech' },
    { id: 'healthcare', label: 'Healthcare' },
    { id: 'cybersecurity', label: 'Cybersecurity' }
  ];

  const filteredStudies = activeFilter === 'all' 
    ? caseStudies 
    : caseStudies.filter(study => study.category === activeFilter);

  return (
    <section ref={sectionRef} className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className={`flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Success <span className="text-blue-600">Stories</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl">
              Real-world examples of how we've helped organizations transform and succeed with our technology solutions.
            </p>
          </div>
          <a
            href="#contact"
            className="mt-4 lg:mt-0 inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Start Your Project
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </div>

        {/* Filters */}
        <div className={`flex flex-wrap gap-2 mb-8 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeFilter === filter.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Case Studies Grid */}
        <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {filteredStudies.map((study) => (
            <article
              key={study.id}
              className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
            >
              {/* Header with Icon */}
              <div className={`h-32 bg-gradient-to-br ${study.color} flex items-center justify-center`}>
                <study.icon className="h-12 w-12 text-white opacity-80" />
              </div>

              <div className="p-6">
                {/* Result Badge */}
                <div className="mb-3">
                  <span className="px-2 py-1 bg-green-100 text-green-600 text-xs font-medium rounded">
                    {study.result}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {study.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                  {study.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {study.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Read More Link */}
                <a
                  href="#"
                  className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-700 group/link"
                >
                  Read case study
                  <ArrowUpRight className="ml-1 h-4 w-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <p className="text-gray-600 mb-4">Want to see how we can help your organization?</p>
          <a
            href="#contact"
            className="inline-flex items-center px-6 py-3 border-2 border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
          >
            Schedule a consultation
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;