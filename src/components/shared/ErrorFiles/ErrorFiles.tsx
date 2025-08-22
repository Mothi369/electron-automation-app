import ErrorRoundedIcon from "@mui/icons-material/ErrorRounded";
import { Tooltip } from "@mui/material";

import style from "./errorFiles.module.scss";
export type TImportFileUploadScreen = { fileName: string; errors: any };
interface IErrorFilesProps {
  data: TImportFileUploadScreen[];
}

function formatErrors(errors: any) {
  let formattedErrors = "";
  for (const key in errors) {
    if (Object.prototype.hasOwnProperty.call(errors, key)) {
      formattedErrors += `${key}: ${errors[key][0]}\n`;
    }
  }
  return formattedErrors;
}

function downloadTextFile(text: any, filename: string) {
  const blob = new Blob([text], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = window.URL.createObjectURL(blob);
  link.download = filename;
  link.click();
}

const ErrorFiles = (props: IErrorFilesProps) => {
  const { data } = props;

  function handleDownload(filename: string, errors: any) {
    const formattedErrors = formatErrors(errors);
    downloadTextFile(formattedErrors, `${filename}_errors.txt`);
  }

  return (
    <div className={style.sfc_files_container}>
      {!!data?.length &&
        data?.map((item: any) => (
          <div className={style.sfc_file_item}>
            <p>{item.fileName}</p>
            <Tooltip title="Click to download errors">
              <button
                onClick={() => handleDownload(item?.fileName, item?.errors)}
              >
                <ErrorRoundedIcon />
                <span>
                  {item?.errors ? Object.keys(item.errors)?.length : 0}
                </span>
              </button>
            </Tooltip>
          </div>
        ))}
    </div>
  );
};

export default ErrorFiles;
