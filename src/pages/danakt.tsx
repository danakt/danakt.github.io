import { PageLayout } from '../components/PageLayout';
import { Heading } from '../components/Heading';

export default function Danakt() {
  return (
    <PageLayout title="Данакт FAQ">
      <Heading>Данакт FAQ</Heading>

      <Heading level={2}>А&nbsp;как тебя на&nbsp;самом деле зовут?</Heading>
      <p>
        <em>Дана́кт</em>&nbsp;— моё настоящее имя, данное мне при рождении.
      </p>

      <Heading level={2}>Ты не&nbsp;русский?</Heading>
      <p>Я&nbsp;русский.</p>

      <Heading level={2}>А&nbsp;имя чьё?</Heading>
      <p>
        <em>Данакт</em> это мужское русское личное имя греческого происхождения, восходит к&nbsp;др.-греч. Δάναξ (родительный
        падеж Δάνακτος). Было взято моими родителями из&nbsp;православного именослова.
      </p>

      <Heading level={2}>А&nbsp;что оно обозначает?</Heading>
      <p>Ничего.</p>

      <Heading level={2}>Никогда не&nbsp;слышал(а).</Heading>
      <p>Я&nbsp;тоже.</p>

      <p>
        В&nbsp;именослов имя <em>Данакт</em> попало благодаря христианскому мученику Данакту (Данаксу) Иллирийскому, который
        был убит во&nbsp;время гонений на&nbsp;христиан.
      </p>

      <p>Практически не&nbsp;употребляется в&nbsp;настоящее время.</p>

      <Heading level={2}>А&nbsp;друзья тебя как называют?</Heading>

      <p>
        В&nbsp;основном <em>Данакт</em>. Некоторые близкие друзья называют <em>Дан</em>. Бабушка&nbsp;— <em>Данюша</em>.
      </p>

      <p>
        <br />
      </p>

      <p>
        <em>
          А&nbsp;вообще, я&nbsp;запарился и&nbsp;написал более подробную статью в{' '}
          <a href="https://ru.wikipedia.org/wiki/Данакт" target="_blank" rel="noreferrer noopener">
            Википедии
          </a>
          .
        </em>
      </p>
    </PageLayout>
  );
}
