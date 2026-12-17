"use client";

import { useEffect } from "react";

interface HtmlLangProps {
  lang: string;
}

export function HtmlLang({ lang }: Readonly<HtmlLangProps>) {
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.lang;
    root.lang = lang;
    return () => {
      root.lang = previous;
    };
  }, [lang]);

  return null;
}
