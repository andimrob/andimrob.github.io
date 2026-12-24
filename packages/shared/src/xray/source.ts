import { compact, highlight } from "./highlight";

let cached: Promise<string> | undefined;

function ownFiles() {
  const scripts = [
    ...document.querySelectorAll<HTMLScriptElement>("script[src]"),
  ].map((script) => script.src);
  const styles = [
    ...document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]'),
  ].map((link) => link.href);
  return [...scripts, ...styles].filter(
    (url) => new URL(url, location.href).origin === location.origin,
  );
}

async function fetchText(url: string) {
  try {
    return await (await fetch(url)).text();
  } catch {
    return "";
  }
}

export function loadSource() {
  cached ??= Promise.all(ownFiles().map(fetchText)).then((files) =>
    highlight(compact(files.join(" "))),
  );
  return cached;
}

export function resetSourceCache() {
  cached = undefined;
}
