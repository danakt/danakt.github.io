import Link from 'next/link';
import { PageLayout } from '../components/PageLayout';
import { Heading } from '../components/Heading';
import { misc } from '../data/misc';
import styles from '../styles/misc.module.css';

export default function Misc() {
  return (
    <PageLayout title="Всякое">
      <Heading>Всякое</Heading>

      <p>
        Здесь то, что я&nbsp;делаю, делал, хотел&nbsp;бы показать или не&nbsp;хотел&nbsp;бы.<br/>Порядок пока не&nbsp;придумал.
      </p>

      <ul>
        {misc.map((item) => (
          <li key={item.href}>
            {item.href.startsWith('/') ? <Link href={item.href}>{item.title}</Link> : <a href={item.href}>{item.title}</a>}
            {item.description != null && <>&nbsp;— {item.description}</>}
            {item.date != null && <span className={`${styles.date} sans-serif`}>{item.date}</span>}
          </li>
        ))}
      </ul>
    </PageLayout>
  );
}
