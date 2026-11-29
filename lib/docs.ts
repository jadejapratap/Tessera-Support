import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';

const dir = path.join(process.cwd(), 'content', 'docs');

export type DocMeta = { slug: string; title: string; order: number };
export type Doc = DocMeta & { html: string };

function parse(raw: string) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const meta: Record<string, string> = {};
  let body = raw;
  if (match) {
    body = match[2];
    match[1].split('\n').forEach((line) => {
      const i = line.indexOf(':');
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    });
  }
  return { meta, body };
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function listDocs(): DocMeta[] {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((file) => {
      const { meta } = parse(fs.readFileSync(path.join(dir, file), 'utf8'));
      return {
        slug: file.replace(/\.md$/, ''),
        title: meta.title || file,
        order: Number(meta.order) || 99
      };
    })
    .sort((a, b) => a.order - b.order);
}

export function getDoc(slug: string): Doc | null {
  const file = path.join(dir, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const { meta, body } = parse(fs.readFileSync(file, 'utf8'));
  const renderer = new marked.Renderer();
  renderer.heading = function ({ tokens, depth }) {
    const text = this.parser.parseInline(tokens);
    const id = slugify(text);
    return `<h${depth} id="${id}">${text}</h${depth}>\n`;
  };
  const html = marked.parse(body, { renderer, async: false }) as string;
  return {
    slug,
    title: meta.title || slug,
    order: Number(meta.order) || 99,
    html
  };
}
