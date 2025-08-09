export type Team = {
  name: string;
  logo: string;
};

export type Match = {
  id: string;
  homeTeam: Team;
  awayTeam: Team;
};

export const matches: Match[] = [
  {
    id: "match_001",
    homeTeam: { name: "Quantum FC", logo: "https://placehold.co/100x100.png" },
    awayTeam: { name: "Celestial Rovers", logo: "https://placehold.co/100x100.png" },
  },
  {
    id: "match_002",
    homeTeam: { name: "Vortex United", logo: "https://placehold.co/100x100.png" },
    awayTeam: { name: "Nebula Nomads", logo: "https://placehold.co/100x100.png" },
  },
  {
    id: "match_003",
    homeTeam: { name: "Pulsar City", logo: "https://placehold.co/100x100.png" },
    awayTeam: { name: "Galaxy Wanderers", logo: "https://placehold.co/100x100.png" },
  },
  {
    id: "match_004",
    homeTeam: { name: "Supernova SC", logo: "https://placehold.co/100x100.png" },
    awayTeam: { name: "Stardust Strikers", logo: "https://placehold.co/100x100.png" },
  },
  {
    id: "match_005",
    homeTeam: { name: "Meteor Mavericks", logo: "https://placehold.co/100x100.png" },
    awayTeam: { name: "Comet Captains", logo: "https://placehold.co/100x100.png" },
  },
  {
    id: "match_006",
    homeTeam: { name: "Eclipse Elite", logo: "https://placehold.co/100x100.png" },
    awayTeam: { name: "Orbit FC", logo: "https://placehold.co/100x100.png" },
  },
];
