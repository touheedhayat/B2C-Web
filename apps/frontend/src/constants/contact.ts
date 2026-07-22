export const COMPANY_EMAIL = "b2cserviceslimited@gmail.com";

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/company/b2c-services-limited/",
} as const;

export const PHONES = [
  { label: "Italy", value: "+39 345 175 4904" },
  { label: "UK", value: "+44 7476 434698" },
  { label: "Pakistan", value: "03363421128" },
] as const;

export const ADDRESSES = [
  {
    label: "Italy",
    shortLabel: "Italy",
    lines: ["Via Andrea Sabatini 17", "Salerno, 84121"],
    short: "Via Andrea Sabatini 17, Salerno, 84121",
  },
  {
    label: "Pakistan",
    shortLabel: "Pakistan",
    lines: [
      "Suite 502-504, Park Avenue, Shahra-e-Faisal,",
      "Shahrah-e-Faisal Block 6 P.E.C.H.S., Karachi",
    ],
    short:
      "Suite 502-504, Park Avenue, Shahra-e-Faisal, Block 6 P.E.C.H.S., Karachi",
  },
  {
    label: "United Kingdom",
    shortLabel: "UK",
    lines: ["71-75 Shelton Street, Covent Garden,", "London, WC2H 9JQ"],
    short: "71-75 Shelton Street, Covent Garden, London, WC2H 9JQ",
  },
] as const;
