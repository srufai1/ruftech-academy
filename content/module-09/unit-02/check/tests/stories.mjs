export function stories(text) {
  const section = text.split(/^## Stories\s*$/m)[1]?.split(/^## /m)[0] ?? "";
  return [...section.matchAll(/^\s*(?:[-*]|\d+\.)\s+(S[1-5])\s+\S/gm)].map(match => match[1]);
}
