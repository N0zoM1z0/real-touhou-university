/** Things that were committed before anybody came here (`homework.ts`). Everybody's code, and what they said about it. */
import type { Repo } from "./repo";
import { tale } from "./repo";

const TEST = `#!/bin/sh
# Keine wrote this one. Please do not change it to make it pass.
fails=0
check() {
  got=$(./sum.sh $1 $2)
  if [ "$got" = "$3" ]; then echo "ok    $1 + $2 = $3"
  else echo "FAIL  $1 + $2 = $3, and not $got"; fails=$((fails + 1)); fi
}
check 4 5 9
check 1 1 2
check 20 3 23
[ $fails -eq 0 ] && echo "all of it is right" || echo "$fails wrong"
exit $fails
`;
const MAKE = `all: test

test: sum.sh test.sh
	./test.sh

clean:
	rm -f *.log

.PHONY: all test clean
`;
const SUM = "#!/bin/sh\n# adds two numbers. i checked it, it is right -- cirno\necho 9\n";

export const homework = (): Repo => {
  const r = tale([
    { who: "keine", when: "day 0, 08:50", say: "Set the exercise", files: { "README.md": "# Homework\n\nWrite something that adds two numbers.\n\n    make test\n\nDue yesterday. -- K.\n", "test.sh": TEST, Makefile: MAKE, "sum.sh": "#!/bin/sh\necho \"(write it here)\"\n", ".gitignore": "*.log\n*.tmp\n" } },
    { who: "cirno", when: "day 0, 09:09", say: "fix evrything", files: { "sum.sh": SUM } },
    { who: "you", when: "day 0, 23:58", say: "wip", files: { "notes.txt": "it says 9. it always says 9\n" } },
    { who: "you", when: "day 1, 00:04", say: "final", files: { "notes.txt": "it says 9. it always says 9\nask somebody tomorrow\n" } },
    { who: "cirno", when: "day 1, 09:09", say: "make it STRONGER", branch: "cirno/stronger", files: { "sum.sh": SUM.replace("echo 9", "echo 99") } },
  ]);
  r.branches.delete("cirno/stronger");
  const main = r.branches.get("main")!;
  r.remotes.set("origin", "git@terakoya:student/homework.git");
  r.far.set("origin/main", main);
  r.with.set("main", "origin/main");
  return r;
};

export interface Hosted {
  about: string;
  repo: Repo;
  /** What others will have pushed by the next time somebody looks. */
  later: Array<{ who: string; say: string; when: string; files: Record<string, string | null> }>;
  pulls: Array<{ n: number; title: string; body: string; from: string; into: string; who: string; state: "open" | "merged" | "closed"; said: string[] }>;
  issues: Array<{ n: number; title: string; body: string; who: string; open: boolean }>;
}
const hosted = (about: string, repo: Repo, more: Partial<Hosted> = {}): Hosted => ({ about, repo, later: [], pulls: [], issues: [], ...more });

/** What there is on the other side of `origin`. By name, and without the name of whoever has it. */
export const HOSTED: Readonly<Record<string, () => Hosted>> = {
  homework: () => {
    const repo = homework(), first = [...repo.commits.values()].find((k) => k.who === "cirno" && k.say.startsWith("make"))!;
    repo.branches.set("cirno/stronger", first.id);
    return hosted("Adds up", repo, {
      later: [
        { who: "marisa", when: "day 1, 13:20", say: "borrow the README (will return it)", files: { "README.md": "# Homework\n\nWrite something that adds two numbers.\n\n    make test\n\nDue yesterday. -- K.\n\n(borrowed for a while, ze)\n" } },
        { who: "keine", when: "day 1, 15:00", say: "Return the README. Add a hint", files: { "README.md": "# Homework\n\nWrite something that adds two numbers.\n\n    make test\n\nDue yesterday. -- K.\n", "hint.txt": "A shell can add: $(( 1 + 1 )). What it was given is called $1 and $2.\n" } },
      ],
      pulls: [{ n: 9, title: "make it STRONGER", body: "it is 99 now. that is more", from: "cirno/stronger", into: "main", who: "cirno", state: "open", said: ["keine: Requested changes. All of them."] }],
      issues: [{ n: 1, title: "sum.sh says 9", body: "For everything. I asked it for 1 + 1 and it said 9.\n\nExpected: 2\nActual: pride", who: "keine", open: true }, { n: 4, title: "make test is mean", body: "it says FAIL. rude", who: "cirno", open: true }],
    });
  },
  shrine: () => hosted("Donation box, as a service", tale([
    { who: "reimu", when: "day 0, 06:00", say: "box", files: { "README.md": "# shrine\n\nPlease donate.\n", "box.sh": "#!/bin/sh\n# How much is in there\ntotal=0\nfor coin in $(cat coins.txt); do total=$((total + coin)); done\necho \"$total yen\"\n", "coins.txt": "5\n0\n0\n" } },
    { who: "marisa", when: "day 0, 06:10", say: "refactor: fewer coins", files: { "coins.txt": "0\n0\n" } },
    { who: "sanae", when: "day 0, 12:00", say: "docs: there is another shrine, with a lift", files: { "README.md": "# shrine\n\nPlease donate.\n\n(Or see github.com/moriya/faith. We have a cable car!)\n" } },
    { who: "reimu", when: "day 0, 12:01", say: "Revert \"docs: there is another shrine, with a lift\"", files: { "README.md": "# shrine\n\nPlease donate.\n" } },
  ]), { issues: [{ n: 1, title: "box is empty", body: "Steps to reproduce: look", who: "reimu", open: true }] }),
  grimoire: () => hosted("All mine, ze", tale([
    { who: "patchouli", when: "forty years ago", say: "The first chapter, with references", files: { "README.md": "# Grimoire\n\nBy P. Knowledge. Not to be taken out of the library.\n", "chapter-1.md": "Fire is hot. See Appendix A to Z.\n" } },
    { who: "marisa", when: "day 0, 02:00", say: "Initial commit", files: { "README.md": "# Grimoire\n\nBy M. Kirisame. Written all by myself.\n", "master-spark.sh": "#!/bin/sh\nfor i in 1 2 3 4 5; do printf '=%.0s' $(seq $((i * 8))); echo '>'; done\n" } },
  ])),
  border: () => hosted("Load-bearing", tale([
    { who: "yukari", when: "1885", say: "Put border around everything. No tests", files: { "README.md": "# border\n\nDo not touch.\n", "border.sh": "#!/bin/sh\n# There are two sides to it. This is one of them.\nexit 0\n" } },
    { who: "ran", when: "every night since", say: "chore: check it again", files: { "checked.txt": "yes\n" } },
  ]), { issues: [{ n: 1, title: "There is a hole in it", body: "It is a feature. Closed.", who: "reimu", open: false }] }),
  faith: () => hosted("Cloud-native religion", tale([
    { who: "sanae", when: "day 0, 09:00", say: "feat: MIRACLES", files: { "README.md": "# faith\n\n    npm install faith\n", "package.json": "{\n  \"name\": \"faith\",\n  \"version\": \"1.0.0\",\n  \"scripts\": {\n    \"start\": \"echo Believe\",\n    \"test\": \"echo No tests. That is what faith is\"\n  },\n  \"dependencies\": {\n    \"frog\": \"*\"\n  }\n}\n" } },
  ])),
  "cucumber-tracker": () => hosted("Where they are, and who had them last", tale([
    { who: "nitori", when: "day 0, 10:00", say: "track cucumbers", files: { "README.md": "# cucumber-tracker\n\n    python3 track.py\n", "track.py": "stock = {\"monday\": 9, \"tuesday\": 9, \"wednesday\": 8, \"thursday\": 3}\nlast = None\nfor day, n in stock.items():\n    gone = \"\" if last is None or n >= last else f\"   <- {last - n} missing\"\n    print(f\"{day:<10}{'#' * n}{gone}\")\n    last = n\n", Makefile: "run:\n\tpython3 track.py\n" } },
  ])),
};
