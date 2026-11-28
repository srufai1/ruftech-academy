import { glossary } from "./glossary.ts";
import MarkdownIt from "markdown-it";

/**
 * Lesson Markdown to safe HTML (T08). Raw HTML in a lesson is escaped and shown
 * as text, never run (html: false). Links with javascript:, vbscript: or data:
 * are refused by markdown-it. Tables and code blocks scroll inside themselves.
 * Headings move one level down: the page title is the page's only <h1>.
 */
const md = new MarkdownIt({ html: false, linkify: false, typographer: false });

const shift = (tag: string) => `h${Math.min(Number(tag.slice(1)) + 1, 6)}`;
md.renderer.rules.heading_open = (tokens, idx) => `<${shift(tokens[idx]!.tag)}>`;
md.renderer.rules.heading_close = (tokens, idx) => `</${shift(tokens[idx]!.tag)}>`;

md.renderer.rules.table_open = () => '<div class="md-scroll"><table>';
md.renderer.rules.table_close = () => "</table></div>";

const defaultFence = md.renderer.rules.fence!;
md.renderer.rules.fence = (tokens, idx, options, env, self) =>
  `<div class="md-code">${defaultFence(tokens, idx, options, env, self)}</div>`;

const defaultLink = md.renderer.rules.link_open ?? ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options));
md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  const href = tokens[idx]!.attrGet("href") ?? "";
  if (/^https?:\/\//i.test(href)) {
    tokens[idx]!.attrSet("target", "_blank");
    tokens[idx]!.attrSet("rel", "noopener noreferrer");
  }
  return defaultLink(tokens, idx, options, env, self);
};

export function renderMarkdown(source: string): string {
  return md.render(source);
}

const glossaryIds = new Map<string, string>();
for (const { terms } of glossary) {
  for (const [id, label] of terms) glossaryIds.set(label.toLowerCase(), id);
}

// Only link terms the author emphasises or introduces as inline code. Preserve
// existing links and leave code blocks, ordinary prose and reference titles alone.
md.core.ruler.after("inline", "lesson_glossary", state => {
  if (!state.env.lessonGlossary) return;
  const linked = new Set<string>();
  for (const block of state.tokens) {
    if (!block.children) continue;
    let inLink = false;
    let bold = false;
    block.children = block.children.flatMap(token => {
      if (token.type === "link_open") inLink = true;
      if (token.type === "link_close") inLink = false;
      if (token.type === "strong_open") bold = true;
      if (token.type === "strong_close") bold = false;
      if (inLink || !(token.type === "code_inline" || (bold && token.type === "text"))) return [token];
      const id = glossaryIds.get(token.content.toLowerCase());
      if (!id || linked.has(id)) return [token];
      linked.add(id);
      const open = new state.Token("link_open", "a", 1);
      open.attrSet("href", "/glossary#" + id);
      return [open, token, new state.Token("link_close", "a", -1)];
    });
  }
});

export function renderLessonMarkdown(source: string): string {
  const env = { lessonGlossary: true };
  const tokens = md.parse(source, env);
  for (let i = 0; i < tokens.length; i++) {
    if (tokens[i]?.type !== "paragraph_open" || tokens[i+1]?.content !== "**In simple words**") continue;
    tokens[i]!.attrJoin("class", "simple-label");
    if (tokens[i+3]?.type === "paragraph_open") tokens[i+3]!.attrJoin("class", "simple-picture");
  }
  return md.renderer.render(tokens, md.options, env);
}

/** Build disclosures from Markdown tokens so lesson input is escaped by the same renderer. */
export function renderSteps(source: string, foldHints: boolean): string {
  // Two-digit Markdown markers need an extra space to keep a following hint inside the item.
  let indent = 0;
  source = source.split("\n").map(line => {
    const step = /^(\d+\. )/.exec(line);
    if (step) indent = step[1]!.length;
    if (/^ +\*\*Hint\.\*\*/.test(line)) return " ".repeat(indent) + line.trimStart();
    return line;
  }).join("\n");
  if (!foldHints) return renderMarkdown(source);
  const env = {};
  const tokens = md.parse(source, env);
  for (let i = 1; i < tokens.length - 1; i++) {
    const inline = tokens[i]!;
    if (inline.type !== "inline" || !inline.content.startsWith("**Hint.** ") || tokens[i-1]?.type !== "paragraph_open") continue;
    tokens[i-1]!.type = "html_block";
    tokens[i-1]!.content = '<details class="hint-fold"><summary>Show a hint</summary><p>';
    inline.children = inline.children?.slice(3) ?? [];
    tokens[i+1]!.type = "html_block";
    tokens[i+1]!.content = "</p></details>";
  }
  return md.renderer.render(tokens, md.options, env);
}
