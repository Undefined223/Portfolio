'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const elements = sectionRef.current.querySelectorAll('[data-anim]');
    gsap.from(elements, {
      y: 50,
      opacity: 0,
      stagger: 0.3,
      duration: 1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        scrub: true,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="mt-32 py-20 bg-transparent relative overflow-hidden"
    >
      <div className="container mx-auto px-6 text-center">
        {/* Header */}
        <h1
          data-anim
          className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 mb-6"
        >
          About Me
        </h1>

        <p
          data-anim
          className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-12"
        >
          Hey, I’m <strong>Majd Belaidi</strong> — a Full Stack Developer from Nabeul, Tunisia. 
          I’ve always wanted to become a developer, and today I get to bring ideas to life 
          by building modern web and mobile applications. With a strong focus on 
          <span className="text-blue-400"> backend logic </span>, I love solving complex problems 
          and creating smooth, scalable systems.
        </p>

        {/* Skills */}
        <div data-anim className="flex flex-wrap justify-center gap-4 mb-12">
          {[
            'React',
            'Next.js',
            'React Native',
            'TypeScript',
            'Node.js',
            'Express',
            'MongoDB',
            'MySQL',
            'TailwindCSS',
            'GSAP',
          ].map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs font-semibold bg-blue-400/20 text-blue-300 rounded-full border border-blue-400/30"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Personal Touch */}
        <p
          data-anim
          className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed mb-8"
        >
          The projects that excite me the most are <strong>E-commerce platforms</strong> 
          — I enjoy building systems that connect people, products, and technology seamlessly. 
          My ultimate goal is to be successful in this field, whether that means 
          working remotely with great teams or building my own startup from the ground up.
        </p>

        <p
          data-anim
          className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed"
        >
          When I’m not coding, you’ll probably find me at the <strong>gym</strong>, 
          competing in a game of <strong>chess</strong>, or diving into the latest 
          <strong> video games</strong>. I believe balance and curiosity fuel creativity, 
          and I bring that mindset into everything I build.
        </p>
      </div>
    </section>
  );
};

export default AboutSection;
