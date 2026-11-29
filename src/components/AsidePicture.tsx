import styles from './AsidePicture.module.css';

type Props = {
  src: string;
  width: number;
  height: number;
  description?: string;
};

export const AsidePicture = (props: Props) => (
  <figure className={styles.wrapper}>
    <img className={styles.image} src={props.src} width={props.width} height={props.height} alt={props.description} />

    {props.description != null && (
      <figcaption className={styles.text}>
        <em>{props.description}</em>
      </figcaption>
    )}
  </figure>
);
