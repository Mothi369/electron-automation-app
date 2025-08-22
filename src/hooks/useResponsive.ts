import { useMediaQuery } from "@mui/material";

type IMediaType = "mobile" | "tablet" | "desktop";

const queries = {
  mobile: "(max-width: 480px)",
  tablet: "(max-width: 768px)",
  desktop: "",
};

export default function useResponsive(type: IMediaType) {
  const isQuery = useMediaQuery(queries[type]);
  return [isQuery] as const;
}
