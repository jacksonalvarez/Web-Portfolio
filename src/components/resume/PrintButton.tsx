"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="resume-print-button"
    >
      Print / save PDF
    </button>
  );
}
