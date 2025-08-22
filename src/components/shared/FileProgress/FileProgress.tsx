import DoneIcon from "../../../assets/svgs/done_icon.svg";
import DotIcon from "../../../assets/svgs/dot_icon.svg";
import LoadingIcon from "../../../assets/svgs/loading_icon.svg";
import style from "./fileProgress.module.scss";

interface IFileProgressProps {
  title: string;
  sub: string;
  isDone?: undefined | boolean;
  isInProgress?: undefined | boolean;
  end?: undefined | boolean;
}

export default function FileProgress(props: IFileProgressProps) {
  const { title, sub, end, isInProgress, isDone } = props;
  return (
    <div className={style.FP_container}>
      <div
        className={`${style.FP_line_default} ${
          end && style.FP_line_default_final
        }`}
      >
        <div
          className={`${style.FP_line_progress} ${
            isDone && style.FP_line_progress_done
          }`}
        ></div>
        {isInProgress && (
          <img
            className={style.FP_loading_icon}
            src={LoadingIcon}
            alt="*"
            role="presentation"
          />
        )}
        {isDone && (
          <img
            className={style.FP_loading_icon}
            src={DoneIcon}
            alt="*"
            role="presentation"
          />
        )}
        {!isDone && !isInProgress && (
          <img
            className={style.FP_default_icon}
            src={DotIcon}
            alt="*"
            role="presentation"
          />
        )}
      </div>
      <div className={style.FP_progress_info}>
        <h4>{title}</h4>
        <p>{sub}</p>
      </div>
    </div>
  );
}
