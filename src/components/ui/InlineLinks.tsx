import { linkProps } from '@/app/links';

const LINK = /\[([^\]]+)\]\(([^)]+)\)/;

/** A sentence whose links are written as [text](url) in the content. */
export function InlineLinks({ children: text }: { children: string }) {
  // Splitting by the pattern gives, over and over: the text before a link, the link's words, its address.
  return text.split(LINK).map((part, index, parts) => {
    if (index % 3 === 2) return null;
    if (index % 3 === 0) return part;
    return (
      <a key={index} {...linkProps(parts[index + 1] ?? '')}>
        {part}
      </a>
    );
  });
}
