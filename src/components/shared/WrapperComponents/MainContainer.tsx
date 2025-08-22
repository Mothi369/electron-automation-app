import React, { ReactNode } from "react";

import styles from "./WrapperStyles/ContainerStyles.module.scss";

interface Props {
  children: ReactNode;
}

const MainContainer: React.FC<Props> = ({ children }) => {
  return <div className={styles.tabulatedDashboardContainer}>{children}</div>;
};

export default MainContainer;
