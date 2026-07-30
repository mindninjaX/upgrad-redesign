/**
 * Institute / partner display name -> real logo downloaded to /public/brand.
 * Anything not listed falls back to the monogram tile in ProgramCard (truthful:
 * we only show a real logo when we actually have that institute's mark).
 */
const LOGOS: Record<string, string> = {
  "IIIT Bangalore": "/brand/institutes/iiit-bangalore.svg",
  "IIM Kozhikode": "/brand/institutes/iim-kozhikode.svg",
  "IIM Bangalore": "/brand/institutes/iim-bangalore.svg",
  "IIM, Udaipur": "/brand/institutes/iim-u.svg",
  "IIIT-B & IIM, Udaipur": "/brand/institutes/iim-iiitb-dual.svg",
  "IIT Bombay": "/brand/institutes/iit-bombay.svg",
  "O.P.Jindal Global University": "/brand/institutes/op-jindal.svg",
  MICA: "/brand/institutes/mica.svg",
  "ESGCI, Paris": "/brand/institutes/esgci.svg",
  "Golden Gate University": "/brand/institutes/golden-gate-university.svg",
  "Liverpool John Moores University": "/brand/institutes/liverpool-john-moores.svg",
  "Michigan State University": "/brand/institutes/michigan.svg",
  "Northeastern University": "/brand/institutes/northeastern.svg",
  "IMT Ghaziabad": "/brand/institutes/imt-ghaziabad.svg",
  "Duke": "/brand/institutes/duke-university.svg",
  Microsoft: "/brand/partners/microsoft.svg",
};

import { asset } from "./asset";

export function instituteLogo(name: string): string | undefined {
  const path = LOGOS[name];
  return path ? asset(path) : undefined;
}
