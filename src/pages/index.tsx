import { PageLayout } from '../components/PageLayout';
import { AsidePicture } from '../components/AsidePicture';
import { WithAside } from '../components/WithAside';
import { Heading } from '../components/Heading';

export default function Index() {
  return (
    <PageLayout lang="ru" title="Да это же Данакт">
      <Heading>Привет!</Heading>

      <WithAside aside={<AsidePicture src="/me2016.jpg" description="Это я в 2016" />}>
        <p>Меня зовут Данакт, я в общем-то программист.</p>
      </WithAside>

      <noindex>
        <Heading>Зачем этот сайт нужен?</Heading>

        <p>
          Я купил домены{' '}
          <a href="//danakt.com" className="always-fresh">
            danakt.com
          </a>{' '}
          и{' '}
          <a href="//danakt.ru" className="always-fresh">
            danakt.ru
          </a>
          , чтобы их никто не занял вместо меня. А коли купил, надо чтобы что-то здесь было. Ну и еще для того, чтобы
          здесь были мои контакты.
        </p>

        <Heading>Мои контакты</Heading>

        <ul>
          <li>
            <a href="https://t.me/danakt">Телеграм</a> — лучший способ со мной связаться;
          </li>

          <li>
            Или можно отправить сообщение на почту: <a href="mailto:danakt@protonmail.com">danakt@protonmail.com</a>.
          </li>
        </ul>
      </noindex>
    </PageLayout>
  );
}
