import React, { createContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { DevEntry } from "../types/DevEntry";

type DevContextType = {
  entries: DevEntry[];
  addEntry: (entry: DevEntry) => void;
};

export const DevContext = createContext<DevContextType>(
  {} as DevContextType
);

export const DevProvider = ({ children }: any) => {
  const [entries, setEntries] = useState<DevEntry[]>([]);

  useEffect(() => {
    loadEntries();
  }, []);

  const loadEntries = async () => {
    const data = await AsyncStorage.getItem("@dev_entries");
    if (data) setEntries(JSON.parse(data));
  };

  const addEntry = async (entry: DevEntry) => {
    const updated = [...entries, entry];
    setEntries(updated);
    await AsyncStorage.setItem(
      "@dev_entries",
      JSON.stringify(updated)
    );
  };

  return (
    <DevContext.Provider value={{ entries, addEntry }}>
      {children}
    </DevContext.Provider>
  );
};