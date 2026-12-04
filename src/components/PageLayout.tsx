import { useRouter } from 'next/router';
import Link from 'next/link';
import Head from 'next/head';
import Script from 'next/script';
import styles from './PageLayout.module.css';
import { homePath, langFromPath, langs, pageUrl, pageVersions, ui } from '../i18n';

type Props = React.PropsWithChildren<{
  title: string;
}>;

export const PageLayout = (props: Props) => {
  const router = useRouter();
  const lang = langFromPath(router.pathname);
  const name = ui.name[lang];
  const home = homePath(lang);
  const url = pageUrl(router.pathname);
  const ogImage = `https://danakt.com/og/${router.pathname === '/' ? 'index' : router.pathname.slice(1)}.png`;

  const versions = pageVersions(router.pathname);
  const translated = versions.ru != null && versions.en != null;
  const otherLang = lang === 'ru' ? 'en' : 'ru';
  // A page without a translation switches to the other language's home
  const otherPath = versions[otherLang] ?? homePath(otherLang);

  return (
    <>
      <Head>
        <title>{props.title}</title>

        <link rel="icon" type="image/png" href="/favicon.png" />

        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href={url} />
        {translated &&
          langs.map((l) => <link key={l} rel="alternate" hrefLang={l} href={pageUrl(versions[l]!)} />)}
        {translated && <link rel="alternate" hrefLang="x-default" href={pageUrl(versions.en!)} />}

        <meta property="og:title" content={props.title} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content={ui.locale[lang]} />
        {translated && <meta property="og:locale:alternate" content={ui.locale[otherLang]} />}
        <meta property="og:site_name" content={name} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={props.title} />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>

      <Script src="/metrika.js" strategy="afterInteractive" />

      <div className={styles.body}>
        {/* Metrika */}
        <noscript>
          <div>
            <img src="https://mc.yandex.ru/watch/38138395" style={{ position: 'absolute', left: '-9999px' }} alt="" />
          </div>
        </noscript>

        <header className={styles.header}>
          <nav className={`${styles.breadcrumbs} sans-serif`} aria-label={ui.navigation[lang]}>
            {router.pathname === '/' || router.pathname === '/en' ? (
              name
            ) : (
              <>
                <Link href={home} className="always-fresh">
                  {name}
                </Link>
                &nbsp;/&nbsp;<span aria-current="page">{props.title}</span>
              </>
            )}
          </nav>

          {/* Full page load: the other language is a separate tree of pages */}
          <a href={otherPath === '/en' ? '/en/' : otherPath} hrefLang={otherLang} lang={otherLang} className={`${styles.lang} always-fresh sans-serif`}>
            {ui.switchTo[otherLang]}
          </a>
        </header>

        <main className={styles.main}>
          <div className={styles.content}>{props.children}</div>
        </main>
      </div>
    </>
  );
};
