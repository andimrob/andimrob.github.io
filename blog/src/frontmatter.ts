export type FieldValue = string | boolean;

const FENCE = /^---\n([\s\S]*?)\n---\n?/;

function readValue(raw: string): FieldValue {
  const value = raw.trim();
  if (value === "true") return true;
  if (value === "false") return false;
  const quoted = value.match(/^(["'])(.*)\1$/);
  return quoted ? quoted[2] : value;
}

export function parseFrontmatter(source: string) {
  const match = source.match(FENCE);
  if (!match) return { fields: {}, body: source };

  const fields: Record<string, FieldValue> = {};
  for (const line of match[1].split("\n")) {
    const separator = line.indexOf(":");
    if (separator === -1) continue;
    fields[line.slice(0, separator).trim()] = readValue(
      line.slice(separator + 1),
    );
  }
  return { fields, body: source.slice(match[0].length).replace(/^\n+/, "") };
}
