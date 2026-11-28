import { useRouter } from 'next/router';
import Link from 'next/link';
import Head from 'next/head';
import { GlobalStyles } from './GlobalStyles';
import styled from 'styled-components';
import Script from 'next/script';

const Body = styled.div`
  padding: 30px 0 100px;
`;

const Main = styled.main`
  display: flex;
`;

const Content = styled.div`
  width: 50%;
  flex: 0 0 auto;
  position: relative;

  @media (max-width: 1310px) {
    width: 62.5%;
  }

  @media (max-width: 1150px) {
    width: 75%;
  }

  @media (max-width: 980px) {
    width: 100%;
  }
`;

const Header = styled.header`
  display: flex;

  @media print {
    display: none;
  }
`;

const Breadcrumbs = styled.strong`
  flex: 1 1 auto;
  font-size: 18px;
  font-weight: 400;
  font-style: italic;

  @media (max-width: 590px) {
    font-size: 16px;
  }
`;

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

      <GlobalStyles />

      <Body>
        {/* Metrika */}
        <noscript>
          <div>
            <img src="https://mc.yandex.ru/watch/38138395" style={{ position: 'absolute', left: '-9999px' }} alt="" />
          </div>
        </noscript>

        <Header>
          <Breadcrumbs>
            {router.pathname === '/' ? (
              name
            ) : (
              <>
                <Link href="/" className="always-fresh">
                  {name}
                </Link>
                &nbsp;/&nbsp;{props.title}
              </>
            )}
          </Breadcrumbs>
        </Header>

        <Main>
          <Content>{props.children}</Content>
        </Main>
      </Body>
    </>
  );
};
