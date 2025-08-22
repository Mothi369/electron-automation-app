import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { Menu } from "@mui/material";
import { useEffect, useState } from "react";
import useModal from "@/hooks/UseModal";
import style from "./dropdown.module.scss";

export type AuOptions<T> = { title: string; value: T }[];

interface IDropdownProps<T> {
  input: { plh: string };
  id: string;
  defaultValue?: string;
  disabled?: boolean;
  menu: {
    // onOpen: () => void;
    // open: boolean;
    // handleClose: () => void;
    options: AuOptions<T>;
    onSelect: (selected: T) => void;
  };
}

export default function Dropdown<T>(props: IDropdownProps<T>) {
  const { menu, input, id, defaultValue, disabled } = props;
  const [value, setValue] = useState<T | string>("");
  const optionsEnum = new Map();
  const { open, openModal, closeModal } = useModal();

  menu.options.map((item) => {
    optionsEnum.set(item.value, item.title);
  });

  function handleChange(value: T) {
    menu.onSelect(value);
    // menu.handleClose();
    closeModal();
    setValue(value);
  }

  useEffect(() => {
    if (defaultValue) {
      setValue(defaultValue);
    }
  }, [defaultValue]);

  return (
    <div className={style.dd_container}>
      <button
        disabled={disabled}
        className={`${style.dd_input} ${open ? style.dd_input_open : ""}`}
        id={id}
        onClick={openModal}
        type="button"
      >
        <span> {value ? optionsEnum.get(value) : input.plh}</span>
        <ArrowDropDownIcon />
      </button>
      <Menu
        id="dropdown-menu"
        anchorEl={document.getElementById(id)}
        open={open}
        onClose={closeModal}
        MenuListProps={{
          "aria-labelledby": id,
        }}
      >
        <div className={style.dd_menu_c}>
          {menu.options.map((item) => (
            <button
              className={
                value === item.value ? style.dd_item_button_active : ""
              }
              key={item.title}
              onClick={() => handleChange(item.value)}
            >
              {item.title}
            </button>
          ))}
        </div>
      </Menu>
    </div>
  );
}
