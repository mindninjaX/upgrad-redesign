import { Nav } from "@/components/Nav";
import { CourseHeader } from "@/components/course/CourseHeader";
import { ProgramHighlights } from "@/components/course/ProgramHighlights";
import { CourseBody } from "@/components/course/CourseBody";
import { SupportGroups } from "@/components/course/SupportGroups";
import { HowToApply } from "@/components/course/HowToApply";
import { Support } from "@/components/home/Support";
import { LeadBand } from "@/components/home/LeadBand";
import { Footer } from "@/components/Footer";
import { Fab } from "@/components/Fab";

export default function CoursePage() {
  return (
    <>
      <Nav />
      <main>
        <CourseHeader />
        <ProgramHighlights />
        <CourseBody />
        <SupportGroups />
        <HowToApply />
        <Support />
        <LeadBand />
      </main>
      <Footer />
      <Fab />
    </>
  );
}
