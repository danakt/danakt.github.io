import { PageLayout } from '../components/PageLayout';
import { Heading } from '../components/Heading';
import { misc } from '../data/misc';
import styles from '../styles/misc.module.css';

export default function Misc() {
  return (
    <PageLayout title="Всякое">
      <Heading>Всякое</Heading>

      <p>
        Здесь то, что я&nbsp;делаю, делал, хотел&nbsp;бы показать или не&nbsp;хотел&nbsp;бы.
        <br />
        Порядок придумываю по мере наполнения.
      </p>

      {misc.map((section, index) => (
        <section key={index}>
          <Heading level={2}>{section.title}</Heading>

          <ul>
            {section.items.map((item) => (
              <li key={item.href}>
                {/* Plain links: some paths are pages from other repositories, not routes of this app */}
                <a href={item.href}>{item.title}</a>
                {item.description != null && <>&nbsp;— {item.description}</>}
                {item.date != null && <span className={`${styles.date} sans-serif`}>{item.date}</span>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </PageLayout>
  );
}
