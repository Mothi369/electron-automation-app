import styles from "./WrapperStyles/ContainerStyles.module.scss";

const TableHeader = ({ title }: { title: string }) => {
  return (
    <div className={styles.table_header}>
      <h4>{title}</h4>
    </div>
  );
};

export default TableHeader;
