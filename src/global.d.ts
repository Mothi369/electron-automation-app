export {};

declare global {
  interface Window {
    electron: {
      openUrl: (formName: any) => void;
    };
  }
}
