import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import { Tooltip } from '@mui/material';
import { Link, useLocation, useNavigate, useSubmit } from 'react-router-dom';
import useResponsive from '@/hooks/useResponsive';
import logoutIcon from '../../../assets/dashboard/logout.svg';
import Logo from '../../../assets/svgs/TaxLabLogo.png';
import toggleSvg from '../../../assets/svgs/sidebarToggle.svg';
import { SidebarTabsList } from '../../../browserRoutes/NavLinks/links';
import { useAppContext } from '../../../contexts/AppContextProvider';
import { MESSAGE } from '../../../utils/constants';
import AlertBar, { useAlert } from '../AlertBar/AlertBar';

import styles from './Sidebar.module.scss';

interface ISideBarProps {
  data: SidebarTabsList;
  AutoExtend?: undefined | boolean;
}

const SideBar = (props: ISideBarProps) => {
  const { app, changePreference } = useAppContext();
  const [isTablet] = useResponsive('tablet');
  const { data, AutoExtend } = props;
  const location = useLocation();
  const submit = useSubmit();
  const alert = useAlert();
   const navigate = useNavigate();

  const companyInfoPathNames = [
    '/vat/company-info/about-us',
    '/vat/company-info/authorized-signatory',
    '/vat/company-info/shareholder-information',
    '/vat/company-info/branch-information',
  ];

  function handleSideBarToggle() {
    changePreference(
      'isSidebarCollapsed',
      !app?.preference?.isSidebarCollapsed
    );
  }

  function handleOnLogout() {
    handleOnClick();
    alert.onOpen();
    alert.onConfig({
      severity: 'info',
      title: MESSAGE.AUTH.Logout,
      isPrompt: true,
      disableAutoClose: true,
    });
  }

  function handleOnPromptContinue() {
    alert.onClose();
    submit(null, {
      method: 'post',
      action: '/dashboard/logout',
    });
    navigate("/");
  }

  function handleOnClick() {
    changePreference(
      'isMobileSidebarCollapsed',
      !app.preference?.isMobileSidebarCollapsed
    );
  }

  return (
    <>
      {isTablet && (
        <button
          className={styles.uP_sideBar_mobile_handle}
          onClick={handleOnClick}
        >
          <MenuRoundedIcon />
        </button>
      )}
      <div
        className={
          AutoExtend && !isTablet
            ? `${styles.SB_vat_container} ${
                app.preference?.isSidebarCollapsed
                  ? styles.SB_vat_container_collapsed
                  : ''
              }`
            : `${styles.SB_container} ${
                app.preference?.isSidebarCollapsed
                  ? styles.SB_container_collapsed
                  : ''
              }`
        }
      >
        <div className={styles.SB_section1}>
          <div className={styles.SB_organizationProfile}>
            <div className={styles.SB_contentBlock}>
              <img src={Logo} alt="brand-logo"></img>
            </div>
          </div>
          <div className={styles.SB_tabItemsSection}>
            {data.map((obj, index) => (
              <div
                key={index}
                className={`${styles.SB_tabItemsBlock1} ${
                  app.preference?.isSidebarCollapsed
                    ? `${styles.SB_tabItemsBlock1_c} ${
                        index >= 1 ? styles.SB_tabItemsBlock1_c_dash : ''
                      }`
                    : ''
                }`}
              >
                <p className={styles.SB_generateItemHeader}>{obj.title}</p>
                <div className={styles.SB_generateItems}>
                  {obj.data.map((obj) => {
                    return (
                      <Tooltip
                        key={obj.id}
                        title={app.preference?.isSidebarCollapsed && obj.name}
                        placement="right-end"
                      >
                        <Link
                          onClick={handleOnClick}
                          to={`/${obj.slug}`}
                          className={`${
                            AutoExtend && !isTablet
                              ? `${styles.vat_sideBarLink} ${
                                  app.preference?.isSidebarCollapsed
                                    ? styles.vat_sideBarLink_c
                                    : ''
                                }`
                              : `${styles.sideBarLink} ${
                                  app.preference?.isSidebarCollapsed
                                    ? styles.sideBarLink_c
                                    : ''
                                }`
                          } ${
                            location.pathname === `/${obj.slug}` ||
                            (obj.slug !== 'vat' &&
                              companyInfoPathNames.includes(
                                location.pathname
                              ) &&
                              location.pathname.startsWith(`/${obj.slug}`))
                              ? styles.linkIsActive
                              : ''
                          }`}
                        >
                          <div
                            key={obj.id}
                            className={styles.SB_generateTabItem}
                          >
                            <img
                              role="presentation"
                              src={
                                location.pathname === `/${obj.slug}`
                                  ? obj.activeSrc
                                  : obj.src
                              }
                              alt={obj.alt}
                              className={
                                AutoExtend && !isTablet
                                  ? styles.SB_vat_tabItemIcon
                                  : styles.SB_tabItemIcon
                              }
                            />
                            <p className={styles.SB_tabItemName}>{obj.name}</p>
                          </div>
                        </Link>
                      </Tooltip>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div
          className={`${styles.SB_Section2} ${
            app.preference?.isSidebarCollapsed ? styles.SB_Section2_c : ''
          }`}
        >
          <Tooltip
            title={app.preference?.isSidebarCollapsed && 'Logout'}
            placement="right-end"
          >
            {/* <Form method="post" action="/dashboard/logout"> */}
            <button
              onClick={handleOnLogout}
              className={styles.SB_logoutSection}
            >
              <img
                role="presentation"
                src={logoutIcon}
                alt="logoutIcon"
                className={styles.SB_logoutIcon}
              />
              <p className={styles.SB_logoutName}>{'Logout'}</p>
            </button>
            {/* </Form> */}
          </Tooltip>
        </div>

        <Tooltip
          title={
            app.preference?.isSidebarCollapsed
              ? 'Expand sidebar'
              : 'Collapse sidebar'
          }
          placement="right-end"
        >
          <button
            onClick={handleSideBarToggle}
            className={`${styles.sb_toggle_side_button} ${
              AutoExtend && !isTablet ? styles.sb_toggle_side_button_vat : ''
            } ${
              app.preference?.isSidebarCollapsed
                ? `${styles.sb_toggle_side_button_collapsed} ${
                    AutoExtend && !isTablet
                      ? styles.sb_toggle_side_button_collapsed_vat
                      : ''
                  }`
                : ''
            }`}
          >
            <img src={toggleSvg} alt="<" role="presentation" />
          </button>
        </Tooltip>
      </div>
      <AlertBar
        open={alert.open}
        onClose={alert.onClose}
        config={alert.config}
        onPromptContinue={handleOnPromptContinue}
      />
    </>
  );
};
export default SideBar;
