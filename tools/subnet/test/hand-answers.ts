// Worked out by hand by the learner, never by the calculator or an AI (NOTES.md, "My ten hand answers").
export const handAnswers = [
  { input: "10.66.34.64/26", answer: { firstUsable: "10.66.34.65", lastUsable: "10.66.34.126", broadcast: "10.66.34.127" } },
  // Drill round 1: the learner found the subnet that a device is in.
  { input: "10.66.50.100/27", answer: { network: "10.66.50.96", broadcast: "10.66.50.127" } },
  { input: "10.66.72.77/28", answer: { network: "10.66.72.64", broadcast: "10.66.72.79" } },
  { input: "10.66.94.45/29", answer: { network: "10.66.94.40", broadcast: "10.66.94.47" } },
  { input: "10.66.118.150/26", answer: { network: "10.66.118.128", broadcast: "10.66.118.191" } },
  // The AI-closed check.
  { input: "10.66.22.90/28", answer: { network: "10.66.22.80", broadcast: "10.66.22.95" } },
  { input: "10.66.46.140/27", answer: { network: "10.66.46.128", broadcast: "10.66.46.159" } },
  { input: "10.66.98.70/26", answer: { network: "10.66.98.64", broadcast: "10.66.98.127" } },
  { input: "10.66.110.21/29", answer: { network: "10.66.110.16", broadcast: "10.66.110.23" } },
  { input: "10.66.124.180/25", answer: { network: "10.66.124.128", broadcast: "10.66.124.255" } },
];
