import React, { ReactNode } from "react";

import styles from "./WrapperStyles/ContainerStyles.module.scss";

interface Props {
  children: ReactNode;
}

const FeatureListContainer: React.FC<Props> = ({ children }) => {
  return <div className={styles.tableContainer_block2}>{children}</div>;
};

export default FeatureListContainer;
