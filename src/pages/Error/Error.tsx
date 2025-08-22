import NoResultsFound from "@/components/shared/NoResultsFound/NoResultsFound";

import style from "./error.module.scss";

export default function Error() {
  return (
    <div className={style.e_container}>
      <NoResultsFound />
      <h2>404!</h2>
    </div>
  );
}
