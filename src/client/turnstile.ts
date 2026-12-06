/**
 * Zero-dependency Cloudflare Turnstile explicit loader (Tweetcraft turnstile.js pattern).
 * Renders an interaction-only widget on demand when a crowded room issues `{ t: "challenge", sitekey }`.
 */
interface TurnstileApi {
  render(
    container: HTMLElement,
    opts: {
      sitekey: string;
      action?: string;
      theme?: "dark" | "light" | "auto";
      size?: "normal" | "compact" | "flexible";
      appearance?: "always" | "execute" | "interaction-only";
      callback?: (token: string) => void;
      "error-callback"?: () => boolean | void;
      "expired-callback"?: () => void;
      "timeout-callback"?: () => void;
      retry?: "auto" | "never";
      "refresh-expired"?: "auto" | "manual" | "never";
    }
  ): string;
  remove(widgetId: string): void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let apiPromise: Promise<TurnstileApi> | null = null;

function loadTurnstileApi(): Promise<TurnstileApi> {
  if (window.turnstile?.render) return Promise.resolve(window.turnstile);
  if (!apiPromise) {
    apiPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.onload = () => {
        if (window.turnstile?.render) {
          resolve(window.turnstile);
        } else {
          script.remove();
          apiPromise = null;
          reject(new Error("Turnstile API unavailable"));
        }
      };
      script.onerror = () => {
        script.remove();
        apiPromise = null;
        reject(new Error("Turnstile failed to load"));
      };
      document.head.appendChild(script);
    });
  }
  return apiPromise;
}

export interface TurnstileJob {
  promise: Promise<string>;
  cancel(): void;
}

export function requestTurnstile(sitekey: string, container?: HTMLElement): TurnstileJob {
  let widget: string | undefined;
  let api: TurnstileApi | null = null;
  let done = false;
  let timer = 0;
  let ownedEl: HTMLElement | null = null;
  let finish!: (token?: string) => void;

  const promise = new Promise<string>((resolve, reject) => {
    finish = (token?: string) => {
      if (done) return;
      done = true;
      window.clearTimeout(timer);
      if (widget !== undefined && api) {
        try { api.remove(widget); } catch {}
      }
      if (ownedEl) {
        ownedEl.remove();
        ownedEl = null;
      }
      if (token) resolve(token);
      else reject(new Error("Human check unavailable"));
    };

    timer = window.setTimeout(() => finish(), 6000);
    loadTurnstileApi()
      .then((ts) => {
        if (done) return;
        api = ts;
        let host = container;
        if (!host) {
          ownedEl = document.createElement("div");
          ownedEl.style.cssText = "position:fixed;bottom:12px;right:12px;z-index:9999;";
          document.body.appendChild(ownedEl);
          host = ownedEl;
        }
        widget = ts.render(host, {
          sitekey,
          action: "guest_join",
          theme: "dark",
          size: "flexible",
          appearance: "interaction-only",
          callback: (token) => finish(token),
          "error-callback": () => { finish(); return true; },
          "expired-callback": () => finish(),
          "timeout-callback": () => finish(),
          retry: "never",
          "refresh-expired": "never",
        });
        if (done) {
          try { ts.remove(widget); } catch {}
        }
      })
      .catch(() => finish());
  });

  return { promise, cancel: () => finish() };
}
