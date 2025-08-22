import {
  GridColDef,
  GridRenderCellParams,
} from "@mui/x-data-grid";
//import { useNavigate } from "react-router-dom";

import styles from "./ExciseDetails.module.scss";
import { formatFormName } from "@/utils/excise/exciseMethods";
import Table from "../shared/Table/Table";
import NoResultsFound from "../shared/NoResultsFound/NoResultsFound";
import StatusIcon from "../shared/Icons/StatusIcon";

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
    field: 'id',
    headerName: 'Excise ID',
    minWidth: 230,
    cellClassName: styles.idCellStyle,
    headerClassName: styles.header,
    flex: 1,
  },
  {
    field: 'formName',
    headerName: 'Form Name',
    minWidth: 300,
    valueGetter: (params) => formatFormName(params.value),
    cellClassName: styles.sourceCellStyle,
    headerClassName: styles.header,
    flex: 1,
  },
  {
    field: 'companyName', //temporary field added in sample data
    headerName: 'Business',
    minWidth: 180,
    cellClassName: styles.sourceCellStyle,
    headerClassName: styles.header,
    flex: 1,
  },
  {
    field: 'productName', //temporary field added in sample data
    headerName: 'Product',
    minWidth: 180,
    cellClassName: styles.documentCellStyle,
    headerClassName: styles.header,
    flex: 1,
  },
  {
    field: 'userName', //temporary field added in sample data
    headerName: 'Filed By',
    minWidth: 100,
    cellClassName: styles.sourceCellStyle,
    headerClassName: styles.header,
    flex: 1,
  },
  {
    field: 'createdAt',
    headerName: 'Excise Filed Date',
    minWidth: 160,
    valueGetter: (params) => convertToIST(params.value),
    cellClassName: styles.dateCellStyle,
    headerClassName: styles.header,
    flex: 1,
  },

  {
    field: 'status',
    headerName: 'Status',
    minWidth: 130,
    renderCell: (params) => (
      <div
        className={styles.excise_statusBlock}
        style={{
          backgroundColor: `${
            params.value === 'draft' ? '#FEF2ED' : '#E6F1FF'
          }`,
          color: `${params.value === 'draft' ? '#F77B4C' : '#0177FB'}`,
        }}
      >
        <StatusIcon color={params.value === 'draft' ? '#F77B4C' : '#0177FB'} />
        {params.value === 'draft' ? 'Draft' : 'In Queue'}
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

export default function ExciseDataTable(props: IExciseTableProps) {
  const { data, uiOnMultiSelect, pagination } = props;
  // const navigate = useNavigate();
//console.log('filedExciseList',data);
  const handleSelectionChange = (rows: any) => {
    uiOnMultiSelect(rows);
  };

 /*  function handleOnOpen(params: GridRenderCellParams) {
    navigate(
      `/excise-dashboard/view-all-excises/excise-details/${params.row.fileName}`,
      {
        state: { from: "excise-list", files: params.row },
      }
    );
  } */
  const handleRunAutomation = async (params: GridRenderCellParams) => {
    console.log("Run Automation", params.row);
    const exciseData = params.row
    try {
      const response = await fetch('http://localhost:5000/api/run-cypress', {
        method: 'POST',
        
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ exciseData }),
      });
      const result = await response.json();
      console.log(result.message);
    } catch (error) {
      console.error('Error triggering test:', error);
    }
  }

  const columns: GridColDef[] = [
    ...defaultColumn,
    {
      field: 'start',
      headerName: 'Automation',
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
    },
    /*   {
      field: 'action',
      headerName: 'Action',
      minWidth: 130,
      renderCell: (params: GridRenderCellParams) => (
        <>
          <button
            onClick={() => handleOnOpen(params)}
            className={styles.excise_actionBlock}
          >
            <ActionIcon color="black" />
            <p className={styles.excise_actionHeader}>{`View`}</p>
          </button>
        </>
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
