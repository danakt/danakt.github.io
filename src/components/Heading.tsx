import { PropsWithChildren } from 'react';
import styles from './Heading.module.css';

type Props = PropsWithChildren<{
  level?: 1 | 2;
}>;

export const Heading = (props: Props) =>
  props.level === 2 ? (
    <h2 className={styles.h2}>{props.children}</h2>
  ) : (
    <h1 className={styles.h1}>{props.children}</h1>
  );
