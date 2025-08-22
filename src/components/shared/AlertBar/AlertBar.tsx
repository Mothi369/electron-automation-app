import CachedOutlinedIcon from "@mui/icons-material/CachedOutlined";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { Modal } from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import style from "./alterbar.module.scss";
type TSeverity = "info" | "success" | "warning" | "error" | "loading";

export interface IConfigProps {
  severity: TSeverity;
  title: string;
  delay?: number;
  hideButton?: boolean;
  titleTwo?: string;
  isPrompt?: boolean;
  disableAutoClose?: boolean;
  onContinue?: () => void;
  onCancel?: () => void;
  onContinueMain?: () => void;
}

interface IAlertBarProps {
  open: boolean;
  onClose: () => void;
  config: IConfigProps | null;
  onClick?: () => void;
  renderCustom?: React.ReactNode;
  onPromptContinue?: () => void;
}

export default function AlertBar({
  open,
  onClose,
  config,
  onClick,
  renderCustom,
  onPromptContinue,
}: IAlertBarProps) {
  const [isVisible, setIsVisible] = useState(open);

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;

    if (open && !config?.disableAutoClose) {
      timer = setTimeout(() => {
        handleClose();
      }, config?.delay ?? 8000);
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [open, config?.delay, config?.disableAutoClose]);

  useEffect(() => {
    setIsVisible(open);
  }, [open]);

  const handleClose = () => {
    setIsVisible(false);
    onClose();
    onClick?.();
  };

  const handleContinue = () => {
    handleClose();
    config?.onContinueMain?.();
  };

  const handleCancel = () => {
    handleClose();
    config?.onCancel?.();
  };

  const memoizedRenderCustom = useMemo(() => renderCustom, [renderCustom]);

  return createPortal(
    <Modal open={isVisible} onClose={handleClose} aria-labelledby="alert-modal">
      <div className={style.ab_container}>
        <div className={style.ab_content}>
          {config?.severity === "info" && <InfoOutlinedIcon />}
          {config?.severity === "success" && <CheckCircleRoundedIcon />}
          {config?.severity === "loading" && (
            <CachedOutlinedIcon className={style.ab_loading} />
          )}
          <h3>{config?.title}</h3>
          {config?.titleTwo && <p>{config?.titleTwo}</p>}
        </div>

        {config?.isPrompt ? (
          <>
            {!!memoizedRenderCustom && memoizedRenderCustom}
            <div className={style.ab_prompt_buttons}>
              <button onClick={handleCancel}>Cancel</button>
              <button
                type="button"
                disabled={config?.severity === "loading"}
                onClick={config?.onContinue ?? onPromptContinue}
              >
                Continue
              </button>
            </div>
          </>
        ) : (
          !config?.hideButton && (
            <button
              type="button"
              disabled={config?.severity === "loading"}
              onClick={handleContinue}
            >
              Continue
            </button>
          )
        )}
      </div>
    </Modal>,
    document.body
  );
}

export function useAlert() {
  const [open, setOpen] = useState(false);
  const [config, setConfig] = useState<IConfigProps | null>(null);

  const onOpen = () => setOpen(true);
  const onClose = () => setOpen(false);
  const onConfig = (alertConfig: IConfigProps) => setConfig(alertConfig);

  return { open, onOpen, onClose, onConfig, config };
}
