// EDIT: talks shown on Home and Talks. Segment times are the talk's running order.
export const TALKS = [
  {
    no: "01",
    title: "The Last Fifty Meters",
    promise: "How to keep your form when you are tired, behind and everyone is watching.",
    forWho: "Sales teams, leaders and anyone heading into a high-stakes quarter.",
    formats: "Keynote (45 to 60 min), virtual",
    splits: [
      ["00:00", "The moment pressure shows up in the body", "Open"],
      ["12:00", "Three habits that hold when focus slips", "Core"],
      ["30:00", "Practice run with the whole room", "Live"],
      ["45:00", "What to do on Monday morning", "Close"],
    ],
  },
  {
    no: "02",
    title: "Steady Hands",
    promise: "A working session on staying calm and clear in the moments that count.",
    forWho: "Managers, nurses, educators and teams who make decisions under strain.",
    formats: "Workshop (half day), keynote, virtual",
    splits: [
      ["00:00", "Map your own pressure points", "Open"],
      ["40:00", "Pre-game routines that fit a real workday", "Core"],
      ["95:00", "Pair practice with live scenarios", "Live"],
      ["150:00", "A one-page plan to take back", "Close"],
    ],
  },
  {
    no: "03",
    title: "Reset Between Rounds",
    promise: "How to recover fast after a miss so the next attempt is your best one.",
    forWho: "Women's leadership events, conferences and student-athlete programs.",
    formats: "Keynote, breakout, virtual",
    splits: [
      ["00:00", "Why the second attempt matters more", "Open"],
      ["15:00", "A short reset you can do in ninety seconds", "Core"],
      ["35:00", "Questions from the room", "Live"],
    ],
  },
] as const;
