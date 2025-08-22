import { Outlet } from "react-router-dom";
import Logo from "@/assets/svgs/brand_logo1.svg";
import temp from "@/assets/svgs/loginBackground.png";
import useResponsive from "@/hooks/useResponsive";
import style from "./authLayout.module.scss";

export default function AuthLayout() {
  const [isTablet] = useResponsive("tablet");
  return (
    <section className={style.auth_layout_container}>
      <div className={style.auth_hero}>
        <div className={style.auth_hero_fixed}>
          <img
            className={style.login_image}
            src={isTablet ? Logo : temp}
            alt="login-svg"
          />
        </div>
      </div>
     
      <div className={style.auth_layout_outlet}>
        <Outlet />
      </div>
    </section>
  );
}
