"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { Github, Linkedin } from "lucide-react";
import gsap from "gsap";

export default function SocialDock() {
  const dockRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!dockRef.current) return;
    gsap.from(dockRef.current.children, {
      x: -40,
      opacity: 0,
      stagger: 0.15,
      duration: 0.8,
      ease: "power3.out",
      delay: 0.3,
    });
  }, []);

  return (
    <>
      {/* Desktop Version - Left Side */}
      <div
        ref={dockRef}
        className="hidden lg:flex fixed left-4 top-1/2 -translate-y-1/2 flex-col gap-4 items-center bg-white/5 backdrop-blur-sm rounded-full p-3 border border-white/10 shadow-lg opacity-80 hover:opacity-100 transition-opacity duration-300 z-50"
      >
        <Link 
          href="https://github.com/Undefined223" 
          target="_blank" 
          aria-label="GitHub" 
          className="group relative"
        >
          <Github className="h-6 w-6 transition-all duration-300 group-hover:scale-125 text-gray-300 group-hover:text-white" />
          <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
            GitHub
          </div>
        </Link>
        <Link 
          href="https://www.linkedin.com/in/majd-belaidi-85712b262/" 
          target="_blank" 
          aria-label="LinkedIn" 
          className="group relative"
        >
          <Linkedin className="h-6 w-6 transition-all duration-300 group-hover:scale-125 text-gray-300 group-hover:text-white" />
          <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
            LinkedIn
          </div>
        </Link>
      </div>

      {/* Mobile/Tablet Version - Bottom Right */}
      <div className="lg:hidden fixed bottom-6 right-6 flex gap-3 items-center bg-white/10 backdrop-blur-md rounded-full p-4 border border-white/20 shadow-xl z-50">
        <Link 
          href="https://github.com/Undefined223" 
          target="_blank" 
          aria-label="GitHub" 
          className="group"
        >
          <Github className="h-7 w-7 transition-all duration-300 group-hover:scale-110 group-active:scale-95 text-gray-300 group-hover:text-white" />
        </Link>
        <Link 
          href="https://www.linkedin.com/in/majd-belaidi-85712b262/" 
          target="_blank" 
          aria-label="LinkedIn" 
          className="group"
        >
          <Linkedin className="h-7 w-7 transition-all duration-300 group-hover:scale-110 group-active:scale-95 text-gray-300 group-hover:text-white" />
        </Link>
      </div>
    </>
  );
}