import { useEffect, useRef, useState } from 'react';
import { Award, Shield, CheckCircle, Download, Star, Globe } from 'lucide-react';

const Recognition = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const certifications = [
    {
      title: "ISO 9001:2015",
      subtitle: "Quality Management Systems",
      icon: Award,
      highlight: true
    },
    {
      title: "ISO 27001",
      subtitle: "Information Security Management",
      icon: Shield,
      highlight: false
    },
    {
      title: "ISO 22301",
      subtitle: "Business Continuity Management",
      icon: Globe,
      highlight: false
    }
  ];

  const govtCertifications = [
    { name: 'Startup India', number: 'DIPP197590', icon: Star },
    { name: 'MSME Udyam', number: 'UDYAM-MH-18-0425199', icon: CheckCircle },
    { name: 'GeM Registration', number: 'MZKP250012996', icon: CheckCircle },
    { name: 'Skill India Digital', number: 'TP321291', icon: CheckCircle }
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-br from-blue-50 to-slate-50">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Industry <span className="text-blue-600">Certifications</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our commitment to quality and excellence is validated through internationally recognized certifications.
          </p>
        </div>

        <div className={`grid lg:grid-cols-3 gap-8 mb-16 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {certifications.map((cert, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 ${
                cert.highlight ? 'ring-2 ring-blue-500 lg:scale-105' : ''
              }`}
            >
              {cert.highlight && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="px-4 py-1 bg-blue-600 text-white text-sm font-medium rounded-full">
                    Core
                  </span>
                </div>
              )}

              <div className="flex flex-col items-center text-center">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 ${
                  cert.highlight ? 'bg-gradient-to-br from-blue-500 to-blue-600' : 'bg-gray-100'
                }`}>
                  <cert.icon className={`h-8 w-8 ${cert.highlight ? 'text-white' : 'text-blue-600'}`} />
                </div>

                <h3 className={`text-lg font-semibold mb-2 ${cert.highlight ? 'text-blue-900' : 'text-gray-900'}`}>
                  {cert.title}
                </h3>
                <p className="text-sm text-gray-600 mb-6">{cert.subtitle}</p>

                {cert.highlight && (
                  <a
                    href="#"
                    className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Download className="mr-2 h-4 w-4" />
                    View Certificate
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Certifications */}
        <div className={`bg-white rounded-2xl p-8 shadow-lg transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Complete Certification Portfolio</h3>
              <div className="space-y-4">
                {/* Keep Green checks as they are standard for "Success" */}
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">ISO 14001:2015 (Environmental Management)</span>
                </div>
                {/* ... other items ... */}
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">CMMI Maturity Level 3</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {govtCertifications.map((cert, index) => (
                <div key={index} className="bg-blue-50 rounded-lg p-4 text-center">
                  <cert.icon className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <h4 className="font-semibold text-gray-900 text-sm">{cert.name}</h4>
                  <p className="text-xs text-gray-600 mt-1">{cert.number}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quality Metrics - Changed to Blue Gradient */}
        <div className={`mt-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white text-center transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="text-2xl font-bold mb-8">Quality Metrics</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <div className="text-4xl font-bold mb-2">96%</div>
              <p className="text-blue-100">Sprint Acceptance Rate</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">100%</div>
              <p className="text-blue-100">Security Incident-Free</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">30%</div>
              <p className="text-blue-100">Average Cost Reduction</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24+</div>
              <p className="text-blue-100">Projects Delivered</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Recognition;