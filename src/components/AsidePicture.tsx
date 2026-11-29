import styles from './AsidePicture.module.css';

type Props = {
  src: string;
  description?: string;
};

export const AsidePicture = (props: Props) => (
  <div className={styles.wrapper}>
    <a href={props.src}>
      <div>
        <img className={styles.image} src={props.src} alt={props.description} />
      </div>
    </a>

    <div className={styles.text}>
      <em>{props.description}</em>
    </div>
  </div>
);
