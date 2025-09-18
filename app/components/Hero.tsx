"use client";
import { useEffect, useRef } from "react";
import { Mail } from "lucide-react";
import gsap from "gsap";
import Image from "next/image";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement | null>(null);
const scrollToProjects = () => {
    const projectsSection = document.getElementById("projects");
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: "smooth" });
    }
  };
  useEffect(() => {
    if (!heroRef.current) return;

    const title = heroRef.current.querySelector("[data-anim='title']");
    const subtitle = heroRef.current.querySelector("[data-anim='subtitle']");
    const text = heroRef.current.querySelector("[data-anim='text']");
    const bubble = heroRef.current.querySelector("[data-anim='bubble']");

    if (!title || !subtitle || !text || !bubble) return;

    // Split text for typewriter effect
    const splitText = (el: Element, addGradient = false) => {
      const content = el.textContent || "";
      el.innerHTML = content
        .split("")
        .map(
          (char) =>
            `<span class="inline-block opacity-0 ${addGradient
              ? "bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent"
              : ""
            }">${char === " " ? "&nbsp;" : char}</span>`
        )
        .join("");
      return el.querySelectorAll("span");
    };

    const titleChars = splitText(title, true);
    const subtitleChars = splitText(subtitle);

    const tl = gsap.timeline({ delay: 0.3 });

    // Animate title letters
    tl.to(titleChars, {
      opacity: 1,
      y: 0,
      duration: 0.05,
      stagger: 0.05,
      ease: "power2.out",
    });

    // Animate subtitle letters
    tl.to(
      subtitleChars,
      {
        opacity: 1,
        y: 0,
        duration: 0.04,
        stagger: 0.04,
        ease: "power2.out",
      },
      "-=0.3"
    );

    // Animate paragraph fade-in
    tl.from(
      text,
      {
        y: 20,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      },
      "-=0.2"
    );

    // Animate bubble LAST: thrown + dizzy spin
    tl.from(bubble, {
      opacity: 0,
      y: -150,
      rotation: 720, // spin while falling
      scale: 0.6,
      duration: 1.2,
      ease: "elastic.out(1, 0.6)",
    });
  }, []);

  return (
    <section className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20 pt-24 md:pt-28">
      {/* Top bar with email */}
      <div className="flex items-center gap-3 text-gray-400 dark:text-gray-300 mb-8">
        <Mail className="w-5 h-5" />
        <a className="hover:underline" href="mailto:bmajd7743@gmail.com">
          bmajd7743@gmail.com
        </a>
      </div>

      {/* Two-column hero */}
      <div
        ref={heroRef}
        className="grid grid-cols-1 md:grid-cols-2 items-center gap-12"
      >
        {/* Left */}
        <div>
          {/* Message bubble */}
          <div
            data-anim="bubble"
            className="relative inline-block px-4 py-2 mb-3 rounded-lg bg-gray-900 text-white text-sm shadow-lg"
          >
            It’s me
            <span className="absolute bottom-[-6px] left-6 w-0 h-0 border-l-6 border-r-6 border-t-6 border-l-transparent border-r-transparent border-t-gray-900"></span>
          </div>

          <h1
            data-anim="title"
            className="text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight"
          >
            Majd <br /> Belaidi
          </h1>
          <h2
            data-anim="subtitle"
            className="mt-2 text-sm font-semibold tracking-widest text-gray-300"
          >
            FULL STACK DEVELOPER
          </h2>

          <p data-anim="text" className="mt-5 max-w-xl text-gray-400">
            A.K.A. Majd. Software Developer from Tunisia with rock-solid
            experience building <strong>e-commerce</strong>,{" "}
            <strong>booking</strong>, <strong>CRM</strong>, and{" "}
            <strong>3D interactive</strong> experiences using React, Next.js,
            Node.js, Express, MongoDB/MySQL, and React Native.
          </p>

          {/* CTA Buttons */}
          <div className="mt-6 flex gap-4">
            <a
              href="/cv.pdf"
              className="px-5 py-3 rounded-lg bg-indigo-500 text-white font-semibold shadow-md hover:scale-105 transition-transform"
            >
              Download CV
            </a>
            <a
              onClick={scrollToProjects}
              className="px-5 py-3 rounded-lg border border-gray-600 text-gray-300 hover:bg-gray-800/50 transition"
            >
              View Projects
            </a>
          </div>
        </div>

        {/* Right — avatar */}
        <div className="relative flex justify-center">
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-400/30 to-purple-500/30 rounded-full blur-3xl animate-pulse"></div>
          <Image
            src="/aaa.png"
            alt="Majd Belaidi"
            width={320}          // replace with your desired width
            height={320}         // replace with your desired height
            className="relative w-64 h-64 md:w-80 md:h-80 rounded-full object-cover shadow-2xl border-4 border-white/10"
          />

        </div>
      </div>
    </section>
  );
}
