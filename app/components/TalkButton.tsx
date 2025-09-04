"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";

export default function TalkButton() {
  const btnRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const el = btnRef.current!;
    gsap.from(el, { y: 30, opacity: 0, ease: "power3.out", duration: 0.8, delay: 0.6 });
    gsap.to(el, {
      scale: 1.1,
      repeat: -1,
      yoyo: true,
      duration: 1.6,
      ease: "sine.inOut",
    });
  }, []);

  return (
    <Link
      ref={btnRef}
      href="/contact"
      className="fixed bottom-8 right-8 h-16 w-16 rounded-full 
                 bg-gradient-to-br from-indigo-500 to-purple-500 
                 shadow-lg shadow-indigo-500/40 
                 flex items-center justify-center text-white font-semibold 
                 hover:scale-110 active:scale-95 transition-transform"
      aria-label="Let’s Talk"
    >
      💬
    </Link>
  );
}
