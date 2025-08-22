import { Pagination } from "@mui/material";
import { DataGrid, GridColDef, GridRowSelectionModel } from "@mui/x-data-grid";
import { useSearchParams } from "react-router-dom";

import style from "./table.module.scss";

export interface IPaginationData {
  previous: number | null;
  current: number;
  next: number;
  total: number;
  size: number;
  records: {
    total: number;
    onPage: number;
  };
}

export type TTableRow = {
  id: string;
  source: string;
  invoiceData: string;
  documentType: string;
  IRNStatus: string;
  action: string;
};

interface ITableProps {
  rows: any;
  columns: GridColDef[];
  pagination?: IPaginationData | undefined;
  onRowSelectionModelChange?: (selectedModel: GridRowSelectionModel) => void;
  checkboxSelection?: boolean;
  columnHeaderHeight?: number;
  autoHeight?: boolean;
}

export default function Table(props: ITableProps) {
  const {
    rows,
    columns,
    onRowSelectionModelChange,
    pagination,
    checkboxSelection = true,
    columnHeaderHeight = 56,
    autoHeight,
  } = props;

  const [sp, setSearchParams] = useSearchParams();
  const currentPage = sp.get("page");
  function handleCellClick(params: any, event: any) {
    const { field } = params.colDef;

    if (field === "action") {
      event.stopPropagation();
    }
  }

  function handleChange(_event: React.ChangeEvent<unknown>, value: number) {
    setSearchParams((searchParams) => {
      searchParams.set("page", String(value));
      return searchParams;
    });
  }

  return (
    <>
      <DataGrid
        hideFooter
        rows={rows ?? []}
        columns={columns.map((item) => ({
          ...item,
          minWidth: item?.width ?? 140,
          flex: 1,
        }))}
        disableColumnMenu
        checkboxSelection={checkboxSelection}
        onRowSelectionModelChange={onRowSelectionModelChange}
        onCellClick={handleCellClick}
        columnHeaderHeight={columnHeaderHeight}
        autoHeight={autoHeight}
      />

      {pagination && (
        <div className={style.pagging_ui_container}>
          <Pagination
            size="large"
            count={pagination?.total}
            page={currentPage ? Number(currentPage) : 1}
            onChange={handleChange}
          />
        </div>
      )}
    </>
  );
}
