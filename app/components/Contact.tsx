'use client';

import { useEffect, useRef } from 'react';
import { Mail, Phone, Github, Linkedin, MapPin } from 'lucide-react';

const ContactSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: 'bmajd7743@gmail.com',
      href: 'mailto:bmajd7743@gmail.com',
      color: 'from-red-400 to-pink-500'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+216 53 050 163',
      href: 'tel:+21653050163',
      color: 'from-green-400 to-blue-500'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Tunisia',
      href: '#',
      color: 'from-purple-400 to-indigo-500'
    }
  ];

  const socialLinks = [
    { icon: Github, label: 'GitHub', href: '#', color: 'hover:text-gray-300' },
    { icon: Linkedin, label: 'LinkedIn', href: '#', color: 'hover:text-blue-400' }
  ];

  return (
    <section ref={sectionRef} className="relative py-24 bg-transparent overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
              Let's Create
            </span>
            <br />
            <span className="text-white">Something Amazing</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Ready to bring your ideas to life? I'm here to help transform your vision into reality.
            Let's discuss your next project and make it extraordinary.
          </p>
        </div>

        {/* Contact Info + Social */}
        <div className="space-y-12 max-w-xl mx-auto">
          {/* Contact Methods */}
          <div className="space-y-6 animate-on-scroll">
            {contactMethods.map((method, index) => (
              <a
                key={index}
                href={method.href}
                className="group flex items-center p-4 bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 hover:border-gray-600 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${method.color} flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300`}>
                  <method.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">{method.label}</p>
                  <p className="text-white font-medium">{method.value}</p>
                </div>
              </a>
            ))}
          </div>

          {/* Social Links */}
          <div className="animate-on-scroll">
            <h4 className="text-lg font-semibold text-white mb-4">Connect With Me</h4>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className={`w-12 h-12 bg-gray-800 hover:bg-gray-700 rounded-xl flex items-center justify-center transition-all duration-300 hover:transform hover:scale-110 ${social.color}`}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-gray-400" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }

        .animate-on-scroll {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.8s ease-out;
        }

        .animate-on-scroll.animate-fade-in {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
};

export default ContactSection;
