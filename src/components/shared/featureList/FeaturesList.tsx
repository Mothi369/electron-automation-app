import useFeatures from "@/hooks/useFeatures";
import DateSelector from "./DateSelector";
import styles from "./FeaturesList.module.scss";
import Search from "../Search/Search";

export type TLoadingStatus = "error" | "success" | "pending" | "idle";

interface IFeatureListProps {
  renderCustomActions?: React.ReactNode;
}

const FeaturesList = (props: IFeatureListProps) => {
  const { renderCustomActions } = props;
  const { onSearch, onDateChange, sv, fdv, tdv } = useFeatures();

  return (
    <>
      <div className={styles.invoiceFunctions_container}>
        <div className={styles.invoiceFunctions_section1}>
          <div className={styles.invoice_search_block}>
            <Search
              defaultValue={sv ?? ""}
              submit
              onSubmit={onSearch}
              placeholder="Search"
            />
          </div>
        </div>
        {renderCustomActions ? (
          renderCustomActions
        ) : (
          <div className={styles.invoiceFunctions_section2}>
            <DateSelector
              defaultValue={fdv ? new Date(fdv) : null}
              label="From"
              handleOnChange={onDateChange}
            />
            <DateSelector
              defaultValue={tdv ? new Date(tdv) : null}
              label="To"
              handleOnChange={onDateChange}
            />
          </div>
        )}
      </div>
    </>
  );
};

export default FeaturesList;
