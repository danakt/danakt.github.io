import { PageLayout } from '../components/PageLayout';
import { AsidePicture } from '../components/AsidePicture';
import { WithAside } from '../components/WithAside';
import { Heading } from '../components/Heading';

export default function Index() {
  return (
    <PageLayout title="Да это же Данакт">
      <Heading>Привет!</Heading>

      <WithAside aside={<AsidePicture src="/me2016.jpg" width={300} height={400} description="Это я в 2016" />}>
        <p>Меня зовут Данакт, я в общем-то программист.</p>
      </WithAside>

      <Heading level={2} size={1}>
        Зачем этот сайт нужен?
      </Heading>

      <p>
        Я купил домены{' '}
        <a href="https://danakt.com" className="always-fresh">
          danakt.com
        </a>{' '}
        и{' '}
        <a href="https://danakt.ru" className="always-fresh">
          danakt.ru
        </a>
        , чтобы их никто не занял вместо меня. А коли купил, надо чтобы что-то здесь было. Ну и еще для того, чтобы здесь
        были мои контакты.
      </p>

      {/* noindex — для Яндекса, data-nosnippet — для Google */}
      <noindex>
        <div data-nosnippet="">
          <Heading level={2} size={1}>
            Мои контакты
          </Heading>

          <ul>
            <li>
              <a href="https://t.me/danakt">Телеграм</a> — лучший способ со мной связаться;
            </li>

            <li>
              Или можно отправить сообщение на почту: <a href="mailto:danakt@protonmail.com">danakt@protonmail.com</a>.
            </li>
          </ul>
        </div>
      </noindex>
    </PageLayout>
  );
}
