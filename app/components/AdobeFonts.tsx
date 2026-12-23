"use client";

import Script from "next/script";

declare global {
  interface Window {
    Typekit?: { load: (config: { async: boolean }) => void };
  }
}

/** 日本語フォントは使った文字だけ配信されるため、CSSではなくJSで読み込む */
export default function AdobeFonts({ projectId }: { projectId: string }) {
  return (
    <Script
      src={`https://use.typekit.net/${projectId}.js`}
      onLoad={() => window.Typekit?.load({ async: true })}
    />
  );
}
