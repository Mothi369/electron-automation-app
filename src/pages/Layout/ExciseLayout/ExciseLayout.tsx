import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import { animated, useSpring } from "@react-spring/web";
import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";

import { exciseLinks } from "../../../browserRoutes/NavLinks/links";
import { useAppContext } from "../../../contexts/AppContextProvider";
import { processWebTitle } from "../../../utils/methods";
import styles from "../Layout.module.scss";
import useResponsive from "@/hooks/useResponsive";
import useMe from "@/hooks/useMe";
import SideBar from "@/components/shared/sidebar/SideBar";

export type SidebarTabsList = {
  title: string;
  data: {
    id: number;
    src: string;
    activeSrc: string;
    alt: string;
    name: string;
    slug: string;
    url: string;
  }[];
}[];

export default function ExciseLayout() {
  const location = useLocation();
  const [isTablet] = useResponsive("tablet");
  useMe({ refetch: true });

  const {
    app: { preference },
    changePreference,
  } = useAppContext();

  const [props] = useSpring(
    () => ({
      from: { opacity: 0, height: "0" },
      to: {
        height: preference?.isMobileSidebarCollapsed ? "780px" : "0px",
        opacity: preference?.isMobileSidebarCollapsed ? 1 : 0,
      },
      config: { tension: 220, friction: 20 },
    }),
    [preference?.isMobileSidebarCollapsed]
  );

  useEffect(() => {
    document.title = `Taxlabs EXCISE | ${processWebTitle(location.pathname)}`;
  }, [location]);

  function handleOnClick() {
    changePreference(
      "isMobileSidebarCollapsed",
      !preference?.isMobileSidebarCollapsed
    );
  }

  return (
    <>
      <div className={styles.userPortalLayout_container}>
        <animated.div
          className={styles.userPortalLayout_sideBar}
          style={isTablet ? props : {}}
        >
          <div className={styles.userPortalLayout_sideBar_fixed}>
            <SideBar data={exciseLinks} />
          </div>
        </animated.div>
        <button
          className={styles.uP_sideBar_mobile_handle}
          onClick={handleOnClick}
        >
          <MenuRoundedIcon />
        </button>
        <div
          className={`${styles.userPortalLayout_outlet} ${
            preference?.isSidebarCollapsed
              ? styles.userPortalLayout_outlet_collapsed
              : ""
          }`}
        >
          <Outlet />
        </div>
      </div>
    </>
  );
}
