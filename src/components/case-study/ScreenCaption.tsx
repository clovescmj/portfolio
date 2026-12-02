/**
 * What goes over a screen shown large and centred: its name, small and grey, and under it
 * what it shows, as a headline. The carousel's cards and the lone prototypes share it.
 */
export function ScreenCaption({ title, caption }: { title: string; caption: string }) {
  return (
    <>
      <span className="text-label text-ink-muted">{title}</span>
      <span className="text-ink text-subsection text-balance">{caption}</span>
    </>
  );
}
