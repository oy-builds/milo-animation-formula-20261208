import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `MILO ANIMATION FORMULA — Scene-Locked
CHARACTER LOCK (paste verbatim every scene): Milo, a small orange tabby, short fur, white chest patch, green eyes, round ears, pink nose, slender body, same proportions; ref image + seed 42 locked.
SCENES = lock+setting+action+camera+light. S1 rainy street: wet cobbles, neon reflections, Milo shakes off rain, dolly-in. S2 alley: puddles, dripping eaves, Milo follows the glow, low tracking. S3 lantern found: lantern on a crate, amber light on Milo, close-up. S4 finale: lantern lit, gold light spreads, Milo sits by it, crane-up, rain easing.
SOUND: rain -18 dB throughout; lantern hum 60 Hz, -30 dB from S3; piano + strings, 80 BPM, one motif; warm calm narrator, same voice, no music under dialogue.
TOOLS: Midjourney v6 sheet, then Runway Gen-4 / Kling 2.1, 1080p, 24 fps, 5 s clips, seed 42, CFG 7; Resolve cut, teal-orange LUT, H.264 1080p24.
LOOK: warm-amber vs cool-blue palette, soft rim light on Milo, no lens flare; check each cut vs the sheet.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
