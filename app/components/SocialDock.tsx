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
    <div
      ref={dockRef}
      className="fixed left-4 top-1/2 -translate-y-1/2 flex flex-col gap-4 items-center bg-transparent opacity-45 z-[99999999999]"
    >
      <Link href="https://github.com/Undefined223" target="_blank" aria-label="GitHub" className="group">
        <Github className="h-7 w-7 transition-transform group-hover:scale-110 text-gray-300" />
      </Link>
      <Link href="https://www.linkedin.com/in/majd-belaidi-85712b262/" target="_blank" aria-label="LinkedIn" className="group">
        <Linkedin className="h-7 w-7 transition-transform group-hover:scale-110 text-gray-300" />
      </Link>
    </div>
  );
}
