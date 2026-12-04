import { PageLayout } from './PageLayout';
import { Heading } from './Heading';
import { misc } from '../data/misc';
import { Lang, localize, ui } from '../i18n';
import styles from '../styles/misc.module.css';

const text = {
  title: { ru: 'Всякое', en: 'Odds and ends' },
  intro: {
    ru: (
      <>
        Здесь то, что я&nbsp;делаю, делал, хотел&nbsp;бы показать или не&nbsp;хотел&nbsp;бы.
        <br />
        Порядок придумываю по мере наполнения.
      </>
    ),
    en: (
      <>
        Things I&nbsp;make, have made, would like to&nbsp;show, or&nbsp;would rather not.
        <br />
        I&nbsp;come up with the order as&nbsp;it&nbsp;fills&nbsp;up.
      </>
    ),
  },
};

export const MiscPage = ({ lang }: { lang: Lang }) => (
  <PageLayout title={text.title[lang]}>
    <Heading>{text.title[lang]}</Heading>

    <p>{text.intro[lang]}</p>

    {misc.map((section, index) => (
      <section key={index}>
        <Heading level={2}>{localize(section.title, lang)}</Heading>

        <ul>
          {section.items.map((item) => {
            const href = localize(item.href, lang);
            const description = item.description != null ? localize(item.description, lang) : null;
            const foreign = item.lang != null && item.lang !== lang ? item.lang : null;

            return (
              <li key={href}>
                {/* Plain links: some paths are pages from other repositories, not routes of this app */}
                <a href={href} hrefLang={foreign ?? undefined}>
                  {localize(item.title, lang)}
                </a>
                {foreign != null && <span className={`${styles.note} sans-serif`}>({ui.onlyIn[lang][foreign]})</span>}
                {description != null && <>&nbsp;— {description}</>}
                {item.date != null && (
                  <span className={`${styles.date} sans-serif`}>{localize(item.date, lang)}</span>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    ))}
  </PageLayout>
);
