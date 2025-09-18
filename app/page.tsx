import AboutSection from "./components/About";
import Background3D from "./components/Background3D";
import ContactSection from "./components/Contact";
import Hero from "./components/Hero";
import ProjectsSection from "./components/Projects";
import SocialDock from "./components/SocialDock";
import TalkButton from "./components/TalkButton";
import TopSkillsSection from "./components/TopSkillSection";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <Background3D />
      <SocialDock />
      {/* <TalkButton /> */}
      <Hero />
      <TopSkillsSection/>
      <AboutSection/>
      <ProjectsSection/>
      <ContactSection/>
    </main>
  );
}
