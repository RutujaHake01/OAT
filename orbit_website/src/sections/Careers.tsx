import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Sparkles, Users, Briefcase, MapPin, Rocket, Code, Database, Cloud } from 'lucide-react';

const Careers = () => {
  const [isVisible, setIsVisible] = useState(false);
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

  const stats = [
    { value: '20+', label: 'Team Members', icon: Users },
    { value: '3', label: 'Office Locations', icon: MapPin },
    { value: '15+', label: 'Open Positions', icon: Briefcase },
    { value: '95%', label: 'Employee Satisfaction', icon: Sparkles }
  ];

  const careerPaths = [
    {
      title: 'Software Development',
      description: 'Build cutting-edge applications using modern frameworks and technologies',
      roles: ['Full Stack Developer', 'Mobile App Developer', 'Frontend Engineer', 'Backend Engineer'],
      icon: Code
    },
    {
      title: 'AI & Data Science',
      description: 'Work on AI/ML solutions and data analytics platforms',
      roles: ['AI/ML Engineer', 'Data Scientist', 'Data Engineer', 'Analytics Consultant'],
      icon: Database
    },
    {
      title: 'Cloud & DevOps',
      description: 'Design and maintain scalable cloud infrastructure',
      roles: ['Cloud Architect', 'DevOps Engineer', 'Site Reliability Engineer', 'Cloud Consultant'],
      icon: Cloud
    }
  ];

  const benefits = [
    { title: 'Competitive Salary', description: 'Market-competitive compensation packages' },
    { title: 'Health Insurance', description: 'Comprehensive medical coverage for you and family' },
    { title: 'Learning & Development', description: 'Continuous learning opportunities and certifications' },
    { title: 'Flexible Work', description: 'Hybrid work model with flexible hours' },
    { title: 'Growth Opportunities', description: 'Clear career progression and mentorship programs' },
    { title: 'Modern Workspace', description: 'State-of-the-art office with latest technology' }
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Join the <span className="text-blue-600">OrbitAvanya</span> Team
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            At OrbitAvanya Tech, we leverage technology to shape the future of business. Join us if you want to grow, innovate and make an impact.
          </p>
        </div>

        {/* Stats Grid */}
        <div className={`grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-gradient-to-br from-blue-50 to-slate-50 rounded-xl hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-blue-600 flex items-center justify-center">
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-blue-600 mb-2">{stat.value}</div>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Career Paths */}
        <div className={`mb-16 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Find Your Career Path</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {careerPaths.map((path, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow border border-gray-100"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center mb-4">
                  <path.icon className="h-6 w-6 text-white" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">{path.title}</h4>
                <p className="text-gray-600 mb-4">{path.description}</p>
                <div className="space-y-2">
                  {path.roles.map((role, roleIndex) => (
                    <span
                      key={roleIndex}
                      className="inline-block px-3 py-1 bg-blue-50 text-blue-600 text-xs font-medium rounded-full mr-2"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits */}
        <div className={`mb-16 transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Why Join Us</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors"
              >
                <h4 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h4>
                <p className="text-sm text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className={`bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl p-8 lg:p-12 text-center transition-all duration-1000 delay-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-2xl mx-auto">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-white/20 flex items-center justify-center">
              <Rocket className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
              Ready to Launch Your Career?
            </h3>
            <p className="text-blue-100 mb-8">
              Join a growing team of innovators, problem-solvers and technology enthusiasts who are shaping the future of digital transformation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:careers@orbitavanyatech.com"
                className="inline-flex items-center justify-center px-6 py-3 bg-white text-blue-600 font-medium rounded-lg hover:bg-gray-100 transition-colors"
              >
                View Open Positions
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
              <a
                href="#about"
                className="inline-flex items-center justify-center px-6 py-3 border-2 border-white text-white font-medium rounded-lg hover:bg-white hover:text-blue-600 transition-colors"
              >
                Meet Our Team
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Careers;