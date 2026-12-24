import type { Metadata } from "next";
import Link from "next/link";
import { DetailedResume } from "@/components/resume/DetailedResume";
import { HighLevelResume } from "@/components/resume/HighLevelResume";
import { PrintButton } from "@/components/resume/PrintButton";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Full-stack software engineer résumé for ${profile.name}.`,
};

function resolveView(view: string | string[] | undefined) {
  const value = Array.isArray(view) ? view[0] : view;
  return value === "detailed" ? "detailed" : "high-level";
}

export default async function ResumePage(props: PageProps<"/resume">) {
  const searchParams = await props.searchParams;
  const view = resolveView(searchParams.view);

  return (
    <div className="resume-page">
      <div className="resume-toolbar print:hidden">
        <p className="resume-kicker">
          {view === "detailed" ? "Detailed résumé" : "High-level résumé"}
        </p>
        <nav className="resume-toggle" aria-label="Résumé view">
          <Link
            href="/resume"
            scroll={false}
            aria-current={view === "high-level" ? "page" : undefined}
            className={view === "high-level" ? "is-active" : undefined}
          >
            High-level
          </Link>
          <Link
            href="/resume?view=detailed"
            scroll={false}
            aria-current={view === "detailed" ? "page" : undefined}
            className={view === "detailed" ? "is-active" : undefined}
          >
            Detailed
          </Link>
        </nav>
        <div className="resume-actions">
          <a href="/Jackson-Alvarez-Resume.pdf" download>
            Download PDF
          </a>
          <PrintButton />
        </div>
      </div>

      {view === "detailed" ? <DetailedResume /> : <HighLevelResume />}
    </div>
  );
}
