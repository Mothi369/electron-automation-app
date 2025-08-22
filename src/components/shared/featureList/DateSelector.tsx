import React, { useEffect, useState } from "react";
import "react-datepicker/dist/react-datepicker.css";
import DatePicker from "react-datepicker";
import dateIcon from "../../../assets/Invoice/dateIcon2.svg";
import styles from "./FeaturesList.module.scss";

interface DatePickerProps
  extends Omit<React.ComponentProps<typeof DatePicker>, "onChange"> {
  handleOnChange: (date: { key: string; date: Date | null }) => void;
  label?: string;
  defaultValue?: Date | null;
  dateFormat?: "dd/MM/yyyy" | "yyyy" | "yyyy/mm/dd";
}

const DateSelector: React.FC<DatePickerProps> = ({
  defaultValue,
  handleOnChange,
  label,
  dateFormat,
  ...customProps
}) => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const onDateChange = (date: Date | null) => {
    setSelectedDate(date);
    handleOnChange({ key: label ?? "date", date: date });
  };

  useEffect(() => {
    setSelectedDate(defaultValue || null);
  }, [defaultValue]);

  return (
    <div className={styles.invoice_to_datePicker}>
      {label && (
        <p className={styles.invoice_datePicker_name}>{`${label} : `}</p>
      )}
      <div className={styles.invoice_datePicker}>
        <img
          src={dateIcon}
          alt={`dateIcon`}
          role="presentation"
          className={styles.invoice_dateIcon}
        />
        <DatePicker
          {...customProps}
          selected={selectedDate}
          onChange={onDateChange}
          dateFormat={dateFormat ?? "dd/MM/yyyy"}
          className={styles.customDatePicker}
          placeholderText={customProps.placeholderText ?? `Select Date`}
        />
      </div>
    </div>
  );
};
export default DateSelector;
