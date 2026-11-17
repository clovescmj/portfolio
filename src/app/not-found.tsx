import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <main id="main" className="pt-32">
      <Container className="flex flex-col items-start gap-6">
        <h1 className="text-heading">Page not found</h1>
        <Link
          href="/"
          className="text-link text-ink-subtle hover:text-ink underline underline-offset-2"
        >
          Back to home
        </Link>
      </Container>
    </main>
  );
}
