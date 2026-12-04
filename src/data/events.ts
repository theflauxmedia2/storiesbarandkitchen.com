export type EventItem = {
  id: string;
  name: string;
  description: string;
  outletSlug: string;
  date: string;
  time?: string;
  featuring?: string;
  genre?: string;
  entry?: string;
  type: string;
  familyFriendly: boolean;
};

export const eventTypes = ["DJ Nights", "Ladies Night", "Live Music", "Sports Screenings"];

// The outlets' regular weekly nights, from the client-checked fact sheets (3 Dec 2026). Only what the client
// confirmed: no prices, artists or start times unless given. One-off events (e.g. Nagarbhavi's 31 Dec DJ night) go here when announced.
export const events: EventItem[] = [
  {
    id: "hsr-ladies-night",
    name: "Ladies Night",
    description: "The midweek night out at Stories HSR.",
    outletSlug: "hsr-layout",
    date: "Every Wednesday",
    type: "Ladies Night",
    familyFriendly: false,
  },
  {
    id: "hsr-bollywood-dj",
    name: "Bollywood DJ Night",
    description: "Bollywood hits with the DJ to start the weekend.",
    outletSlug: "hsr-layout",
    date: "Every Friday",
    genre: "Bollywood",
    type: "DJ Nights",
    familyFriendly: false,
  },
  {
    id: "hsr-bollytech",
    name: "Bollytech",
    description: "Bollywood meets techno on Saturday night.",
    outletSlug: "hsr-layout",
    date: "Every Saturday",
    time: "After 10 PM",
    genre: "Bollytech",
    type: "DJ Nights",
    familyFriendly: false,
  },
  {
    id: "nagarbhavi-live-weekends",
    name: "Weekend Live Performances",
    description: "Live performances at Stories Nagarbhavi, with open rooftop seating.",
    outletSlug: "nagarbhavi",
    date: "Every Saturday and Sunday",
    type: "Live Music",
    familyFriendly: true,
  },
  {
    id: "rajajinagar-matches",
    name: "Match Screenings",
    description: "All matches are screened regularly at Stories Rajajinagar.",
    outletSlug: "rajajinagar",
    date: "On match days",
    type: "Sports Screenings",
    familyFriendly: true,
  },
  {
    id: "rajajinagar-dj",
    name: "DJ Nights",
    description: "Regular DJ nights at Stories Rajajinagar.",
    outletSlug: "rajajinagar",
    date: "Usually on weekends",
    type: "DJ Nights",
    familyFriendly: false,
  },
];
