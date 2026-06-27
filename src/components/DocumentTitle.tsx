"use client";

import { useEffect } from "react";

type DocumentTitleProps = {
  title: string;
};

// Sets the browser tab title while a detail page is mounted, restoring the
// previous title on unmount so navigating away doesn't leave a stale title.
export default function DocumentTitle({ title }: DocumentTitleProps) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${title} · Wanderlust Explorer`;

    return () => {
      document.title = previousTitle;
    };
  }, [title]);

  return null;
}
