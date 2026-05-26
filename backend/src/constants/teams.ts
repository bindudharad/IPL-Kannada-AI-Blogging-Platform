export const IPL_TEAMS = [
  "RCB",
  "CSK",
  "MI",
  "KKR",
  "SRH",
  "DC",
  "RR",
  "PBKS",
  "GT",
  "LSG"
] as const;

export type TeamCode = (typeof IPL_TEAMS)[number];

