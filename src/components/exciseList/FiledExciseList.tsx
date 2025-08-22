import { GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import StatusIcon from "../shared/Icons/StatusIcon";
import NoResultsFound from "../shared/NoResultsFound/NoResultsFound";
import Table from "../shared/Table/Table";
import styles from "./ExciseDetails.module.scss";
import { formatFormName } from "@/utils/excise/exciseMethods";

function convertToIST(utcDateString: string) {
  const utcDate = new Date(utcDateString);
  const istOffset = 5.5 * 60 * 60 * 1000;
  const istDate = new Date(utcDate.getTime() + istOffset);

  const options: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "numeric",
    hour12: true,
    timeZone: "Asia/Kolkata",
  };

  const localDate = istDate.toLocaleString("en-IN", options);
  return localDate;
}
const defaultColumn: GridColDef[] = [
  {
    field: "id",
    headerName: "Excise ID",
    minWidth: 200,
    cellClassName: styles.idCellStyle,
    headerClassName: styles.header,
    flex: 1,
  },
  {
    field: "formName",
    headerName: "Form Name",
    minWidth: 500,
    valueGetter: (params) => formatFormName(params.value),
    cellClassName: styles.sourceCellStyle,
    headerClassName: styles.header,
    flex: 1,
  },
  {
    field: "companyName",
    headerName: "Business",
    minWidth: 10,
    cellClassName: styles.sourceCellStyle,
    headerClassName: styles.header,
    flex: 1,
  },
  {
    field: "productName",
    headerName: "Product",
    minWidth: 180,
    cellClassName: styles.documentCellStyle,
    headerClassName: styles.header,
    flex: 1,
  },
  {
    field: "userName",
    headerName: "Filed By",
    minWidth: 100,
    cellClassName: styles.sourceCellStyle,
    headerClassName: styles.header,
    flex: 1,
  },
  {
    field: "createdAt",
    headerName: "Excise Filed Date",
    minWidth: 160,
    valueGetter: (params) => convertToIST(params.value),
    cellClassName: styles.dateCellStyle,
    headerClassName: styles.header,
    flex: 1,
  },

  {
    field: "status",
    headerName: "Status",
    minWidth: 130,
    renderCell: (params) => (
      <div
        className={styles.excise_statusBlock}
        style={{
          backgroundColor: `${
            params.value === "draft" ? "#FEF2ED" : "#E6F1FF"
          }`,
          color: `${params.value === "draft" ? "#F77B4C" : "#0177FB"}`,
        }}
      >
        <StatusIcon color={params.value === "draft" ? "#F77B4C" : "#0177FB"} />
        {params.value === "draft" ? "Draft" : "In Queue"}
      </div>
    ),
    cellClassName: styles.statusCellStyle,
    headerClassName: styles.header,
    flex: 1,
  },
];

interface IExciseTableProps {
  data: any;
  uiOnMultiSelect: (selected: any[]) => void;
  pagination: any;
}

export default function FiledExciseDataTable(props: IExciseTableProps) {
  const { data, uiOnMultiSelect, pagination } = props;

  //console.log('filedExciseList',data);
  const handleSelectionChange = (rows: any) => {
    uiOnMultiSelect(rows);
  };

  // const handleRunAutomation = async (params: GridRenderCellParams) => {
  //   //console.log('Run Automation', params.row);
  //   const exciseResponse = params.row;
  //   console.log("exciseResponse", exciseResponse);
  //   window.electron?.openUrl(exciseResponse);
  
  // };

  const columns: GridColDef[] = [
    ...defaultColumn,
  /*   {
      field: "start",
      headerName: "Automation",
      minWidth: 130,
      renderCell: (params: GridRenderCellParams) => (
        <button
          onClick={() => handleRunAutomation(params)}
          className={styles.startButton}
        >
          <p>Start</p>
        </button>
      ),
      cellClassName: styles.actionCellStyle,
      headerClassName: styles.header,
      flex: 1,
    }, */
  ];

  return data && data?.length ? (
    <Table
      rows={data}
      columns={columns}
      pagination={pagination}
      onRowSelectionModelChange={handleSelectionChange}
    />
  ) : (
    <NoResultsFound />
  );
}
