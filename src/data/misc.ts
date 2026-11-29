export type MiscItem = {
  title: string;
  href: string;
  description?: string;
  /** Any date-like string, means whatever it means */
  date?: string;
};

export const misc: MiscItem[] = [
  {
    title: 'Данакт FAQ',
    href: '/danakt',
    description: 'ответы на вопросы про имя',
    date: '6 апреля 2020',
  },
];
