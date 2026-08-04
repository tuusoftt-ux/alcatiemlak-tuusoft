"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import defaultData from "@/data/content.json";

export type SiteData = typeof defaultData;

interface ContentContextType {
  data: SiteData;
  updateData: (newData: SiteData) => void;
  resetToDefaults: () => void;
  isLoaded: boolean;
}

const STORAGE_KEY = "alcati_emlak_content";

const ContentContext = createContext<ContentContextType>({
  data: defaultData,
  updateData: () => {},
  resetToDefaults: () => {},
  isLoaded: false,
});

export function ContentProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<SiteData>(defaultData);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.business && parsed.hero) {
          setData(parsed);
        }
      }
    } catch (e) {
      console.error("Failed to read from localStorage", e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const updateData = (newData: SiteData) => {
    setData(newData);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
    } catch (e) {
      console.error("Failed to save to localStorage", e);
    }
  };

  const resetToDefaults = () => {
    setData(defaultData);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.error("Failed to clear localStorage", e);
    }
  };

  return (
    <ContentContext.Provider value={{ data, updateData, resetToDefaults, isLoaded }}>
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  return useContext(ContentContext);
}
