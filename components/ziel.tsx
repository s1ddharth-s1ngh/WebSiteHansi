import type { ComponentProps } from "react";

// Bewusst kein next/link: dessen Prefetch findet im statischen Export unter Windows die Segmentdateien nicht (404).
// PDF öffnen in einem neuen Tab, alles andere im selben.
export function Ziel(props: ComponentProps<"a"> & { href: string }) {
  return <a {...props} {...(props.href.startsWith("/files/") && { target: "_blank", rel: "noopener" })} />;
}
