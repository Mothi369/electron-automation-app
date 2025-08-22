import { NavLink } from "react-router-dom";
import RGIcon from "../../../assets/svgs/right_icon.svg";
import style from "./breadcrumbs.module.scss";
export type TCrumbProps = { path: string; title: string };
interface IBreadCrumbsProps {
  crumbs: TCrumbProps[];
}

export default function Breadcrumbs(props: IBreadCrumbsProps) {
  const { crumbs } = props;
  const crumbsLength = crumbs.length;

  return (
    <nav className={style.breadcrumbs_container}>
      {crumbs.map((item, index) => (
        <NavLink to={item.path} key={item.title}>
          {item.title}
          {!!(index !== crumbsLength - 1) && (
            <img src={RGIcon} alt=">" role="presentation" />
          )}
        </NavLink>
      ))}
    </nav>
  );
}
