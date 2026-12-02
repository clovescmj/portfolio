import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { underlineLink } from "@/components/ui/UnderlineLink";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main" className="pt-32">
      <Container className="flex flex-col items-start gap-6">
        <h1 className="text-heading">Page not found</h1>
        <Link href="/" className={underlineLink("body")}>
          Back to home
        </Link>
      </Container>
    </main>
  );
}
