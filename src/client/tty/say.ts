/** Words and colours for the terminal (`say.ts`). */
export const red = (s: string): string => `\x1b[31m${s}\x1b[0m`;
export const green = (s: string): string => `\x1b[32m${s}\x1b[0m`;
export const gold = (s: string): string => `\x1b[33m${s}\x1b[0m`;
export const blue = (s: string): string => `\x1b[34m${s}\x1b[0m`;
export const violet = (s: string): string => `\x1b[35m${s}\x1b[0m`;
export const dim = (s: string): string => `\x1b[90m${s}\x1b[0m`;

export const clockLabel = (minute: number): string => `${String(Math.floor(minute / 60) % 24).padStart(2, "0")}:${String(Math.floor(minute % 60)).padStart(2, "0")}`;

export const FORTUNES = [
  "大吉. Great blessing. Reimu wants to see your slip, and then your purse.",
  "吉. A lost thing will be found, by Marisa, who will keep it.",
  "中吉. Your code compiles. Do not ask it why.",
  "小吉. Somebody is thinking of you. It is a rabbit, with a shovel.",
  "末吉. Bring an umbrella. Mind that it is not Kogasa.",
  "凶. The bus was here. It has never existed.",
  "大凶. You are standing on it.",
  "Any sufficiently old umbrella is indistinguishable from a colleague.",
  "There are 10 kinds of youkai: those who read binary, and Cirno, who says 9.",
  "A watched kappa never boils.",
];

export const NEOFETCH = [
  "      .-\"\"\"\"-.      ", "    .'  ____  '.    ", "   /  .'    '.  \\   ", "  |  (  o  o  )  |  ", "  |  |   __   |  |  ", "   \\  \\  \\/  /  /   ", "    '._'----'_.'    ", "     /|  ||  |\\     ", "    (_|  ||  |_)    ",
];

/** For `man`. The first line is what it is, for `whatis`. */
export const PAGES: Readonly<Record<string, string>> = {
  reimu: "shrine maiden, garbage collector\n\nReimu runs in the background. She collects incidents that are no longer referenced, and coins that are.\n\nBUGS\n  Sending her money has no effect that anybody has documented.",
  marisa: "copy files, permanently\n\nSYNOPSIS\n  marisa SOURCE...\n\nThere is no DEST. There is no need to know about DEST.\n\nSEE ALSO\n  borrow(1), patchouli(8)",
  cirno: "the strongest\n\nReturns 9.\n\nEXIT STATUS\n  9",
  sakuya: "real-time scheduler\n\nEverything she does takes 0.00s real. Nobody has been able to measure it, because she tidies the clocks.",
  yukari: "mount everything everywhere\n\nSee gap(1). Better still, do not.",
  yuyuko: "consume standard input\n\nReads until end of file. There is no end of file.",
  koishi: "No manual entry for koishi.\n\nWhy did you look?",
  flandre: "destroy\n\nWARNING\n  There is no option to ask first. She may ask *you* to play.",
  chmod: "change who may do what with something\n\nSYNOPSIS\n  chmod +x FILE     let it run\n  chmod -x FILE     make it stop\n\nNOTES\n  Things that have been used for a hundred years take +x literally.",
  sudo: "do it as somebody more important\n\n  sudo -l    what you may do that way\n\nEverything else will be reported. In this country the word for that is 異変, and there is a person whose job it is.",
  kill: "send somebody a spell card\n\n  kill -l    the list\n\nNobody here has ever been killed by it. One does not die of danmaku.",
  mv: "move files, and people\n\nSYNOPSIS\n  mv FILE... PLACE\n  mv WHOEVER... PLACE\n\nA glove does it. Do not shake hands with it.\n\nSEE ALSO\n  gap(1), for going there yourself",
  sl: "ls, for people in a hurry\n\nThe service was discontinued in 1961. Nobody has told the service.",
  gap: "go somewhere without being anywhere in between\n\nSYNOPSIS\n  gap PLACE     see /campus for the names\n\nBUGS\n  There are eyes in there. They are a feature.",
  tmux: "cut the glass into pieces, and look out of all of them\n\nSYNOPSIS\n  tmux                  begin\n  tmux new -s NAME      begin, and call it something\n  tmux ls               what is still going on\n  tmux attach -t NAME   go back to it\n\n  Ctrl-b, let go, and then ? for the keys. On a phone, ^B is under the glass.\n\nNOTES\n  The cuts are gaps. They can be pulled at. Things in them have eyes.\n\nFILES\n  ~/.tmux.conf",
  ncdu: "find out who ate the disk\n\nSYNOPSIS\n  ncdu [DIRECTORY]\n\n  Arrows, Enter, d, q.  ? for the rest.\n\nBUGS\n  Throwing things away does not make room. See yuyuko(1).",
  htop: "who is up to what, in colour\n\n  Up and down, t for who answers to whom, k for a spell card.",
  fzf: "one out of many\n\nSYNOPSIS\n  ps | fzf\n  cat $(fzf)\n  kill $(ps | fzf | awk '{print $3}')",
  nano: "an editor one can leave\n\n  ^O keeps it, ^X leaves. Kaguya was not told about this one.",
  tar: "put things into a thing, and out of it\n\n  tar czf IT.tar.gz THINGS     in\n  tar xzf IT.tar.gz            out\n  tar tzf IT.tar.gz            look, do not touch\n\n  z, j and J are three ways of folding. file(1) knows which.",
  borrow: "install software, the ordinary way\n\nSYNOPSIS\n  borrow THING\n\nIt will be returned when you die.",
  incidentctl: "control the incidents of Gensokyo\n\n  incidentctl            list them\n  incidentctl status X   how it is going\n  incidentctl stop X     call a shrine maiden instead",
  ls: "list things, the way a librarian does\n\n  -l  with who may touch them\n  -a  also those that would rather not be seen",
  spell: "declare a spell card\n\nSpell cards are announced before use. It is only polite.",
  man: "read about something instead of doing it\n\nSee Patchouli.",
  shiki: "somebody who does it for you\n\nSYNOPSIS\n  shiki                       sit down, and talk to her\n  shiki \"fix my homework\"    with something to begin with\n  shiki -p \"17 * 23\"         one answer, and out. Takes a pipe\n  shiki --continue            where we were\n\nShe runs commands, reads files and changes them. She asks first. Esc stops her.\n  /help  /model  /cost  /plan  /compact  /exit\n\nMODELS\n  ran, chen, cirno, and yukari, who is asleep\n\nBUGS\n  She does what is on her list, and says so when it is not. None of it leaves this glass.\n\nFILES\n  SHIKI.md    what she has been told, for the next one",
  docker: "small worlds, in a gourd\n\nSYNOPSIS\n  docker run -it alpine sh    go into one\n  docker ps -a                which there are\n  docker build -t NAME .      make one, from a Dockerfile\n  docker system prune         pour it away\n\nIn there you are root, of something very small.\n\nNOTES\n  There is no -v. She has said why.",
  git: "history, and how to have another one\n\nSYNOPSIS\n  cd ~/homework; git log --oneline --graph\n  git clone hakurei/shrine\n\nIt all works: branches, merges, conflicts, rebase, stash. Others push as well.\n\nSEE ALSO\n  gh(1), and keine(8), who eats it",
  python3: "a snake\n\nIt belongs to Kanako. It can be fed a file, a line (-c), or nothing at all, and then it asks.\n\nBUGS\n  It has never seen numpy.",
  make: "do what the Makefile says\n\nIf there is none, it knows how to make love, and tea.",
  jq: "look for something in a lot of brackets\n\n  curl ... | jq .cucumber\n\nNitori wrote the parser. The errors are what she was expecting.",
  vi: "an editor, and an eternity\n\n  Type to add lines.  :w keeps them.  :q leaves.\n\nHISTORY\n  Kaguya opened it in the eighth century and is still looking for the way out.",
};
