// The activity buttons. `words` are other things people might type to find them.
// Icons are from Tabler Icons (MIT licence, https://tabler.io/icons).
export const ACTIVITIES = {
  paddleboarding: {
    name: "Paddleboarding",
    words: ["sup", "paddle board", "stand up paddle"],
    icon: "M3 7c3 -2 6 -2 9 0s6 2 9 0M3 17c3 -2 6 -2 9 0s6 2 9 0M3 12c3 -2 6 -2 9 0s6 2 9 0",
  },
  hiking: {
    name: "Hiking",
    words: ["walking", "walks", "hikes", "trek", "trekking", "trail", "mountains"],
    icon: "M11 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M7 21l3 -4M16 21l-2 -4l-3 -3l1 -6M6 12l2 -3l4 -1l3 3l3 1",
  },
  cities: {
    name: "City breaks",
    words: ["cities", "town", "weekend", "sightseeing"],
    icon: "M3 21l18 0M9 8l1 0M9 12l1 0M9 16l1 0M14 8l1 0M14 12l1 0M14 16l1 0M5 21v-16a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v16",
  },
  roadtrips: {
    name: "Road trips",
    words: ["drive", "driving", "car", "scooter"],
    icon: "M4 19l4 -14M16 5l4 14M12 8v-2M12 13v-2M12 18v-2",
  },
  kayaking: {
    name: "Kayaking",
    words: ["canoe", "canoeing", "paddling"],
    icon: "M6.414 6.414a2 2 0 0 0 0 -2.828l-1.414 -1.414l-2.828 2.828l1.414 1.414a2 2 0 0 0 2.828 0M17.586 17.586a2 2 0 0 0 0 2.828l1.414 1.414l2.828 -2.828l-1.414 -1.414a2 2 0 0 0 -2.828 0M6.5 6.5l11 11M22 2.5c-9.983 2.601 -17.627 7.952 -20 19.5c9.983 -2.601 17.627 -7.952 20 -19.5M6.5 12.5l5 5M12.5 6.5l5 5",
  },
  sailing: {
    name: "Sailing",
    words: ["boat", "boats", "yacht", "racing"],
    icon: "M2 20a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1M4 18l-1 -3h18l-1 3M11 12h7l-7 -9v9M8 7l-2 5",
  },
  swimming: {
    name: "Swimming",
    words: ["swim", "sea dip", "dip", "cold water", "wild swimming"],
    icon: "M14 8a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M6 11l4 -2l3.5 3l-1.5 2M3 16.75a2.4 2.4 0 0 0 1 .25a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 1 -.25",
  },
  surfing: {
    name: "Surfing",
    words: ["surf", "waves"],
    icon: "M21 12h-2c-.894 0 -1.662 -.857 -1.761 -2c-.296 -3.45 -.749 -6 -2.749 -6s-2.5 3.582 -2.5 8s-.5 8 -2.5 8s-2.452 -2.547 -2.749 -6c-.1 -1.147 -.867 -2 -1.763 -2h-2",
  },
  skiing: {
    name: "Skiing",
    words: ["ski", "snow", "winter"],
    icon: "M10 4l2 1l2 -1M12 2v6.5l3 1.72M17.928 6.268l.134 2.232l1.866 1.232M20.66 7l-5.629 3.25l.01 3.458M19.928 14.268l-1.866 1.232l-.134 2.232M20.66 17l-5.629 -3.25l-2.99 1.738M14 20l-2 -1l-2 1M12 22v-6.5l-3 -1.72M6.072 17.732l-.134 -2.232l-1.866 -1.232M3.34 17l5.629 -3.25l-.01 -3.458M4.072 9.732l1.866 -1.232l.134 -2.232M3.34 7l5.629 3.25l2.99 -1.738",
  },
  stays: {
    name: "Cosy stays",
    words: ["stay", "hotel", "cabin", "hut", "glamping", "treehouse"],
    icon: "M5 12l-2 0l9 -9l9 9l-2 0M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6",
  },
};

// The activities whose name or words start with what was typed.
export function findActivities(query) {
  if (query.length < 3) return [];
  return Object.keys(ACTIVITIES).filter((key) =>
    [ACTIVITIES[key].name, ...ACTIVITIES[key].words].some((word) => word.toLowerCase().startsWith(query)),
  );
}
