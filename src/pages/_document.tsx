import { Html, Head, Main, NextScript } from "next/document";

// Without JavaScript the loader never finishes and the entrance animations
// never run, so hide the loader and show everything they would have revealed
const noScriptStyles = `
  [data-loader] { display: none !important; }
  [style*="opacity:0"] { opacity: 1 !important; transform: none !important; }
  h1 span[style*="color"] { color: inherit !important; }
`;

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <noscript>
          <style dangerouslySetInnerHTML={{ __html: noScriptStyles }} />
        </noscript>
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
