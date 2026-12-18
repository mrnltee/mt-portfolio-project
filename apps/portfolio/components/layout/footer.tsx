import Link from "next/link";
import { Mail, Sparkles } from "lucide-react";
import { LinkedInIcon } from "@/components/ui/icons";
import { EMAIL, LINKEDIN_URL } from "@/lib/site";
import { Container } from "./container";

export function Footer() {
  return (
    <footer className="border-t border-border-default">
      <Container className="flex flex-col gap-200 py-500 text-body-sm text-text-secondary sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Mernel Tusoy</p>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-300 gap-y-100">
          <a
            href={`mailto:${EMAIL}`}
            className="focus-ring inline-flex items-center gap-75 rounded-field hover:text-text-primary"
          >
            <Mail className="h-icon-sm w-icon-sm" aria-hidden="true" />
            {EMAIL}
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex items-center gap-75 rounded-field hover:text-text-primary"
          >
            <LinkedInIcon className="h-icon-sm w-icon-sm" />
            LinkedIn
          </a>
          <Link
            href="/how-this-was-built"
            className="focus-ring inline-flex items-center gap-75 rounded-field hover:text-text-primary"
          >
            <Sparkles className="h-icon-sm w-icon-sm" aria-hidden="true" />
            How this was built
          </Link>
        </nav>
      </Container>
    </footer>
  );
}
