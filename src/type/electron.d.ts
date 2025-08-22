// declare global {
//   interface Window {
//     electron: {
//       startCypress: () => void;
//     };
//   }
// }

// export {};
export {};

declare global {
  interface Window {
    electronAPI: {
      startAutomation: (url: string) => Promise<string>;
    };
  }
}
