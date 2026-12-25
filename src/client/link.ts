/** Links to give to somebody (`link.ts`). What they hold is after the `#`, which browsers keep to themselves. */
import { appUrl } from "./base";

export type LinkKind = "thesis" | "lap" | "crane" | "jar";

export const linkTo = (kind: LinkKind, code: string): string => `${location.origin}${appUrl("")}#${kind}=${code}`;

/** Into the clipboard, or into a box to copy it from. */
export async function handOver(url: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(url);
  } catch {
    window.prompt("Copy this link and send it to somebody:", url);
  }
}
