import { PropsWithChildren } from 'react';
import styles from './Heading.module.css';

type Props = PropsWithChildren<{
  /** Semantic level: rendered as <h1> or <h2> */
  level?: 1 | 2;
  /** Visual size, defaults to the semantic level */
  size?: 1 | 2;
}>;

export const Heading = (props: Props) => {
  const level = props.level ?? 1;
  const className = (props.size ?? level) === 1 ? styles.h1 : styles.h2;

  return level === 1 ? (
    <h1 className={className}>{props.children}</h1>
  ) : (
    <h2 className={className}>{props.children}</h2>
  );
};
