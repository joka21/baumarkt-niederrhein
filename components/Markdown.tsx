import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { joKastenArt, knotenText } from "@/lib/jo-kasten";
import { joLueckenBehandeln } from "@/lib/jo-luecken";

// react-markdown gibt jeder eigenen Komponente den Syntaxbaum-Knoten ("node", mit
// Positionsangaben) mit. Durchgereicht an die HTML-Elemente landet er in der RSC-Nutzlast
// jeder Seite und bläht das HTML auf, ohne etwas anzuzeigen. Deshalb hier entfernen.
function ohneNode<T extends object>(props: T): Omit<T, "node"> {
  const { node, ...rest } = props as T & { node?: unknown };
  void node;
  return rest;
}

// Tailwind-Styling fuer den gerenderten Markdown (kein @tailwindcss/typography
// vorhanden). Markdown-# wird auf h2 abgebildet, damit genau eine h1 (der Titel)
// pro Seite bestehen bleibt.
export const markdownComponents = {
  h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2 className="mt-10 text-xl text-text sm:text-2xl" {...ohneNode(props)} />
  ),
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2 className="mt-10 text-xl text-text sm:text-2xl" {...ohneNode(props)} />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className="mt-8 text-lg text-text" {...ohneNode(props)} />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="mt-4 leading-relaxed text-text" {...ohneNode(props)} />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="mt-4 list-disc space-y-1 pl-6 text-text" {...ohneNode(props)} />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="mt-4 list-decimal space-y-1 pl-6 text-text" {...ohneNode(props)} />
  ),
  li: (props: React.HTMLAttributes<HTMLLIElement>) => (
    <li className="leading-relaxed" {...ohneNode(props)} />
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a className="text-primary-strong underline underline-offset-2 hover:opacity-80" {...ohneNode(props)} />
  ),
  // "> **Jos Tipp:** …" und "> **Jos Einschätzung:** …" werden zum Kasten (lib/jo-kasten.ts).
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement> & { node?: unknown }) => {
    const art = joKastenArt(knotenText(props.node as Parameters<typeof knotenText>[0]));
    if (art) {
      return (
        <aside
          aria-label={art}
          className="mt-6 rounded-r-lg border-l-4 border-primary bg-secondary/40 px-5 py-1 pb-4 text-text"
        >
          {props.children}
        </aside>
      );
    }
    return (
      <blockquote
        className="mt-4 border-l-4 border-stroke pl-4 italic text-text"
        {...ohneNode(props)}
      />
    );
  },
  code: (props: React.HTMLAttributes<HTMLElement>) => (
    <code className="rounded bg-surface px-1.5 py-0.5 text-sm text-text" {...ohneNode(props)} />
  ),
  table: (props: React.HTMLAttributes<HTMLTableElement>) => (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm" {...ohneNode(props)} />
    </div>
  ),
  th: (props: React.ThHTMLAttributes<HTMLTableCellElement>) => (
    <th className="border-b border-stroke py-2 pr-4 font-semibold text-text" {...ohneNode(props)} />
  ),
  td: (props: React.TdHTMLAttributes<HTMLTableCellElement>) => (
    <td className="border-b border-stroke py-2 pr-4 text-text" {...ohneNode(props)} />
  ),
};

/** Gerenderter Markdown im Stil der Ratgeber-Artikel. Jo-Lücken ("[JO: …]") werden im
 *  Produktions-Build entfernt und lokal hervorgehoben (lib/jo-luecken.ts). */
export default function Markdown({ children }: { children: string }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
      {joLueckenBehandeln(children)}
    </ReactMarkdown>
  );
}
