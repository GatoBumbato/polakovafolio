import { isPage } from '@/app/links';
import { profile } from '@/content/site';
import type { CaseBlock, Part, Picture, ReelBlock, TablePart } from '@/content/types';
import { absolute, urlOf } from './facts';

export const list = (lines: string[]) => lines.map((line) => `- ${line}`).join('\n');

export const section = (title: string, body: string, level = 2) => `${'#'.repeat(level)} ${title}\n\n${body}`;

const address = (href: string) => (isPage(href) ? urlOf(href.slice(1)) : absolute(href));

/** A sentence, its links with their full addresses. */
const sentence = (text: string) => text.replace(/\]\(([^)]+)\)/g, (_, href: string) => `](${address(href)})`);

const paragraphs = (texts: string[]) => texts.map(sentence).join('\n\n');

const row = (cells: string[]) => `| ${cells.join(' | ')} |`;

const table = ({ head, rows }: Pick<TablePart, 'head' | 'rows'>) =>
  [row(head), row(head.map(() => '---')), ...rows.map(row)].join('\n');

/** A description as a sentence of its own. */
const said = (text: string) => (/[.!?]$/.test(text) ? text : `${text}.`);

/** A picture, or in words what is on it where there is no file to show. */
export const picture = ({ alt, caption = '', file }: Omit<Picture, 'src' | 'ratio'>) =>
  file ? `![${alt}](${file} "${caption}")` : `Picture: ${said(alt)} ${caption}`.trim();

const clip = ({ label, caption = '', file }: Pick<ReelBlock, 'label' | 'caption' | 'file'>) =>
  `Video: ${file ? `[${label}](${file}).` : said(label)} ${caption}`.trim();

function part(content: Part): string {
  if (typeof content === 'string') return sentence(content);
  switch (content.type) {
    case 'rows':
      return list(content.items.map(([name, text]) => (text ? `**${name}:** ${text}` : `**${name}.**`)));
    case 'steps':
      return content.items.map((step, index) => `${index + 1}. ${step}`).join('\n');
    case 'table':
      return table(content);
    case 'bars':
      return table({
        head: [content.label, 'Number'],
        rows: content.items.map(([name, count]) => [name, String(count)]),
      });
    case 'code':
      return `\`\`\`${content.text.startsWith('<') ? 'html' : 'ts'}\n${content.text}\n\`\`\``;
    case 'figure':
      return picture(content);
  }
}

/** One block of a case study. */
export function blockMarkdown(block: CaseBlock): string[] {
  switch (block.type) {
    case 'text':
      return [section(block.label, paragraphs(block.paragraphs))];
    case 'section':
      return [section(block.label, block.parts.map(part).join('\n\n'), block.sub ? 3 : 2)];
    case 'table':
      return [table(block), ...(block.note ? [sentence(block.note)] : [])];
    case 'details': {
      const rows = block.items.map(([name, value, href]) =>
        href ? `${name}: [${value}](${address(href)})` : `${name}: ${value}`,
      );
      return [section(block.label, list(rows))];
    }
    case 'more':
      return block.items.map(({ title, parts }) => section(title, parts.map(part).join('\n\n')));
    case 'lock': {
      const note = `This case study is under NDA, so it is locked. I walk through it in interviews; for an access code, write to ${profile.email}.`;
      return [section('Locked', note)];
    }
    case 'image':
      return [picture(block)];
    case 'pair':
      return [picture(block.first), picture(block.second)];
    case 'reel':
      return [clip(block)];
    case 'phones':
      return block.items.flatMap((item) => {
        if (typeof item === 'string') return [];
        return 'video' in item ? clip(item) : picture(item);
      });
  }
}
