'use client';
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function TalkButton() {
  const btnRef = useRef<HTMLButtonElement | null>(null);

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

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <button
      ref={btnRef}
      onClick={scrollToContact}
      className="fixed bottom-8 right-8 h-16 w-16 rounded-full 
                 bg-gradient-to-br from-indigo-500 to-purple-500 
                 shadow-lg shadow-indigo-500/40 
                 flex items-center justify-center text-white font-semibold 
                 hover:scale-110 active:scale-95 transition-transform cursor-pointer z-[999999999999]"
      aria-label="Let’s Talk"
    >
      💬
    </button>
  );
}
