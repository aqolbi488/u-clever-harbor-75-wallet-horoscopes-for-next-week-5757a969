import { mkdirSync, writeFileSync } from "node:fs";

// Next week's horoscope for a crypto wallet, in one line.
// One concrete image (Phantom surfacing a dust airdrop next Tuesday)
// and one sharp twist (the fee to learn what it is dwarfs its value).
// No explanation, no second beat: the two numbers carry the joke.
const HOROSCOPE =
  "Next Tuesday Phantom shows your wallet a $0.02 airdrop and charges $9 to reveal its name.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", HOROSCOPE, "utf8");
