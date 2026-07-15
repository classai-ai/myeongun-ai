import { Fragment, type ReactNode } from "react";

function parseInline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export function MarkdownText({
  content,
  className = "",
  inline = false,
}: {
  content: string;
  className?: string;
  inline?: boolean;
}) {
  if (inline) {
    return (
      <span className={`whitespace-pre-wrap ${className}`}>
        {parseInline(content)}
      </span>
    );
  }

  const blocks = content.split(/\n{2,}/);

  return (
    <div className={`space-y-3 ${className}`}>
      {blocks.map((block, blockIndex) => {
        const lines = block.split("\n");
        const isList = lines.every(
          (line) => line.trim().startsWith("- ") || line.trim().startsWith("• ")
        );

        if (isList && lines.length > 1) {
          return (
            <ul key={blockIndex} className="list-disc space-y-1 pl-5">
              {lines.map((line, i) => (
                <li key={i}>{parseInline(line.replace(/^[-•]\s*/, ""))}</li>
              ))}
            </ul>
          );
        }

        return (
          <p key={blockIndex} className="leading-relaxed whitespace-pre-wrap">
            {lines.map((line, i) => (
              <Fragment key={i}>
                {i > 0 && <br />}
                {parseInline(line)}
              </Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}
