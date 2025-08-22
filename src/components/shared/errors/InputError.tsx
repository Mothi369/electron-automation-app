import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import style from "./errors.module.scss";

export default function InputError({
  error,
  scroll,
}: {
  error: string | undefined | any;
  scroll?: undefined | true;
}) {
  return (
    error && (
      <div
        className={`${style.input_error} ${
          scroll ? style.input_error_scroll : ""
        }`}
      >
        <div>
          <ErrorOutlineIcon />
        </div>
        <span>{error}</span>
      </div>
    )
  );
}
