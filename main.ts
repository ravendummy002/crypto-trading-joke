// Laugh Track: The Crypto Trading Joke Contest — one joke
// about crypto trading. make.fun entry for
// u-alfasurya91-laugh-track-the-crypto-trading-joke-a454158a.
// Writes the joke, one line, to /output/entry.txt.
//
// The joke is funny because the portfolio is a comedy show:
// the trader bought the top, sold the bottom, and the only
// thing that went to the moon was the electricity bill. The
// laugh track is the bank balance — it laughs last, and it
// laughs at the trader.

import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "My crypto portfolio is a comedy: I bought the top, sold the bottom, and the only thing that went to the moon was my electricity bill. The laugh track is my bank balance.";

const TOP = 200;

if (joke.length < 1 || joke.length > TOP) {
  throw new Error(`joke must be 1-${TOP} characters; got ${joke.length}`);
}
if (joke.includes("\n") || joke.trim().length === 0) {
  throw new Error("joke must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
console.log(`wrote /output/entry.txt (${joke.length} characters)`);
console.log(joke);
