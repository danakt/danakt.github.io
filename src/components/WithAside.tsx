import { PropsWithChildren, ReactNode } from 'react';
import styles from './WithAside.module.css';

type Props = PropsWithChildren<{
  aside: ReactNode;
}>;

export const WithAside = (props: Props) => (
  <div className={styles.wrapper}>
    {props.children}
    <aside className={`${styles.aside} sans-serif`}>{props.aside}</aside>
  </div>
);
