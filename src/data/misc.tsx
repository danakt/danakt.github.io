import { Lang, Localized } from '../i18n';

export type MiscItem = {
  title: Localized;
  /** Different paths when the content itself is translated */
  href: Localized<string>;
  description?: Localized;
  /** Any date-like text, means whatever it means */
  date?: Localized;
  /** The content exists only in this language: marked as such on the other language's page */
  lang?: Lang;
};

export type MiscSection = {
  title: Localized;
  items: MiscItem[];
};

export const misc: MiscSection[] = [
  {
    title: { ru: 'Пет-проекты', en: 'Pet projects' },
    items: [
      {
        title: '2ner.ru',
        href: 'https://2ner.ru',
        description: { ru: <>онлайн-тюнер для гитары и&nbsp;укулеле</>, en: 'online tuner for guitar and ukulele' },
        date: { ru: '13 января 2022', en: 'January 13, 2022' },
      },
      {
        title: 'пше.рф',
        href: 'https://пше.рф',
        date: { ru: '21 апреля 2020', en: 'April 21, 2020' },
      },
      {
        title: 'Web HLMV',
        href: '/web-hlmv',
        description: { ru: 'браузерный Half-Life Model Viewer', en: 'Half-Life Model Viewer in the browser' },
        date: '2019',
      },
      {
        title: { ru: '«Сапёр»', en: 'Minesweeper' },
        href: '/minesweeper',
        description: { ru: 'просто сапёр', en: 'just minesweeper' },
        date: { ru: '28 января 2018', en: 'January 28, 2018' },
      },
    ],
  },
  {
    title: { ru: 'Статьи', en: 'Articles' },
    items: [
      {
        title: { ru: 'Данакт FAQ', en: 'Danakt FAQ' },
        href: '/danakt/',
        description: {
          ru: 'наиболее часто задаваемые вопросы про моё имя',
          en: 'the most frequently asked questions about my name',
        },
        date: { ru: '6 апреля 2020', en: 'April 6, 2020' },
        lang: 'ru',
      },
    ],
  },
];
