/** What comes after a word, for Tab (`hints.ts`). */
const AFTER: Readonly<Record<string, string>> = {
  git: "add bisect blame branch checkout cherry-pick clean clone commit config describe diff fetch grep init log ls-files merge mv pull push rebase reflog remote reset restore revert rm shortlog show stash status switch tag",
  "git stash": "apply clear drop list pop push show", "git remote": "add remove", "git bisect": "bad good reset start",
  docker: "build builder compose container cp exec image images info inspect kill logs network ps pull push restart rm rmi run start stop system tag top version volume",
  "docker system": "df info prune", "docker image": "ls prune rm", "docker container": "ls prune rm", "docker volume": "ls prune", "docker builder": "prune", "docker compose": "build down logs ps up",
  tmux: "attach detach kill-server kill-session kill-window ls new new-window rename-session send-keys split-window switch-client",
  gh: "auth issue pr repo run", "gh pr": "checkout checks close create diff list merge view", "gh issue": "close create list view", "gh repo": "clone list view", "gh run": "list view watch", "gh auth": "login logout status",
  systemctl: "disable enable list restart start status stop", incidentctl: "disable enable list restart start status stop",
  npm: "audit ci init install outdated run start test uninstall", bun: "add build init install remove run test", pnpm: "add install remove run test", uv: "add init lock pip python remove run sync tool venv",
  pip: "freeze install list show uninstall", cargo: "add build check clean clippy fmt new run test", go: "build clean env fmt get mod run test version vet", rustup: "show toolchain update", apt: "autoremove install list moo remove search show update upgrade",
  shiki: "login logout --continue --help --model", claude: "login logout --continue --help --model", codex: "exec login logout resume", agy: "login resume", tailscale: "down ip ping ssh status up", gcloud: "auth compute config", ip: "addr link neigh route",
};
/** In whose hands the next word is the name of a place. */
const PLACES: ReadonlySet<string> = new Set(["gap"]);

export function next(argv: readonly string[], list: (dir: string) => string[]): string[] {
  if (argv.length === 1 && PLACES.has(argv[0]!)) return list("/campus");
  if (argv.length === 1 && (argv[0] === "man" || argv[0] === "which" || argv[0] === "tldr" || argv[0] === "whatis")) return list("/bin");
  return argv.length > 2 || argv.some((a) => a.startsWith("-")) ? [] : (AFTER[argv.join(" ")]?.split(" ") ?? []);
}
