import { Html, Head, Main, NextScript, DocumentProps } from 'next/document';
import { langFromPath } from '../i18n';

export default function Document(props: DocumentProps) {
  return (
    <Html lang={langFromPath(props.__NEXT_DATA__.page)}>
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
