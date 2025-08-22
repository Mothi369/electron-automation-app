import React, { useEffect, useState } from "react";
import LoadIcon from "@assets/svgs/loading_icon.svg";

import style from "./processing.module.scss";
interface IProcessingProps {
  shouldStart: boolean;
  children: React.ReactNode;
  message: React.ReactNode;
  delay?: number;
}

const Processing: React.FC<IProcessingProps> = (props) => {
  const { shouldStart, children, message, delay } = props;
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;

    if (shouldStart) {
      setIsLoading(true);
      timer = setTimeout(() => {
        setIsLoading(false);
      }, delay ?? 10000);
    }

    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [delay, shouldStart]);

  return (
    <>
      {isLoading ? (
        <div className={style.processing_container}>
          <img src={LoadIcon} alt="processing" role="presentation" />
          {message && message}
        </div>
      ) : (
        children
      )}
    </>
  );
};

export default Processing;
