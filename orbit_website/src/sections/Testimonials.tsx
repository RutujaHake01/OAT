import { useEffect, useRef, useState } from 'react';
import { Quote, ChevronLeft, ChevronRight, Play, Star } from 'lucide-react';

const Testimonials = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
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

  const testimonials = [
    {
      quote: "OrbitAvanya Tech transformed our educational institution with their AVANYA AI platform. The implementation was seamless, and their team's dedication to understanding our unique needs was exceptional. We've seen significant improvements in operational efficiency.",
      author: "Pankaj Pandey",
      role: "Institution Director",
      company: "Leading Educational Institute",
      rating: 5,
      phone: "9310612255"
    },
    {
      quote: "The custom software solution delivered by OrbitAvanya has revolutionized our logistics operations. Their expertise in AI/ML integration and commitment to quality has helped us reduce costs by 30% while improving service delivery.",
      author: "Samir Khatri",
      role: "Operations Head",
      company: "Logistics Solutions Provider",
      rating: 5,
      phone: "8355920626"
    },
    {
      quote: "Working with OrbitAvanya on our digital transformation journey has been a game-changer. Their ISO-certified processes and attention to detail ensured our project was delivered on time and exceeded expectations.",
      author: "Farukh Ali",
      role: "CTO",
      company: "Fintech Startup",
      rating: 5,
      phone: "9810177203"
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section ref={sectionRef} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Hear from <span className="text-blue-600">Our Clients</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover how we've helped organizations transform their business with our technology solutions.
          </p>
        </div>

        {/* Main Testimonial */}
        <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="relative max-w-4xl mx-auto">
            {/* Quote Icon */}
            <div className="absolute -top-8 left-8">
              <Quote className="h-16 w-16 text-blue-100" />
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-3xl p-8 lg:p-12 shadow-xl">
              <div className="text-center">
                {/* Stars */}
                <div className="flex justify-center space-x-1 mb-6">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-xl lg:text-2xl text-gray-800 font-medium mb-8 leading-relaxed">
                  "{testimonials[currentTestimonial].quote}"
                </blockquote>

                {/* Author */}
                <div className="mb-8">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold">
                    {testimonials[currentTestimonial].author.charAt(0)}
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900">
                    {testimonials[currentTestimonial].author}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {testimonials[currentTestimonial].role}
                  </p>
                  <p className="text-sm text-blue-600 font-medium">
                    {testimonials[currentTestimonial].company}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Contact: {testimonials[currentTestimonial].phone}
                  </p>
                </div>

                {/* Contact Button */}
                <a
                  href={`tel:${testimonials[currentTestimonial].phone}`}
                  className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Play className="mr-2 h-5 w-5" />
                  View Case Study
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-center items-center space-x-4 mt-8">
              <button
                onClick={prevTestimonial}
                className="p-2 rounded-full border border-gray-300 hover:bg-gray-100 transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              
              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === currentTestimonial ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                    onClick={() => setCurrentTestimonial(index)}
                  />
                ))}
              </div>
              
              <button
                onClick={nextTestimonial}
                className="p-2 rounded-full border border-gray-300 hover:bg-gray-100 transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Client Logos */}
        <div className={`mt-20 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <p className="text-center text-sm text-gray-500 mb-8">
            Trusted by organizations across EdTech, Logistics, and Fintech sectors
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="w-24 h-12 bg-gray-200 rounded flex items-center justify-center">
                <span className="text-xs text-gray-500">Client {i}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;