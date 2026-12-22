import Link from "next/link";
import Markdown, { defaultUrlTransform } from "react-markdown";
import { lessonLinkFromFile } from "./lesson-catalog";
import styles from "./markdown-content.module.css";

function transformUrl(url: string) {
  const safe = defaultUrlTransform(url);
  if (!safe) return undefined;
  if (/^(https?:|mailto:|#)/.test(safe) || (safe.startsWith("/") && !safe.startsWith("//"))) return safe;
  const [file, anchor] = safe.split("#");
  const lesson = lessonLinkFromFile(file.split("/").at(-1) ?? "");
  return lesson ? `${lesson}${anchor ? `#${anchor}` : ""}` : undefined;
}

export function MarkdownContent({ content }: { content: string }) {
  return (
    <div className={styles.markdown}>
      <Markdown
        skipHtml
        urlTransform={transformUrl}
        components={{
          a: ({ href, children }) => href ? <Link href={href}>{children}</Link> : <span>{children}</span>,
          pre: ({ children }) => <pre tabIndex={0} aria-label="Representación en texto">{children}</pre>,
        }}
      >
        {content}
      </Markdown>
    </div>
  );
}
