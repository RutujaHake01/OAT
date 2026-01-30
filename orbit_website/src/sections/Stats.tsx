import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Cpu, Cloud, Shield, Code, Globe } from 'lucide-react';

const Stats = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counters, setCounters] = useState({ projects: 0, experience: 0, clients: 0, certifications: 0 });
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          const duration = 2000;
          const steps = 60;
          const interval = duration / steps;
          
          let step = 0;
          const timer = setInterval(() => {
            step++;
            const progress = step / steps;
            setCounters({
              projects: Math.floor(24 * progress),
              experience: Math.floor(20 * progress),
              clients: Math.floor(50 * progress),
              certifications: Math.floor(8 * progress)
            });
            if (step >= steps) clearInterval(timer);
          }, interval);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    { value: `${counters.projects}+`, label: 'Projects Delivered', icon: Globe },
    { value: `${counters.experience}+`, label: 'Years Experience', icon: Cpu },
    { value: `${counters.clients}+`, label: 'Happy Clients', icon: Shield },
    { value: `${counters.certifications}+`, label: 'ISO Certifications', icon: Code }
  ];

  const services = [
    {
      icon: Cpu,
      title: 'AVANYA AI Platform',
      description: 'Comprehensive ERP & LMS solutions powered by AI analytics, smart ID cards, and automated attendance.',
      link: '#',
      color: 'from-blue-500 to-blue-600' // Changed to Blue
    },
    {
      icon: Cloud,
      title: 'Cloud Solutions',
      description: 'End-to-end cloud services including deployment on AWS, Azure, and GCP, server migration, disaster recovery.',
      link: '#',
      color: 'from-sky-500 to-sky-600' // Changed to Sky
    },
    {
      icon: Code,
      title: 'Custom Development',
      description: 'Bespoke software development using modern tech stack including React, Next.js, Node.js, Python.',
      link: '#',
      color: 'from-indigo-500 to-indigo-600' // Changed to Indigo
    }
  ];

  return (
    <section ref={sectionRef} id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Main Tagline */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Driving Digital Transformation<br />
            <span className="text-blue-600">Technology is Our Engine,</span><br />
            <span className="text-sky-600">Innovation Our Fuel</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Whether you're modernizing legacy systems, implementing AI solutions, or building scalable cloud infrastructure.
          </p>
        </div>

        {/* Services Grid */}
        <div className={`grid md:grid-cols-3 gap-8 mb-20 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
              
              <div className="relative z-10">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="h-8 w-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                
                <a
                  href={service.link}
                  className={`inline-flex items-center text-sm font-medium bg-gradient-to-r ${service.color} bg-clip-text text-transparent group-hover:underline`}
                >
                  Learn more about {service.title}
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Ready for Now Section */}
        <div className={`text-center mb-20 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Ready for Now.<br />
            <span className="text-blue-600">Built for What's Next.</span>
          </h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            OrbitAvanya Tech is committed to using our expertise to empower enterprises.
          </p>
          <a
            href="#about"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Learn more about OrbitAvanya
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </div>

        {/* Stats Grid */}
        <div className={`grid grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-50 to-sky-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-blue-600 flex items-center justify-center">
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-blue-600 mb-2">{stat.value}</div>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;