import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { Menu, TextField } from "@mui/material";
import { useEffect, useState } from "react";
import SearchIcon from "@mui/icons-material/Search";
import useModal from "@/hooks/UseModal";
import style from "./excisedropdown.module.scss";

export type AuOptions<T> = { title: string; value: T }[];

interface IDropdownProps<T> {
  input: { plh: string };
  id: string;
  defaultValue?: string;
  disabled?: boolean;
  menu: {
    options: AuOptions<T>;
    onSelect: (selected: T) => void;
  };
}

export default function ExciseDropdown<T>(props: IDropdownProps<T>) {
  const { menu, input, id, defaultValue, disabled } = props;
  const [value, setValue] = useState<T | string>("");
  const [searchTerm, setSearchTerm] = useState("");
  const optionsEnum = new Map();
  const { open, openModal, closeModal } = useModal();

  // Create options map
  menu.options.map((item) => {
    optionsEnum.set(item.value, item.title);
  });

  const filteredOptions = menu.options.filter(
    (item) =>
      !item.title.toLowerCase().startsWith("select") &&
      item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleChange(value: T) {
    menu.onSelect(value);
    closeModal();
    setValue(value);
    setSearchTerm("");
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
        onClose={() => {
          closeModal();
          setSearchTerm("");
        }}
        MenuListProps={{
          "aria-labelledby": id,
        }}
        PaperProps={{
          style: {
            maxHeight: 300,
            width: 450,
          },
        }}
      >
        <div className={style.dd_search_container}>
          <TextField
            variant="outlined"
            placeholder="Search options"
            fullWidth
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: <SearchIcon />,
              style: {
                height: 40,
                marginBottom: 10,
                margin: 10,
              },
            }}
          />
        </div>
        <div className={style.dd_menu_c}>
          {filteredOptions.length > 0 ? (
            filteredOptions.map((item) => (
              <button
                className={
                  value === item.value ? style.dd_item_button_active : ""
                }
                key={item.title}
                onClick={() => handleChange(item.value)}
              >
                {item.title}
              </button>
            ))
          ) : (
            <div className={style.dd_no_results}>No results found</div>
          )}
        </div>
      </Menu>
    </div>
  );
}
