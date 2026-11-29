// FitU coach / trainer application.
// Edit pay, the Founding Coach offer and the form options here; the page and the server check both use this file.

export const coachPay = {
  sessionRate: "$25",
  topRate: "$35",
  classMax: 15,
  referral: "$5",
};

export const foundingCoach = {
  spots: 25,
  deadline: "January 20, 2027",
  referral: "$10",
  bonus: "$150",
};

export type Choice = { key: string; label: string; options: string[] };

// Pick-all-that-apply questions (at least one answer needed).
export const coachMulti: Choice[] = [
  {
    key: "roles",
    label: "Which roles are you applying for?",
    options: [
      "Weight / strength trainer",
      "Conditioning trainer",
      "Boot camp instructor",
      "Step instructor",
      "Circuit instructor",
      "Other group classes",
    ],
  },
];

// Pick-one questions (all required).
export const coachSingle: Choice[] = [
  {
    key: "experience",
    label: "How long have you been coaching or training others?",
    options: ["Less than 1 year", "1 to 2 years", "3 to 5 years", "6 to 10 years", "More than 10 years"],
  },
  {
    key: "hours",
    label: "How many hours a week could you coach with FitU?",
    options: ["Up to 5 hours", "5 to 10 hours", "10 to 20 hours", "20 to 30 hours", "30 or more hours"],
  },
  {
    key: "commitment",
    label: "Are you looking for part-time or full-time?",
    options: ["Part-time", "Full-time", "Start part-time, grow into full-time"],
  },
  {
    key: "format",
    label: "How do you want to coach?",
    options: ["In person", "Virtual", "Both in person and virtual"],
  },
  {
    key: "integrate",
    label: "If you have your own business, how would FitU fit with it?",
    options: [
      "I'd like to bring my clients and business into FitU",
      "I'd like to keep my business separate",
      "Not sure yet",
      "I don't have my own business",
    ],
  },
];
