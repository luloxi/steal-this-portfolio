"use client";

import type { ReactNode } from "react";

type PageShellProps = {
  title: string;
  /** Hide the section title visually (kept for screen readers), e.g. project detail. */
  hideTitle?: boolean;
  children: ReactNode;
  /** Reading layout (article/project detail): wider, unframed text column. */
  reading?: boolean;
  /** Wide grid layout (e.g. the recipe book): up to ~1240px. */
  wide?: boolean;
};

export function PageShell({
  title,
  hideTitle = false,
  children,
  reading = false,
  wide = false,
}: PageShellProps) {
  return (
    <div className={`cp-shell mx-auto min-h-dvh w-full pb-16 pt-16 sm:pt-20 ${reading ? "cp-shell-reading px-[18px] sm:px-8" : wide ? "max-w-[1240px] px-5 sm:px-8" : "max-w-xl px-6"}`}>
      <main id="main">
      {hideTitle ? (
        <h1 className="sr-only">{title}</h1>
      ) : (
        <header className="cp-shell-header mb-10 flex items-center justify-center">
          <h1 className="cp-page-title cp-page-title-center">
            <span className="cp-page-title-text">{title}</span>
            <span className="cp-page-title-mark" aria-hidden />
          </h1>
        </header>
      )}

      <div>{children}</div>
      </main>
    </div>
  );
}
