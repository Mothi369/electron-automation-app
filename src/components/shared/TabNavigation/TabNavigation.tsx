import { useMemo } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";

import styles from "../../../pages/VatModule/CompanyInfo/tabs.module.scss";

interface Tab {
  path: string;
  title: string;
}

interface TabNavigationProps {
  tabs: Tab[];
  parentUrl: string;
}

const TabNavigation = ({ tabs, parentUrl }: TabNavigationProps) => {
  const location = useLocation();
  const currentPath = location.pathname;

  const tabLinks = useMemo(
    () =>
      tabs.map((tab, index) => {
        const isFirstTab = index === 0 && currentPath === parentUrl;
        const isActiveTab = currentPath.includes(tab.path) || isFirstTab;
        return { ...tab, isActiveTab };
      }),
    [tabs, currentPath, parentUrl]
  );

  return (
    <div className={styles.layout}>
      <div className={styles.tabs}>
        {tabLinks.map((tab) => (
          <Link
            key={tab.title}
            to={tab.path}
            className={
              tab.isActiveTab ? `${styles.tab} ${styles.active}` : styles.tab
            }
          >
            {tab.title}
          </Link>
        ))}
      </div>
      <div className={styles.outletContainer}>
        <Outlet />
      </div>
    </div>
  );
};

export default TabNavigation;
