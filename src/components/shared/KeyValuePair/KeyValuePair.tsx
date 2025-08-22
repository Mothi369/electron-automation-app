import { Link } from "react-router-dom";
import styles from "./keyvaluepair.module.scss";

interface IKeyValuePairProps {
  key: string;
  value: string;
  isContact?: boolean;
  isEmail?: boolean;
  applyColor?: boolean;
}

export const keyValuePair = ({
  key,
  value,
  isContact = false,
  isEmail = false,
  applyColor = false,
}: IKeyValuePairProps) => {
  const linkClass = applyColor ? `${styles.link} ${styles.color}` : styles.link;
  const valueClass = applyColor
    ? `${styles.value} ${styles.color}`
    : styles.value;

  return (
    <div className={styles.flex_container}>
      <div className={styles.key}>{key}</div>
      <span>:</span>
      {isContact ? (
        <Link to={`tel:${value}`} className={linkClass}>
          {value}
        </Link>
      ) : isEmail ? (
        <Link to={`mailto:${value}`} className={linkClass}>
          {value}
        </Link>
      ) : (
        <div className={valueClass}>{value}</div>
      )}
    </div>
  );
};
