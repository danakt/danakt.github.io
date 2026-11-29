import { PageLayout } from '../components/PageLayout';
import { AsidePicture } from '../components/AsidePicture';
import { WithAside } from '../components/WithAside';
import { Heading } from '../components/Heading';

export default function Index() {
  return (
    <PageLayout title="Да это же Данакт">
      <Heading>Привет!</Heading>

      <WithAside aside={<AsidePicture src="/me2016.jpg" width={300} height={400} description="Это я в&nbsp;2016" />}>
        <p>Меня зовут Данакт, я&nbsp;в&nbsp;общем-то программист.</p>
      </WithAside>

      <Heading level={2} size={1}>
        Зачем этот сайт нужен?
      </Heading>

      <p>
        Я&nbsp;купил домены{' '}
        <a href="https://danakt.com" className="always-fresh">
          danakt.com
        </a>{' '}
        и&nbsp;<a href="https://danakt.ru" className="always-fresh">
          danakt.ru
        </a>
        , чтобы их никто не&nbsp;занял вместо меня. А&nbsp;коли купил, надо чтобы что-то здесь было.
        Ну&nbsp;и&nbsp;ещё для того, чтобы здесь были мои контакты.
      </p>

      {/* noindex — для Яндекса, data-nosnippet — для Google */}
      <noindex>
        <div data-nosnippet="">
          <Heading level={2} size={1}>
            Мои контакты
          </Heading>

          <ul>
            <li>
              <a href="https://t.me/danakt">Телеграм</a>&nbsp;— лучший способ со&nbsp;мной связаться;
            </li>

            <li>
              Или можно отправить сообщение на&nbsp;почту: <a href="mailto:danakt@protonmail.com">danakt@protonmail.com</a>.
            </li>
          </ul>
        </div>
      </noindex>
    </PageLayout>
  );
}
