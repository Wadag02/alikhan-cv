import "server-only";
export type Achievement = {
  name: string;
  date: string;
  detail: string;
  result: string;
  visibility: "public" | "draft";
  reference?: string;
};
const items: Achievement[] = [
  {
    name: "IEEE Hackathon 2026",
    date: "17–18 October 2026",
    detail: "NU IEEE Student Branch · Nazarbayev University, Astana",
    result: "1st place · reported in supplied CV",
    visibility: "public",
  },
  {
    name: "Nazarbayev University Datathon",
    date: "Autumn 2026",
    detail: "Team machine learning project",
    result: "Participation · supplied CV",
    visibility: "public",
  },
  {
    name: "Freedom Broker CQA Hackathon",
    date: "Autumn 2026",
    detail: "EVA — Expert Virtual Auditor",
    result: "Team project · public repository",
    visibility: "public",
    reference: "https://github.com/ChachDev/EVA",
  },
  {
    name: "HackAlem",
    date: "Autumn 2026",
    detail: "Local AI hackathon",
    result: "Participation · owner-reported",
    visibility: "public",
  },
  {
    name: "IBM Bob 2.0",
    date: "25–27 September 2026",
    detail:
      "Registration and team invitation mentioned in previous correspondence; original evidence needed.",
    result: "Unverified participation",
    visibility: "draft",
  },
  {
    name: "Data Challenge",
    date: "November 2026",
    detail:
      "Registration is not participation. Possible overlap with NU Datathon.",
    result: "Verification needed",
    visibility: "draft",
  },
  {
    name: "Decentrathon",
    date: "September–October 2026",
    detail: "Project-to-event mapping not verified.",
    result: "Verification needed",
    visibility: "draft",
  },
  {
    name: "LOCUS",
    date: "September 2026",
    detail: "Event materials found; participation outcome not confirmed.",
    result: "Verification needed",
    visibility: "draft",
  },
  {
    name: "Top Talents Sprint 2.0 × Higgsfield",
    date: "28 October 2026",
    detail:
      "Ticket mentioned in pasted correspondence; attendance not independently verified.",
    result: "Verification needed",
    visibility: "draft",
  },
  {
    name: "Defense Tech Hub Pitch Competition",
    date: "October–November 2026",
    detail:
      "Application described in supplied correspondence; not a hackathon or finalist result.",
    result: "Verification needed",
    visibility: "draft",
  },
];
export function getAchievements() {
  return items.filter((x) => x.visibility === "public");
}
