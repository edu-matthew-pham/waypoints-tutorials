// Which parts of AUTHORING.md go into the prompt Create copies (AUTHORING › 13, "Keep the prompt relevant"). Notes between
// `<!-- prompt: <playground ids> -->` and `<!-- /prompt -->` go in only when one of those playgrounds is chosen; `none` never does.
export function splitGuidance(text, playgrounds) {
  const common = [], only = [];
  let part = null;
  for (const line of text.split('\n')) {
    const open = /^<!-- prompt: (.+?) -->$/.exec(line);
    if (open) {
      if (part) throw new Error(`AUTHORING.md: "${line}" opens before the last prompt marker closes`);
      const ids = open[1].split(/\s+/), unknown = ids.filter((id) => id !== 'none' && !playgrounds.includes(id));
      if (unknown.length) throw new Error(`AUTHORING.md: "${line}" names no playground called ${unknown.join(', ')}`);
      part = { playgrounds: ids, lines: [] };
    } else if (line === '<!-- /prompt -->') {
      if (!part) throw new Error('AUTHORING.md: "<!-- /prompt -->" closes nothing');
      if (!part.playgrounds.includes('none')) only.push({ playgrounds: part.playgrounds, text: part.lines.join('\n') });
      part = null;
    } else (part ? part.lines : common).push(line);
  }
  if (part) throw new Error(`AUTHORING.md: "<!-- prompt: ${part.playgrounds.join(' ')} -->" is never closed in its section`);
  return { common: common.join('\n'), only };
}
