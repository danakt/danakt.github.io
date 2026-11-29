import Link from 'next/link';
import { PageLayout } from '../components/PageLayout';
import { AsidePicture } from '../components/AsidePicture';
import { WithAside } from '../components/WithAside';
import { Heading } from '../components/Heading';

export default function Index() {
  return (
    <PageLayout title="Да это же Данакт">
      <WithAside aside={<AsidePicture src="/me2016.jpg" width={300} height={400} description="Это я в&nbsp;2016" />}>
        <Heading>Привет!</Heading>

        <p>Меня зовут Данакт, я&nbsp;в&nbsp;общем-то программист.</p>

        <p>
          Я&nbsp;купил домены{' '}
          <a href="https://danakt.com" className="always-fresh">
            danakt.com
          </a>{' '}
          и&nbsp;
          <a href="https://danakt.ru" className="always-fresh">
            danakt.ru
          </a>
          , чтобы их никто не&nbsp;занял вместо меня. А&nbsp;коли купил, надо чтобы что-то здесь было, поэтому
          я&nbsp;складываю сюда всякое:
        </p>

        <ul>
          <li>
            <Link href="/misc">Всякое</Link>
          </li>
        </ul>

        <p>Ну&nbsp;и&nbsp;ещё для того, чтобы здесь были мои контакты.</p>
      </WithAside>

      <noindex>
        <div data-nosnippet="">
          <Heading level={2} size={1}>
            Мои контакты
          </Heading>

          <ul>
            <li>
              Telegram: <a href="https://t.me/danakt">@danakt</a>&nbsp;— <em>лучший способ со&nbsp;мной связаться</em>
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
