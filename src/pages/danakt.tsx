import { PageLayout } from '../components/PageLayout';
import { Heading } from '../components/Heading';
import styles from '../styles/danakt.module.css';

export default function Danakt() {
  return (
    <PageLayout title="Данакт FAQ">
      <Heading>Данакт FAQ</Heading>

      <p>
        <em>
          Ответы на&nbsp;наиболее часто задаваемые вопросы про моё имя в&nbsp;том порядке, в&nbsp;котором
          их&nbsp;задают.
        </em>
      </p>

      <Heading level={2}>А&nbsp;как тебя на&nbsp;самом деле зовут?</Heading>
      <p>
        <em>Дана́кт</em>&nbsp;— моё настоящее имя, данное мне при рождении.
      </p>

      <Heading level={2}>Ты не&nbsp;русский? / Кто ты по национальности?</Heading>
      <p>Я&nbsp;русский.</p>

      <Heading level={2}>А&nbsp;имя чьё?</Heading>
      <p>
        <em>Данакт</em>&nbsp;— это мужское русское личное имя. Было взято моими родителями из&nbsp;православного
        именослова.
      </p>

      <p>
        В&nbsp;именослов имя <em>Данакт</em> попало благодаря христианскому мученику Данакту Иллирийскому, который был
        убит во&nbsp;время гонений на&nbsp;христиан.
      </p>

      <Heading level={2}>А&nbsp;что оно обозначает?</Heading>
      <p>
        <s>Ничего.</s>
      </p>

      <p>
        UPD. Имя восходит к&nbsp;др.-греч. Δάναξ (<em>Danax</em>). Согласно{' '}
        <a href="https://azbyka.ru/deti/wp-content/uploads/2018/04/superanskaja-sovremennyj-slovar-lichnyh-imen.pdf#page=86">
          «Современному словарю личных имён»
        </a>{' '}
        А.&nbsp;В.&nbsp;Суперанской, оно образовано от&nbsp;<em>Dan</em>&nbsp;— имени Зевса&nbsp;— и&nbsp;косвенных
        падежей слова <em>anax</em> (<em>anaktos</em>)&nbsp;— «повелитель».
      </p>

      <Heading level={2}>Никогда не&nbsp;слышал(а).</Heading>
      <p>Я&nbsp;тоже.</p>

      <p>Практически не&nbsp;употребляется в&nbsp;настоящее время.</p>

      <Heading level={2}>А&nbsp;друзья тебя как называют?</Heading>

      <p>
        В&nbsp;основном <em>Данакт</em>. Некоторые близкие друзья называют <em>Дан</em>. Бабушка&nbsp;— <em>Данюша</em>.
      </p>

      <p className={styles.outro}>
        <em>
          Первые двадцать пять лет жизни я&nbsp;знал о&nbsp;своём имени не&nbsp;больше других. Затем собрал всё, что
          смог отыскать в&nbsp;словарях, святцах и&nbsp;синаксарях, и&nbsp;объединил в&nbsp;одну статью, которую сейчас
          можно найти <a href="https://ru.wikipedia.org/wiki/Данакт">в&nbsp;Википедии</a>.
        </em>
      </p>
    </PageLayout>
  );
}
