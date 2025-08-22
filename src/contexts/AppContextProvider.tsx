import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

type TPreference = {
  isSidebarCollapsed?: boolean | undefined;
  isMobileSidebarCollapsed?: boolean | undefined;
};

interface IAppContextState {
  preference?: TPreference;
}

interface IAppContext {
  app: IAppContextState;
  changePreference: (preference: string, value: boolean) => void;
}

const AppContext = createContext<IAppContext | null>(null);

export default function AppContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [app, setApp] = useState<IAppContextState>({
    preference: { isSidebarCollapsed: false },
  });

  const changePreference = useCallback((preference: string, value: boolean) => {
    setApp((prevState) => ({
      ...prevState,
      preference: {
        ...prevState?.preference,
        [preference]: value,
      },
    }));
  }, []);

  const value = useMemo(
    () => ({
      app,
      changePreference,
    }),
    [app, changePreference]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const appContext = useContext(AppContext);

  if (!appContext) {
    throw new Error("App context needs be use within AppContextProvider");
  }

  return appContext;
}
