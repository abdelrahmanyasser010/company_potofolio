"use client";

import { createContext, useCallback, useContext, useState } from "react";

import { normalizeProjectScope, type ProjectScopeId } from "@/lib/data/projectScopes";

interface QuickContactContextValue {
  isOpen: boolean;
  presetType: ProjectScopeId;
  openModal: (type?: string) => void;
  closeModal: () => void;
}

const QuickContactContext = createContext<QuickContactContextValue>({
  isOpen: false,
  presetType: "store",
  openModal: () => {},
  closeModal: () => {},
});

export function QuickContactProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [presetType, setPresetType] = useState<ProjectScopeId>("store");

  const openModal = useCallback((type?: string) => {
    if (type) setPresetType(normalizeProjectScope(type));
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <QuickContactContext.Provider value={{ isOpen, presetType, openModal, closeModal }}>
      {children}
    </QuickContactContext.Provider>
  );
}

export function useQuickContact() {
  return useContext(QuickContactContext);
}
