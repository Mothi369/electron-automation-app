import React, { useEffect, useState } from "react";
import styles from "./ExciseList.module.scss";
import MainContainer from "@/components/shared/WrapperComponents/MainContainer";
import Skeleton from "@/components/shared/Skeleton/Skeleton";
import FiledExciseDataTable from "@/components/exciseList/FiledExciseList";
import AlertBar from "@/components/shared/AlertBar/AlertBar";
import useFiledExcise from "@/hooks/useFiledExcises";
import FeaturesList from "@/components/shared/featureList/FeaturesList";

export interface ISelectTemplateProps {
  open: boolean;
  onPrint: (input: string) => void;
  closeModal: () => void;
}
interface IExcise {
  id: string;
  status: string;
  // Add other properties as needed
}

const ExciseList = () => {
  const { filedExciseList, fetching, alert, pagination } = useFiledExcise({});
  const [filedExciseData, setFiledExciseData] = useState<any>([]);
  const [isMultipleSelected, setIsMultipleSelected] = useState<boolean>(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

 useEffect(() => {
   if (!Array.isArray(filedExciseList)) {
     setFiledExciseData([]);
     return;
   }
   const list = filedExciseList.filter((item: any) =>
     selectedIds.includes(item?.id)
   );
   setFiledExciseData(list);
   console.log("list--", list);
   console.log("selectedIds-", selectedIds);
 }, [selectedIds]);
  function uiOnMultiSelect(selected: string[]) {
    setSelectedIds(selected);
    setIsMultipleSelected(selected?.length > 0);
  }
  function clearSelections() {
    setSelectedIds([]);
    setIsMultipleSelected(false);
  }

  async function handleFileToFTA() {
    console.log("filedExciseData--", filedExciseData);
    try {
      clearSelections();
      window.electron?.openUrl(filedExciseData);      
      alert.onOpen();
      alert.onConfig({
        severity: "success",
        title: "Successfully filed to FTA",
      });
    } catch (error) {
      alert.onOpen();
      alert.onConfig({
        severity: "error",
        title: "Failed to file to FTA",
      });
    }
  }
  function CustomAction() {
    return (
      <div className={styles.button_container}>
        {isMultipleSelected && (
          <button
            className={styles.features_tab_buttons_user}
            onClick={handleFileToFTA}
          >
            File to FTA
          </button>
        )}
      </div>
    );
  }
  return (
    <React.Fragment>
      <MainContainer>
        <div className={styles.invoice_block2}>
          <FeaturesList renderCustomActions={<CustomAction />} />
          <Skeleton
            height={500}
            render={
              <FiledExciseDataTable
                pagination={pagination}
                uiOnMultiSelect={uiOnMultiSelect}
                data={filedExciseList}
              />
            }
            loading={fetching}
          />
        </div>
      </MainContainer>
      <AlertBar
        open={alert.open}
        onClose={alert.onClose}
        config={alert.config}
      />
    </React.Fragment>
  );
};

export default ExciseList;
