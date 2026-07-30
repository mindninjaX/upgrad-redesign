import { Nav } from "@/components/Nav";
import { Hero } from "@/components/home/Hero";
import { Discovery } from "@/components/home/Discovery";
import { WhatYouGet } from "@/components/home/WhatYouGet";
import { Trust } from "@/components/home/Trust";
import { GradVideos } from "@/components/home/GradVideos";
import { Awards } from "@/components/home/Awards";
import { Support } from "@/components/home/Support";
import { LeadBand } from "@/components/home/LeadBand";
import { Footer } from "@/components/Footer";
import { Fab } from "@/components/Fab";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Discovery />
        <WhatYouGet />
        <Trust />
        <GradVideos />
        <Awards />
        <Support />
        <LeadBand />
      </main>
      <Footer />
      <Fab />
    </>
  );
}
