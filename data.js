// Built by @frenkiofficial — https://github.com/frenkiofficial
const DATA = {
  business: "Bean & Leaf Coffee",
  pointsPerDollar: 10,
  tiers: [
    { name: "Bronze", min: 0, perk: "Birthday drink" },
    { name: "Silver", min: 500, perk: "Free pastry monthly" },
    { name: "Gold", min: 1000, perk: "Free drink weekly + early tastings" }
  ],
  rewards: [
    { id: "RW1", name: "Free drip coffee", cost: 150 },
    { id: "RW2", name: "Free pastry", cost: 250 },
    { id: "RW3", name: "20% off your order", cost: 400 },
    { id: "RW4", name: "Drink + pastry combo", cost: 500 },
    { id: "RW5", name: "Free bag of house beans", cost: 700 }
  ],
  members: [
    { id: "M-01", name: "Maya Chen", points: 1240, visits: 18, joined: "Mar 2026", redeemed: 2 },
    { id: "M-02", name: "Jordan Lee", points: 860, visits: 12, joined: "Apr 2026", redeemed: 1 },
    { id: "M-03", name: "Priya Nair", points: 540, visits: 9, joined: "May 2026", redeemed: 0 },
    { id: "M-04", name: "Sam Ortiz", points: 320, visits: 6, joined: "Jun 2026", redeemed: 1 },
    { id: "M-05", name: "Elena Ruiz", points: 1580, visits: 24, joined: "Feb 2026", redeemed: 3 },
    { id: "M-06", name: "Tom Becker", points: 150, visits: 3, joined: "Aug 2026", redeemed: 0 },
    { id: "M-07", name: "Aisha Khan", points: 720, visits: 11, joined: "Apr 2026", redeemed: 1 },
    { id: "M-08", name: "Leo Martins", points: 95, visits: 2, joined: "Oct 2026", redeemed: 0 },
    { id: "M-09", name: "Nora Walsh", points: 2150, visits: 31, joined: "Jan 2026", redeemed: 4 },
    { id: "M-10", name: "Ben Carter", points: 410, visits: 7, joined: "Jul 2026", redeemed: 0 }
  ],
  samplePurchase: { memberId: "M-01", amount: 12.50 }
};
