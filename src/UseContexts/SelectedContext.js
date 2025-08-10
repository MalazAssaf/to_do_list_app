import { createContext, useContext } from "react";
import { useState } from "react";

const SelectedUseContext = createContext("all");

export const SelectorProvider = ({ children }) => {
  const [selected, setSelected] = useState("all");
  return (
    <SelectedUseContext.Provider value={[selected, setSelected]}>
      {children}
    </SelectedUseContext.Provider>
  );
};

// Using the context easily in other components
export const useSelectContext = () => {
  return useContext(SelectedUseContext);
};
