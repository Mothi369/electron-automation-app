import dashboardImg from '../../assets/dashboard/dashboard.svg';
import dashboardInActiveIcon from '../../assets/dashboard/dashboardIcon_inActive.svg';
import exciseImg_activeIcon from '../../assets/dashboard/exciseImg_activeIcon.svg';
import exciseImg_inactiveIcon from '../../assets/dashboard/exciseImg_inactiveIcon.svg';
/* import profileIcon from '../../assets/dashboard/profile.svg';
import profile_activeIcon from '../../assets/dashboard/profile_activeIcon.svg'; */

import { ROLES_TYPE } from '../../utils/constants';
// import profileActive from "../../assets/dashboard/profile-active.svg";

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

export const exciseLinks: SidebarTabsList = [
  {
    title: 'GENERAL',
    data: [
      {
        id: 1,
        src: dashboardInActiveIcon,
        alt: 'dashboardImg',
        name: 'Dashboard',
        slug: 'excise-dashboard',
        url: 'Pages/DashBoard',
        activeSrc: dashboardImg,
      },
      {
        id: 2,
        src: exciseImg_inactiveIcon,
        alt: 'dashboardImg',
        name: 'Excise',
        slug: 'excise-dashboard/view-all-excises',
        url: 'Pages/DashBoard',
        activeSrc: exciseImg_activeIcon,
      },
    ],
  },
  /* {
    title: 'PREFERENCES',
    data: [
      {
        id: 1,
        src: profileIcon,
        alt: 'dashboardImg',
        name: 'Profile',
        slug: 'excise-dashboard/manage_profile',
        url: 'DashBoard/Profile',
        activeSrc: profile_activeIcon,
      },
    ],
  }, */
];

export const manageProfileNavigation = {
  [ROLES_TYPE.EXCISE]: `/excise-dashboard/manage_profile`,
} as { [key: string]: string };
