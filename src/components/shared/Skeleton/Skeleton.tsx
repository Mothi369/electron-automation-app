import { useEffect, useState } from "react";

import style from "./skeleton.module.scss";

interface ISkeletonConfig {
  delay: number;
}
interface ISkeletonProps {
  height?: number;
  width?: number;
  render: any;
  loading: any;
  config?: ISkeletonConfig;
}
export default function Skeleton(props: ISkeletonProps) {
  const { height, width, render, loading, config } = props;
  const [isLoading, setIsLoading] = useState<boolean>(!!loading);

  useEffect(() => {
    if (!config?.delay) {
      setIsLoading(loading);
      return;
    }
    let timer: any = null;
    if (timer) {
      clearTimeout(timer);
    }

    if (isLoading) {
      timer = setTimeout(() => {
        setIsLoading(false);
      }, config?.delay);
    }

    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [isLoading, config, loading]);

  return isLoading ? (
    <div
      style={isLoading ? { height, width } : undefined}
      className={isLoading ? style.skeleton : ""}
    ></div>
  ) : (
    render
  );
}
