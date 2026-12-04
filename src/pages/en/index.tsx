import Link from 'next/link';
import { PageLayout } from '../../components/PageLayout';
import { AsidePicture } from '../../components/AsidePicture';
import { WithAside } from '../../components/WithAside';
import { Heading } from '../../components/Heading';

export default function Index() {
  return (
    <PageLayout title="Why, it’s Danakt">
      <Heading>Hi!</Heading>

      <WithAside aside={<AsidePicture src="/me2016.jpg" width={300} height={400} description="Me in&nbsp;2016" />}>
        <p>My name is Danakt, and I’m, well, a&nbsp;programmer.</p>
      </WithAside>

      <p>
        I&nbsp;bought the domains{' '}
        <a href="https://danakt.com" className="always-fresh">
          danakt.com
        </a>{' '}
        and{' '}
        <a href="https://danakt.ru" className="always-fresh">
          danakt.ru
        </a>{' '}
        so&nbsp;that nobody would take them instead of&nbsp;me. And since I&nbsp;bought them, there should be something
        here, so&nbsp;I&nbsp;keep <Link href="/en/misc">odds and ends</Link> here.
      </p>

      <p>And also to&nbsp;have my&nbsp;contacts here.</p>

      <noindex>
        <div data-nosnippet="">
          <Heading level={2} size={1}>
            My contacts
          </Heading>

          <ul>
            <li>
              Telegram: <a href="https://t.me/danakt">@danakt</a>&nbsp;— <em>the best way to&nbsp;reach me</em>
            </li>
            <li>
              GitHub: <a href="https://github.com/danakt">@danakt</a>
            </li>
          </ul>
        </div>
      </noindex>
    </PageLayout>
  );
}
