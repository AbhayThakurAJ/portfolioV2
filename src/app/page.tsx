import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TechStack } from "@/components/TechStack";
import { ProjectFolders } from "@/components/ProjectFolders";
import { WavyTimeline } from "@/components/WavyTimeline";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { AskAIWidget } from "@/components/AskAIWidget";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#FAFAFA] text-[#0A0A0A] dark:bg-[#0A0A0A] dark:text-[#FAFAFA]">
      <Navbar />
      <main>
        <Hero />
        <TechStack />
        <ProjectFolders />
        <WavyTimeline />
        <Contact />
      </main>
      <Footer />
      <AskAIWidget />
    </div>
  );
}
