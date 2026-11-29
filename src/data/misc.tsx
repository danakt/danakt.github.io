import { ReactNode } from 'react';

export type MiscItem = {
  title: ReactNode;
  href: string;
  description?: ReactNode;
  /** Any date-like text, means whatever it means */
  date?: ReactNode;
};

export type MiscSection = {
  title: ReactNode;
  items: MiscItem[];
};

export const misc: MiscSection[] = [
  {
    title: 'Пет-проекты',
    items: [
      {
        title: '2ner.ru',
        href: 'https://2ner.ru',
        description: <>онлайн-тюнер для гитары и&nbsp;укулеле</>,
        date: '13 января 2022',
      },
      {
        title: 'пше.рф',
        href: 'https://пше.рф',
        date: '21 апреля 2020',
      },
      {
        title: 'Web HLMV',
        href: '/web-hlmv',
        description: 'браузерный Half-Life Model Viewer',
        date: '2019',
      },
      {
        title: '«Сапёр»',
        href: '/minesweeper',
        description: 'просто сапёр',
        date: '28 января 2018',
      },
    ],
  },
  {
    title: 'Статьи',
    items: [
      {
        title: 'Данакт FAQ',
        href: '/danakt',
        description: 'наиболее часто задаваемые вопросы про моё имя',
        date: '6 апреля 2020',
      },
    ],
  },
];
