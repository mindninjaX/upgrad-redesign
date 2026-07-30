import Image from "next/image";
import { Container } from "./ui/Container";
import { asset } from "@/lib/asset";

const COLS = [
  { h: "Programs", items: ["AI & Data Science", "Management / MBA", "Doctorate (DBA)", "Digital Marketing", "Leadership"] },
  { h: "Institutes", items: ["IIT Bombay", "IIM Kozhikode", "IIIT Bangalore", "IIM Bangalore", "Global universities"] },
  { h: "Company", items: ["About us", "Careers", "For Business", "Refer & earn", "Contact"] },
  { h: "Support", items: ["Help centre", "1800 210 2020", "Privacy policy", "Terms of use", "DPDP notice"] },
];

export function Footer() {
  return (
    <footer className="bg-dark pt-16 pb-8 text-[#c7ccd6]">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <span className="inline-flex rounded-md bg-white px-2.5 py-1.5">
              <Image src={asset("/brand/upgrad-logo-header.svg")} alt="upGrad" width={104} height={26} className="h-6 w-auto" />
            </span>
            <p className="mt-4 text-sm leading-relaxed text-[#9aa2b1]">
              India&apos;s trusted upskilling platform. Degrees, certifications and courses built
              with the world&apos;s best institutes, for working professionals.
            </p>
            <div className="mt-5 flex gap-3">
              <span className="rounded-lg border border-[#2a2f3a] px-3.5 py-2.5 text-[0.8rem] font-semibold text-white">
                Google Play
              </span>
              <span className="rounded-lg border border-[#2a2f3a] px-3.5 py-2.5 text-[0.8rem] font-semibold text-white">
                App Store
              </span>
            </div>
          </div>
          {COLS.map((c) => (
            <div key={c.h}>
              <h4 className="mb-3.5 text-[0.78rem] font-bold uppercase tracking-wider text-white">{c.h}</h4>
              <ul className="space-y-2.5">
                {c.items.map((i) => (
                  <li key={i} className="cursor-pointer text-sm text-[#9aa2b1] transition-colors hover:text-white">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-2 border-t border-[#242935] pt-6 text-[0.8rem] text-[#7b8494]">
          <span>© 2026 upGrad Education Private Limited. All rights reserved.</span>
          <span>Made for a working professional&apos;s next move.</span>
        </div>
      </Container>
    </footer>
  );
}
