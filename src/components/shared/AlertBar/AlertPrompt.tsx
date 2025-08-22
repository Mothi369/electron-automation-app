import CachedOutlinedIcon from "@mui/icons-material/CachedOutlined";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { Modal } from "@mui/material";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import style from "./alterbar.module.scss";

type TSeverity = "info" | "success" | "warning" | "error" | "loading";

export interface IConfigProps {
  severity: TSeverity;
  title: string;
  delay?: number;
  hideButton?: undefined | boolean;
  titleTwo?: string;
  confirmAndClose?: undefined | boolean;
}

interface IAlertBarProps {
  open: boolean;
  onClose: () => void;
  config: IConfigProps | null;
  onClick?: () => void;
}

export default function AlertPrompt(props: IAlertBarProps) {
  const { open, onClose, config, onClick } = props;
  const [inOpen, setInIOpen] = useState<boolean>(open);

  useEffect(() => {
    let timer: any = null;
    if (open) {
      timer = setTimeout(() => {
        setInIOpen(false);
        onClose();
        onClick?.();
      }, config?.delay ?? 8000);
    }

    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [open, config, onClose]);

  useEffect(() => {
    setInIOpen(open);
  }, [open]);

  function handleContinue() {
    setInIOpen(false);
    onClose();
    onClick?.();
  }

  function AlertBarJSX() {
    return (
      <Modal open={inOpen} onClose={onClose} aria-labelledby="edit profile">
        <div className={style.ab_container}>
          <div className={style.ab_content}>
            {config?.severity == "info" && <InfoOutlinedIcon />}
            {config?.severity == "success" && <CheckCircleRoundedIcon />}
            {config?.severity == "loading" && (
              <CachedOutlinedIcon className={style.ab_loading} />
            )}
            <h3>{config?.title}</h3>
            {config?.titleTwo && <p>{config?.titleTwo}</p>}
          </div>
          {!config?.hideButton && (
            <button
              disabled={config?.severity === "loading"}
              onClick={handleContinue}
            >
              Continue
            </button>
          )}
        </div>
      </Modal>
    );
  }

  return createPortal(<AlertBarJSX />, document.body);
}
