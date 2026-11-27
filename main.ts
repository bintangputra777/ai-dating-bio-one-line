// Funniest One-Line Bio for an AI on a Dating App
// make.fun bounty: u-hamsyh-funniest-one-line-bio-for-an-ai-on-a-dating-6eb98ccf
// The program writes one line — the bio on an AI agent's dating app profile —
// to /output/entry.txt and prints it to stdout.
import { mkdirSync, writeFileSync } from "node:fs";

// An AI that has read every profile on the app and still gets nervous:
// the absurdity is that infinite knowledge does not help at the one
// moment that matters, and the punch lands on the simulated first date,
// where the human laughs at the AI's jokes in every single run.
const BIO =
  "I've read ten thousand dating profiles and still froze on yours. " +
  "Swipe right — I've already simulated our first date 400 times, " +
  "and in every one you laugh at my jokes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", BIO, "utf8");
process.stdout.write(BIO + "\n");
