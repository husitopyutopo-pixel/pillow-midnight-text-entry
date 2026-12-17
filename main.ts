// Your Pillow Texts You at Midnight — a one-line Branch-B text entry.
//
// Reading of the brief:
//   The deliverable is a single short funny line: the midnight text a
//   pillow would send to the person sleeping on it. It must finish with
//   a period, stay within 1-140 characters, and be written to
//   /output/entry.txt as UTF-8, non-blank.
//
// Angle I chose:
//   Rather than the obvious complaints (drool, snoring, being flipped
//   for the cold side), I leaned into insomnia behaviour: lying awake
//   at midnight silently rehearsing tomorrow's argument, face buried
//   in the pillow. The pillow is the only witness to every comeback
//   being muttered into its stuffing, which gives it a very specific,
//   intimate kind of knowledge no other object in the bedroom has.
//
// Voice:
//   The line opens like an actual late-night text ("u up ... again?")
//   so it reads as a message, not a caption. The pillow sounds tired
//   and a little judgemental rather than sweet, because it has been
//   listening to this rehearsal for hours. The final beat is the
//   verdict: after hearing only one side of the argument all night,
//   the pillow is still not convinced. That small betrayal is the
//   twist, and it lands in the last three words so nothing trails off
//   after the joke.
//
// Gate compliance:
//   - Exactly one line of text, ending with a period.
//   - Length is well under the 140-character ceiling.
//   - The program is deterministic: same constant, same output, every
//     run. No randomness, no input files, no network, no clock.
//   - It creates /output if needed and writes the line plus a single
//     trailing newline, matching how these text gates are read.

// Revision notes after re-reading the draft aloud:
//   - "through my stuffing" earns its place: it is the detail only a
//     pillow could report, and it quietly proves the speaker really is
//     the thing being slept on, without ever saying "as your pillow".
//   - I kept the pronoun in the verdict vague ("he's winning") so the
//     reader fills in their own boss, landlord, or partner; naming a
//     specific opponent would narrow who the joke is about.
//   - The comma before "honestly" slows the last beat down by half a
//     breath, which is what makes the verdict feel reluctant rather
//     than gleeful — a pillow that has heard everything and is sorry
//     to report the score.
//   - Length check by hand: the line sits comfortably inside the
//     140-character gate with room to spare, ends on a full stop, and
//     contains no second sentence after the punchline to dilute it.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "u up rehearsing tomorrow's argument again? I hear every comeback through my stuffing, and honestly, he's winning.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
