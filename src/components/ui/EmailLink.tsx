"use client";

import { useEffect, useRef } from "react";
import { UnderlineLink } from "./UnderlineLink";

/**
 * The address comes from NEXT_PUBLIC_CONTACT_EMAIL, set at build time (`.env.local`
 * locally, see `.env.example`), so it is never committed. The href is set on the DOM node
 * after mount, so it also stays out of the server-rendered HTML. Without the variable the
 * link is not rendered.
 */
const EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

export function EmailLink({ label, size }: { label: string; size?: "meta" | "body" }) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (ref.current && EMAIL) ref.current.href = `mailto:${EMAIL}`;
  }, []);

  if (!EMAIL) return null;
  return (
    <UnderlineLink ref={ref} size={size}>
      {label}
    </UnderlineLink>
  );
}
