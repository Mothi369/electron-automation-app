import React, { useState } from "react";

import style from "./slideToggle.module.scss";

interface ISlideToggleProps {
  onChange: React.ChangeEventHandler<HTMLInputElement>;
  name?: string;
  id: string;
}

export default function SlideToggle({ name, id, onChange }: ISlideToggleProps) {
  const [inputCheck, setInputCheck] = useState<boolean>(false);

  function handleOnCheckChange(event: React.ChangeEvent<HTMLInputElement>) {
    setInputCheck(event.currentTarget.checked);
    onChange(event);
  }

  return (
    <div
      className={`${style.slide_toggle_container} ${
        inputCheck ? style.slide_toggle_checked : style.slide_toggle_unchecked
      }`}
    >
      <div
        className={`${style.slide_toggle_button} ${
          inputCheck ? style.slide_toggle_button_checked : ""
        }`}
      >
        <div className={style.slide_toggle_button_input_container}>
          <input
            onChange={handleOnCheckChange}
            className="absolute w-full h-full"
            type="checkbox"
            name={name}
            id={id}
            hidden
            checked={inputCheck}
          />
        </div>
      </div>
    </div>
  );
}
