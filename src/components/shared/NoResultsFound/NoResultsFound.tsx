import noResultsFoundImg from "../../../assets/Invoice/noResultsFound.png";
import styles from "./PageNotFound.module.scss";

interface INoResultsFoundProps {
  title?: string;
}
const NoResultsFound = (props: INoResultsFoundProps) => {
  const { title } = props;
  return (
    <>
      <div className={styles.pageNotFound_container}>
        <div className={styles.pageNotFound_section1}>
          <img
            src={noResultsFoundImg}
            alt={`noResultsFoundImg`}
            role="presentation"
            className={styles.pageNotFound_img}
          />
        </div>
        <div className={styles.pageNotFound_section2}>
          <h1 className={styles.pageNotFound_header}>
            {title ? title : `No Results Found`}
          </h1>
        </div>
      </div>
    </>
  );
};

export default NoResultsFound;
