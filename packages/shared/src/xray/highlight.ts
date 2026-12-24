export const XRAY_COLORS = {
  background: "#1e1e2e",
  text: "#cdd6f4",
  punctuation: "#9399b2",
  builtin: "#89b4fa",
  string: "#a6e3a1",
  property: "#94e2d5",
  keyword: "#cba6f7",
  number: "#fab387",
  ring: "#b4befe",
} as const;

const STRING = /"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`/;

const RULES: readonly (readonly [RegExp, string])[] = [
  [STRING, XRAY_COLORS.string],
  [
    /\b(?:const|let|var|function|return|if|else|for|while|of|in|new|typeof|instanceof|await|async|try|catch|throw|class|extends|import|export|from|default|switch|case|break)\b/,
    XRAY_COLORS.keyword,
  ],
  [
    /\b(?:document|window|Math|Object|Array|String|Number|JSON|Promise|true|false|null|undefined)\b/,
    XRAY_COLORS.builtin,
  ],
  [/\.[a-zA-Z_$][\w$-]*/, XRAY_COLORS.property],
  [/\b\d+\.?\d*\b/, XRAY_COLORS.number],
  [/=>/, XRAY_COLORS.keyword],
  [/[{}()[\];,]/, XRAY_COLORS.punctuation],
];

const ANY_RULE = new RegExp(
  RULES.map(([rule]) => `(${rule.source})`).join("|"),
  "g",
);

const COMMENT_OR_STRING = new RegExp(
  `(${STRING.source})|\\/\\*[\\s\\S]*?\\*\\/|\\/\\/[^\\n]*`,
  "g",
);

export function escapeHtml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function highlight(code: string) {
  let html = "";
  let last = 0;
  for (const match of code.matchAll(ANY_RULE)) {
    const rule = RULES.findIndex((_, index) => match[index + 1] !== undefined);
    html += escapeHtml(code.slice(last, match.index));
    html += `<span style="color:${RULES[rule][1]}">${escapeHtml(match[0])}</span>`;
    last = match.index + match[0].length;
  }
  return html + escapeHtml(code.slice(last));
}

export function compact(code: string) {
  return code
    .replace(COMMENT_OR_STRING, (_, string?: string) => string ?? " ")
    .replace(/\s+/g, " ")
    .trim();
}
