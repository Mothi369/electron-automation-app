import { FormEvent, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { isoStringWithoutOffset } from "../utils/methods";

export default function useFeatures() {
  const [isOptionsOpen, setIsOptionsOpen] = useState<boolean>(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const [sp, setSearchParam] = useSearchParams();
  const sv = sp.get("search") as string | null;
  const fdv = sp.get("from") as string | null;
  const tdv = sp.get("to") as string | null;

  function onSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const search = new FormData(event.currentTarget).get("search") as
      | string
      | null;
    if (search) {
      setSearchParam((searchParams) => {
        searchParams.set("search", search);
        return searchParams;
      });
    } else {
      setSearchParam((searchParams) => {
        searchParams.delete("search");
        return searchParams;
      });
    }
  }

  const onDateChange = (date: { key: string; date: Date | null }) => {
    setSearchParam((searchParams) => {
      if (date?.date) {
        searchParams.set(
          date?.key?.toLowerCase(),
          String(isoStringWithoutOffset(date?.date))
        );
      }
      return searchParams;
    });
  };

  function onMenuOpen(event: React.MouseEvent<HTMLButtonElement>) {
    setAnchorEl(event.currentTarget);
    setIsOptionsOpen(true);
  }
  function onMenuClose() {
    setIsOptionsOpen(false);
  }
  const options = useMemo(
    () => ({
      onOpen: onMenuOpen,
      open: isOptionsOpen,
      onClose: onMenuClose,
      anchor: anchorEl,
    }),
    [onMenuOpen, open, onMenuClose, anchorEl]
  );

  return { onSearch, onDateChange, sv, fdv, tdv, options };
}
