'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

const ServicesSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const section = sectionRef.current;

    // Timeline for all animations
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top center",
        end: "bottom center",
        scrub: true,
      },
    });

    // Text cards animations
    tl.from(".data-1", { y: 30, opacity: 0, stagger: 0.3, duration: 1, ease: "power2.out" })
      .from(".data-2", { y: 30, opacity: 0, stagger: 0.3, duration: 1, ease: "power2.out" }, "-=0.5");

    // Illustrations animations (sequential, slow)
    const illustrations = [
      ".illustration__img--1",
      ".illustration__img--2",
      ".illustration__img--3",
      ".illustration__img--4",
      ".illustration__img--5",
      ".illustration__img--6",
      ".illustration__img--7",
    ];

    illustrations.forEach((cls, i) => {
      tl.from(cls, {
        opacity: 0,
        x: i % 2 === 0 ? -50 : 50,
        y: i % 3 === 0 ? -30 : 0,
        scale: 0.5,
        duration: 2,
        ease: "power2.out",
      }, i * 0.5); // stagger each illustration
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="mt-12 md:mt-32 services relative overflow-hidden min-h-[180vh] flex items-center py-20"
    >
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-100/20 to-blue-100/20 dark:from-indigo-900/30 dark:to-blue-900/30 rounded-full text-sm font-medium text-blue-300 dark:text-blue-400 mb-6 backdrop-blur-sm border border-blue-400/20">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
            What I Do
          </div>

          <h1 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-gray-200 via-blue-300 to-indigo-300 bg-clip-text text-transparent leading-tight mb-4">
            Areas of Expertise
          </h1>

          <p className="text-xl text-gray-300 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Crafting digital experiences with cutting-edge technologies and modern development practices
          </p>

          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-indigo-500 mx-auto mt-8 rounded-full"></div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Cards */}
          <div className="space-y-12">
            {/* Frontend */}
            <div className="group relative data-1">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-indigo-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
              <div className="relative bg-gray-900/80 backdrop-blur-xl rounded-3xl p-8 border border-indigo-500/30 shadow-2xl hover:shadow-3xl transition-all duration-500 group-hover:transform group-hover:scale-[1.02] hover:border-blue-400/50">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-100">Frontend & Mobile</h2>
                    <div className="w-12 h-1 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full mt-1"></div>
                  </div>
                </div>
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  I create responsive, modern, and interactive **web and mobile applications** using <strong>React, React Native, Next.js, TailwindCSS, TypeScript</strong>, and <strong>GSAP</strong> for smooth animations. I focus on clean, semantic code, accessibility, and SEO-friendly practices while building fast, maintainable client-side experiences.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['React', 'React Native', 'Next.js', 'TailwindCSS', 'TypeScript', 'GSAP', 'HTML', 'CSS', 'JavaScript'].map((tech) => (
                    <span key={tech} className="px-3 py-1 text-xs font-semibold bg-blue-400/20 text-blue-300 rounded-full border border-blue-400/30">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Backend */}
            <div className="group relative data-2">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-blue-400/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
              <div className="relative bg-gray-900/80 backdrop-blur-xl rounded-3xl p-8 border border-indigo-500/30 shadow-2xl hover:shadow-3xl transition-all duration-500 group-hover:transform group-hover:scale-[1.02] hover:border-blue-400/50">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-100">Backend</h2>
                    <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-blue-400 rounded-full mt-1"></div>
                  </div>
                </div>
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  I develop robust, scalable, and secure backend systems using <strong>Node.js, Express, MongoDB, and MySQL</strong>. I build RESTful APIs, manage databases, and optimize performance to deliver maintainable server-side applications.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Node.js', 'Express', 'MongoDB', 'MySQL', 'REST APIs', 'Docker'].map((tech) => (
                    <span key={tech} className="px-3 py-1 text-xs font-semibold bg-indigo-400/20 text-indigo-300 rounded-full border border-indigo-400/30">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Illustrations */}
          <div className="relative h-[40rem] w-[90%] max-w-[500px] mx-auto flex">
            {[
              { src: 'illustration-01.png', cls: 'illustration__img--1', style: { bottom: 0, left: 0, zIndex: 20 } },
              { src: 'illustration-02.png', cls: 'illustration__img--2', style: { top: '25%', left: '10%' } },
              { src: 'illustration-03.png', cls: 'illustration__img--3', style: { top: '5%', left: '20%' } },
              { src: 'illustration-04.png', cls: 'illustration__img--4', style: { top: '-10%', left: '-15%' } },
              { src: 'illustration-05.png', cls: 'illustration__img--5', style: { top: '-15%', right: '-5%' } },
              { src: 'illustration-06.png', cls: 'illustration__img--6', style: { top: '0%', left: '-20%' } },
              { src: 'illustration-07.png', cls: 'illustration__img--7', style: { top: '0%', right: '-2%' } },
            ].map(({ src, cls, style }) => (
              <Image
                key={cls}
                src={`/assets/images/Illustrations/${src}`}
                alt={cls}
                width={400}
                height={400}
                className={`absolute ${cls}`}
                style={style}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
