import secureLocalStorage from "react-secure-storage";

import { TUserAuthProps } from "../services/Auth/authProvider";

import { LOCAL_KEY, quartersWithKeys, SESSION_KEY } from "./constants";
import { ZCombinedBusinessSchema } from "./schema";

interface ILocalStorageProvider {
  removeStorage(): void;
  getStorage(): ILocalStorage | null;
  save(session: any): void;
}

export interface ILocalStorage {
  firstName: string;
  lastName: string;
  profileImage: null | any;
  lastLogin: string;
  phone: number | string;
  email: string;
  username: string;
  address: string;
  preferences: any;
}

interface ISessionProvider {
  removeSession(): void;
  getSession(key?: string): TUserAuthProps;
  saveSession(session: any): void;
  appendSession(key: string, session: any): void;
  clear(): void;
}

export const localStorageProvider: ILocalStorageProvider = {
  save(data: Record<string, any>): void {
    try {
      const prevData = localStorageProvider.getStorage() || {};
      localStorage.setItem(LOCAL_KEY, JSON.stringify({ ...prevData, ...data }));
    } catch (error) {
      console.error("Error setting value in local storage:", error);
    }
  },
  getStorage(): ILocalStorage | null {
    try {
      const storedValue = localStorage.getItem(LOCAL_KEY);
      return storedValue ? JSON.parse(storedValue) : null;
    } catch (error) {
      console.error("Error getting value from local storage:", error);
      return null;
    }
  },
  removeStorage() {
    localStorage.clear();
  },
};

export const sessionProvider: ISessionProvider = {
  removeSession() {
    secureLocalStorage.removeItem(SESSION_KEY);
  },
  getSession(key?: string) {
    return secureLocalStorage.getItem(
      key ? key : SESSION_KEY
    ) as TUserAuthProps;
  },
  appendSession(key: string, session: any) {
    try {
      const existingSessionData = sessionProvider.getSession(key);
      const mergedSessionData = { ...existingSessionData, ...session };
      secureLocalStorage.setItem(key, mergedSessionData);
    } catch (error) {
      console.error("Error saving session data:", error);
    }
  },
  saveSession(session: any) {
    try {
      const existingSessionData = sessionProvider.getSession();
      const mergedSessionData = { ...existingSessionData, ...session };
      secureLocalStorage.setItem(SESSION_KEY, mergedSessionData);
    } catch (error) {
      console.error("Error saving session data:", error);
    }
  },
  clear() {
    secureLocalStorage.clear();
  },
};

export function getInitials(fullName: string) {
  return fullName
    ? fullName
        .split(" ")
        .map((name: string) => name[0]?.toUpperCase())
        .join("")
    : "";
}

export function convertObjectToArray(obj: any) {
  const resultArray = [];

  for (const [key, value] of Object.entries(obj)) {
    resultArray.push([key, value]);
  }

  return resultArray;
}

export function getStatusStyles(status: string) {
  const stylesBlock = {
    Generated: { background: "#CCF1D9" },
    "In process": { background: "#e6f1ff" },
    Incomplete: { background: "#fef2ed" },
    Cancelled: { background: "#ffe0e3" },
    default: { background: "black" },
  } as { [key: string]: { background: string } };

  return stylesBlock[status];
}

export function statusColors(status: string) {
  const statusColor = {
    Generated: "#4ad079",
    "In process": "#0177FB",
    Incomplete: "#F77B4C",
    Cancelled: "#FF6471",
    default: "black",
  } as { [key: string]: string };

  return statusColor[status];
}

export function extractIdFormatter(url: string) {
  if (!url) return "";
  const extractedId = url?.split("/");
  return extractedId?.[extractedId?.length - 1];
}

export function formatTimestamp(timestampString: string) {
  const timestamp = new Date(timestampString);

  const day = timestamp.getDate();
  const month = timestamp.toLocaleString("default", { month: "short" });
  let hour = timestamp.getHours();
  const minute = timestamp.getMinutes();
  const amPM = hour >= 12 ? "PM" : "AM";
  hour = hour % 12 || 12;

  return `${day} ${month}, ${hour}:${minute < 10 ? "0" : ""}${minute} ${amPM}`;
}

export function processWebTitle(input: string) {
  const capitalizedFirstLetter = input.charAt(1).toUpperCase();
  const restOfString = input
    .substring(2)
    .replace(/-/g, " ")
    .replace(/\//g, " - ");
  return capitalizedFirstLetter + restOfString;
}

export function formatFileSize(bytes: number) {
  const kilobyte = 1024;
  const megabyte = kilobyte * 1024;

  if (bytes < kilobyte) {
    return bytes + " bytes";
  } else if (bytes < megabyte) {
    return (bytes / kilobyte).toFixed(2) + " KB";
  } else {
    return (bytes / megabyte).toFixed(2) + " MB";
  }
}

export function formatDate(dateString: string) {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, "0");
  const month = months[date.getMonth()];
  const hours = String(date.getHours() % 12 || 12).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const ampm = date.getHours() >= 12 ? "PM" : "AM";

  return `${day} ${month}, ${hours}:${minutes} ${ampm}`;
}

export const downloadFile = async (invoice: any) => {
  try {
    const response = await fetch(invoice.linodeObjectKey);
    if (!response.ok) {
      throw new Error(`Failed to fetch file: ${response.statusText}`);
    }
    const blob = await response.blob();

    const rawFileName = invoice.id ?? invoice?.fileName ?? "download";
    const sanitizedFileName = rawFileName.replace(/[^a-zA-Z0-9-_.]/g, "_");

    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = sanitizedFileName;

    link.click();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Error downloading file:");
  }
};

export const saveTextAsFile = (textToWrite: string, fileName: string) => {
  const readableText = formatErrorLogPlainText(textToWrite);
  const blob = new Blob([readableText], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;

  // TODO: might need to use different fileName
  link.setAttribute("download", fileName);

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

// export function printFiles(data: any) {
//   const printWindow: Window | null = window.open("", "_blank");

//   function writeContentToWindowUsingAppendChild() {
//     if (printWindow) {
//       const fragment = document.createDocumentFragment();
//       data.pdfBuffer.forEach((item: any) => {
//         const div = document.createElement("div");
//         div.innerHTML = item.renderedTemplate;
//         fragment.appendChild(div);
//       });
//       printWindow.document.body.innerHTML = "";
//       printWindow.document.body.appendChild(fragment);
//     }
//   }

//   if (printWindow) {
//     writeContentToWindowUsingAppendChild();

//     setTimeout(() => {
//       printWindow.document.head.insertAdjacentHTML(
//         "beforeend",
//         `
//         <style>
//           @media print {
//             @page {
//               size: A4 portrait; 
//             }
//           }
//         </style>
//       `
//       );

//       printWindow.print();
//       printWindow.close();
//     }, 1000);
//   } else {
//     console.error("Failed to open print window");
//   }
// }

export function isoStringWithoutOffset(dateString: Date | null) {
  const date = new Date(dateString ?? "");
  const adjustedDate = new Date(date.getTime());
  adjustedDate.setMinutes(
    adjustedDate.getMinutes() - adjustedDate.getTimezoneOffset()
  );
  return adjustedDate.toISOString();
}

export function getTimeDifference(timestamp: string) {
  const currentDate = new Date();
  const providedDate = new Date(timestamp);

  const difference = (currentDate.getTime() - providedDate.getTime()) / 1000;

  if (difference < 60) {
    return `${Math.floor(difference)} sec(s) ago`;
  } else if (difference < 3600) {
    return `${Math.floor(difference / 60)} min(s) ago`;
  } else if (difference < 86400) {
    return `${Math.floor(difference / 3600)} hour(s) ago`;
  } else {
    const hours = providedDate.getHours();
    const minutes = providedDate.getMinutes();
    const ampm = hours >= 12 ? "PM" : "AM";
    const formattedHours = hours % 12 === 0 ? 12 : hours % 12;
    const formattedMinutes = minutes < 10 ? "0" + minutes : minutes;
    return `${formattedHours}:${formattedMinutes} ${ampm}`;
  }
}

export function formaLogsDate(dateString: string) {
  const currentDate = new Date();
  const providedDate = new Date(dateString);

  if (currentDate.toDateString() === providedDate.toDateString()) {
    return "Today";
  } else {
    const yesterday = new Date(currentDate);
    yesterday.setDate(currentDate.getDate() - 1);
    if (yesterday.toDateString() === providedDate.toDateString()) {
      return "Yesterday";
    } else {
      const options: Intl.DateTimeFormatOptions = {
        day: "numeric",
        month: "long",
        year: "numeric",
      };
      return providedDate.toLocaleDateString("en-US", options);
    }
  }
}

export function convertUTCtoLocal(utcDateString: string) {
  const utcDate = new Date(utcDateString);
  const localDate = utcDate.toLocaleString(undefined, {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "numeric",
    hour12: true,
  });

  return localDate;
}

export function clearUserSession() {
  localStorage.clear();
  sessionProvider.removeSession();
  sessionProvider.clear();
}

export type TDateRange<T> = { startDate: T; endDate: T };

type TCalculateDateRange = TDateRange<string> | TDateRange<Date> | undefined;

export const calculateDateRange = (
  paramRange: string,
  paramQuarter: string,
  format?: string
): TCalculateDateRange => {
  const selectedYear = new Date(paramRange ?? new Date())
    .getFullYear()
    .toString();

  if (paramQuarter !== null) {
    const quarter = quartersWithKeys[paramQuarter].value;
    const startDate = new Date(parseInt(selectedYear), quarter.startMonth, 1);
    const endDate = new Date(parseInt(selectedYear), quarter.endMonth + 1, 0);

    return format
      ? {
          startDate: formDateByPattern(String(startDate), format as string),
          endDate: formDateByPattern(String(endDate), format as string),
        }
      : { startDate, endDate };
  }
};

export const handleXMLDownload = (clearedInvoice: string, id: string) => {
  const blob = new Blob([clearedInvoice], { type: "application/xml" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = `clearedInvoice-${id}.xml`;
  document.body.appendChild(link);
  link.click();

  URL.revokeObjectURL(url);
  link.remove();
};

export function formDateByPattern(dateString: string, format: string) {
  const date = new Date(decodeURIComponent(dateString));

  const map: { [key: string]: string } = {
    yyyy: String(date.getFullYear()),
    mmm: date.toLocaleString("default", { month: "short" }),
    mm: String(date.getMonth() + 1).padStart(2, "0"),
    dd: String(date.getDate()).padStart(2, "0"),
    hh: String(date.getHours()).padStart(2, "0"),
    min: String(date.getMinutes()).padStart(2, "0"),
    ss: String(date.getSeconds()).padStart(2, "0"),
  };

  return format.replace(/yyyy|mmm|mm|dd/gi, (matched) => map[matched]);
}

export const formatValue = (value: any, fallback = "-") => value ?? fallback;

export const getBusinessData = (item: any): ZCombinedBusinessSchema => {
  return {
    ...item,
    businessId: item?.businessId || item?.trnNumber || "N/A",
    businessName:
      item?.uniqueBusinessName?.split("_")[0] ||
      item?.businessName ||
      "Unknown Business",
    createdOn: item?.createdOn || item?.createdAt,
  };
};

export const isDataEmpty = (obj: object): boolean => !Object?.keys(obj)?.length;

type TGetIds = string[] | null;
export const getIdsFromLocationState = (array: { id: string }[]): TGetIds =>
  Array.isArray(array) ? array.map((file: { id: string }) => file.id) : null;

export function createParamsURL(paramsData: Record<string, string>): string {
  const params = new URLSearchParams();

  Object.entries(paramsData).forEach(([key, value]) => {
    if (value) {
      params.append(key, value);
    }
  });
  const url = params.toString();
  return url ? `?${url}` : "";
}

export function shouldEnableQuery({
  disable,
  refetch,
  isDataAvailable,
}: {
  disable: boolean;
  refetch: boolean;
  isDataAvailable: boolean;
}): boolean {
  return !disable && (refetch || !isDataAvailable);
}

export type TBusinessKey = { [key: string]: { step: string; title: string } };

export const businessStepsKeys = Object.assign(
  {
    step1a: {
      step: "Confirm the Group: ",
      title: "Search for a group by TRN or group name",
    },
    step1b: {
      step: "Confirm the following",
      title: "",
    },
  },
  Array.from({ length: 8 }).reduce((acc: TBusinessKey, _, index) => {
    acc[`step${index + 1}`] = {
      step: `Step ${index + 1} of 8:`,
      title: " Confirm the following",
    };
    return acc;
  }, {})
);

export const groupStepsKeys: TBusinessKey = {
  groupStep1: {
    step: "Step 1 of 3: ",
    title: "Create a new tax group",
  },
  groupStep2: {
    step: "Step 2 of 3: ",
    title: "Search to add business",
  },
  groupStep3: {
    step: "Step 3 of 3: ",
    title: "Search to add business",
  },
  groupCustomStep1: {
    step: "Step 1 of 1: ",
    title: "Search to add business",
  },
};

export const groupTitleKeys: { [key: string]: string } = {
  groupCustomStep1: "Add Business",
};

export const safeJSONParse = (value: any) => {
  try {
    return JSON.parse(value);
  } catch (error) {
    return value;
  }
};

function formatErrorLogPlainText(log: string) {
  if (!log) return "";

  return log
    .split(/\n\n+/)
    .map((section) => {
      const lines = section.split(", ");
      const findLine = (prefix: string) =>
        lines.find((line) => line.trim().startsWith(prefix));

      const categoryLine = findLine("Category:");
      const codeLine = findLine("Code:");
      const messageLine = findLine("Message:");
      const errorDetails = section.match(
        /lineNumber: (\d+); columnNumber: (\d+);(.+)/
      );

      let formatted = "";

      if (categoryLine)
        formatted += `Category: ${categoryLine.split(": ")[1].trim()}\n`;
      if (codeLine) formatted += `Code: ${codeLine.split(": ")[1].trim()}\n`;
      if (messageLine)
        formatted += `Message: ${messageLine.split(": ")[1].trim()}\n`;

      if (errorDetails) {
        const [, lineNumber, columnNumber, type] = errorDetails;
        formatted += `Error Details:\n  Line Number: ${lineNumber.trim()}\n  Column Number: ${columnNumber.trim()}\n  Type: ${type.trim()}\n`;
      }

      formatted += "--------------------------------------------\n";
      return formatted;
    })
    .join("\n");
}

export function getFileNameFromLinode(key: string) {
  if (!key) return "N/A";
  const data = key.split("/");
  return data?.[data.length - 1];
}
export function isValidDate(dateString: string | undefined | Date): boolean {
  if (!dateString) return false;
  const date = new Date(dateString);
  return (
    !(dateString as string).includes("NaN") ||
    (date instanceof Date &&
      !isNaN(date.getTime()) &&
      date.toISOString().slice(0, 10) === dateString)
  );
}
