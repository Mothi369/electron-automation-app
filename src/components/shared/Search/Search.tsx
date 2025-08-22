import { ChangeEvent, FormEvent, useEffect, useState } from "react";

import SearchIcon from "../../../assets/Invoice/search.svg";

import style from "./search.module.scss";

interface ISearchProps {
  submit?: undefined | true;
  placeholder?: string;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  defaultValue?: any;
}
export default function Search(props: ISearchProps) {
  const { submit, placeholder, onSubmit, defaultValue } = props;
  const [i, setI] = useState<string>("");

  function onChange(event: ChangeEvent<HTMLInputElement>) {
    setI(event?.target.value);
  }

  useEffect(() => {
    setI(defaultValue ?? "");
  }, [defaultValue]);

  return (
    <form
      onSubmit={onSubmit}
      id={placeholder}
      role="search"
      className={style.search_container}
    >
      <input
        id="search"
        aria-label={placeholder}
        placeholder={placeholder}
        type="text"
        onChange={onChange}
        name="search"
        value={i}
        className={`${style.search_input} ${
          submit ? style.search_input_s : ""
        }`}
      />
      {submit && (
        <button type="submit">
          <img src={SearchIcon} alt="s" role="presentation" />
        </button>
      )}
    </form>
  );
}
