/** A sunrise over the whole screen, for a night that has earned one. The style is in `index.html`. */
export function sunrise(): void {
  const sun = document.createElement("div");
  sun.className = "sunrise";
  sun.setAttribute("aria-hidden", "true");
  sun.innerHTML = "<i></i><b></b>";
  document.body.append(sun);
  window.setTimeout(() => sun.remove(), 13_000);
}
