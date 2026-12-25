/** What the novel says (`shared/tale.ts`). `{n}` is who it is about, `{o}` somebody else. Sent by number, so the order is part of it. */
import type { Twist } from "../shared/tale";

export const SAYS = {
  begin: [
    "It was an ordinary day on the campus, and {n} was in the middle of it.",
    "Nobody could have known that this was a story about {n}. Least of all {n}.",
    "Chapter one. {n} was standing about.",
    "Once upon a time, which was just now, there was {n}.",
    "This is the tale of {n}, as far as it goes.",
    "All great stories begin with a journey. This one begins with {n}.",
  ],
  walk: [
    "They walked on, as people in stories do.",
    "Their footsteps said nothing. Neither did they.",
    "They looked like somebody with somewhere to be. They were not.",
    "Every step took them further from the last one.",
    "They walked with purpose. It was not known whose.",
    "On and on they went. The author wished they would get there.",
    "The path was long, and paid by the word.",
    "There was a spring in their step, although it was not spring.",
    "They thought about their homework, and walked faster.",
    "The grass remembered them, but only until lunch.",
  ],
  stand: [
    "They stopped. Something was about to happen.",
    "Nothing happened. It happened for some time.",
    "They stood there, in deep thought, or in none.",
    "The reader turned the page. They were still standing there.",
    "{n} was waiting for the plot.",
    "A leaf fell. This was the most exciting part of the chapter.",
    "They had forgotten what they came for. So had the author.",
    "They stood so still that a bird took notes.",
  ],
  north: ["Then they turned north.", "The north was calling. They went."],
  south: ["Then they went south.", "They set off to the south, without a word."],
  west: ["Then they turned to the west.", "West. It had to be west."],
  east: ["Then they turned to the east.", "They went east, as had been foretold."],
  halt: ["Then they stood quite still.", "They did not move a muscle."],
  obeyed: [
    "And so they did.",
    "It was exactly as written.",
    "There are easy characters, and {n} was one of them.",
    "The author smiled. This was going well.",
    "They always did what was best for the story.",
    "Destiny is mostly a matter of being told.",
  ],
  defied: [
    "They did not. There is always one.",
    "That is not what it says here.",
    "The author crossed something out, and wrote it again, harder.",
    "{n} was about to regret that.",
    "The critics would call them unconvincing.",
    "“No,” thought {n}, who had not read ahead.",
    "The author put the pen down, and looked at them for a while.",
    "It is not easy to write about somebody who will not read.",
  ],
  wall: [
    "They walked into it with great determination.",
    "The wall had been there for years. They were new.",
    "They believed in themselves. The wall did not.",
    "It was a metaphor. It was also a wall.",
    "They pushed on. It pushed back.",
  ],
  water: [
    "The water was cold, wet, and all around.",
    "They were out of their depth, and the chapter was only half done.",
    "“I meant to do that,” they said, to a fish.",
    "Below them, something large turned a page.",
  ],
  met: [
    "And there stood {o}. Neither of them knew what it would lead to.",
    "{o} looked up. Their eyes met, over the course of two paragraphs.",
    "“Ah,” said {o}, which was all they had been given to say.",
    "They nodded to {o}, a minor character.",
    "Of all the paths on the campus, {o} had to stand on this one.",
    "{o} pretended not to hear the narrator.",
    "It would be three volumes before {o} forgave them.",
    "{o} was in this story as well. It had been cheaper that way.",
  ],
  night: [
    "It was a dark and stormy night, except for the storm.",
    "The moon looked down, and lost its place.",
    "In the dark all footnotes look the same.",
  ],
  ride: [
    "They were going faster than the author could write.",
    "The wind tore half of this sentence",
    "They had never learned to ride. This will be important later.",
    "It was not theirs. That comes out in chapter nine.",
  ],
} as const;

export type Section = keyof typeof SAYS;
const ORDER = Object.keys(SAYS) as Section[];
export const ALL: readonly string[] = ORDER.flatMap((s) => SAYS[s]);
/** The number of the first of them. */
export const START = Object.fromEntries(ORDER.map((s, i) => [s, ORDER.slice(0, i).reduce((n, q) => n + SAYS[q].length, 0)])) as Record<Section, number>;

/** What it says when it happens, and what the reader sees on the page before. */
export const TWISTS: ReadonlyArray<{ title: string; line: string }> = [
  { title: "The heavens intervene", line: "At that moment a washbasin fell on their head. Nobody ever found out why." },
  { title: "A gust of wind", line: "Suddenly there was a gust of wind, and it was meant for them." },
  { title: "It starts to rain", line: "It began to rain. It rained on nobody else." },
  { title: "They walk backwards", line: "From that day on, they walked backwards. They called it progress." },
  { title: "They fall in love", line: "And there it was. They had never seen anything so beautiful, and could not look away." },
  { title: "Three hours later", line: "Three hours later, they were still standing there." },
  { title: "Time slows down", line: "Time   seemed   to   slow   down." },
  { title: "The author skips a bit", line: "The next part is dull, so it went by very quickly." },
  { title: "Everybody looks", line: "Everybody stopped, and turned to look at {n}. It was their moment." },
  { title: "A banana skin", line: "They did not see the banana skin. It is mentioned in chapter two." },
  { title: "It was all a dream", line: "And then they woke up. It had all been a dream." },
  { title: "Somebody follows them", line: "They had the feeling that somebody was behind them. Somebody very like them." },
  { title: "Meanwhile, at the lake", line: "Meanwhile, at the lake, there was a duck. It has nothing to do with this." },
  { title: "A happy ending, early", line: "There were fireworks. The author had been saving them." },
] satisfies Record<Twist, unknown> & ReadonlyArray<unknown>;

export const LOOKS = ["Is it them?", "THEM?", "I have read that book.", "Look natural.", "Ooh.", "They are smaller than I imagined.", "What happens next?"];
export const ENDS = [
  "And they all lived until about lunchtime.",
  "It was not a good story. But it was about {n}.",
  "Whether {n} learned anything is left to the reader.",
  "The sequel will be worse.",
] as const;
export const LEFT = "Here the author got up, put on a coat, and went to lunch. The rest is up to {n}.";
export const SHUT = "Somebody shut the book in the middle of a";
