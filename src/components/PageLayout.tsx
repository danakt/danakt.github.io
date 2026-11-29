import { useRouter } from 'next/router';
import Link from 'next/link';
import Head from 'next/head';
import Script from 'next/script';
import styles from './PageLayout.module.css';

type Props = React.PropsWithChildren<{
  title: string;
}>;

const name = 'Данакт';

export const PageLayout = (props: Props) => {
  const router = useRouter();
  const url = `https://danakt.com${router.pathname === '/' ? '' : router.pathname}`;

  return (
    <>
      <Head>
        <title>{props.title}</title>

        <link rel="icon" type="image/png" href="/favicon.png" />

        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href={url} />

        <meta property="og:title" content={props.title} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="ru_RU" />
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
          <nav className={`${styles.breadcrumbs} sans-serif`} aria-label="Навигация">
            {router.pathname === '/' ? (
              name
            ) : (
              <>
                <Link href="/" className="always-fresh">
                  {name}
                </Link>
                &nbsp;/&nbsp;<span aria-current="page">{props.title}</span>
              </>
            )}
          </nav>
        </header>

        <main className={styles.main}>
          <div className={styles.content}>{props.children}</div>
        </main>
      </div>
    </>
  );
};
