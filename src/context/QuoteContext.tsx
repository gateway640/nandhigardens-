"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import type { PlantSpecies } from "@/data/species";

export interface QuoteItem {
  speciesId: string;
  slug: string;
  name: string;
  botanicalName: string;
  bagSize: string;
  quantity: number;
  unitPriceMin: number;
}

interface QuoteContextValue {
  items: QuoteItem[];
  isModalOpen: boolean;
  openModal: (presetNote?: string) => void;
  closeModal: () => void;
  addToQuote: (species: PlantSpecies, bagSize?: string, qty?: number) => void;
  updateQty: (speciesId: string, bagSize: string, qty: number) => void;
  removeItem: (speciesId: string, bagSize: string) => void;
  clearQuote: () => void;
  presetNote: string;
  toastMessage: string | null;
}

const QuoteContext = createContext<QuoteContextValue | undefined>(undefined);

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<QuoteItem[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [presetNote, setPresetNote] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  }, []);

  const openModal = useCallback((note = "") => {
    if (note) setPresetNote(note);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const addToQuote = useCallback(
    (species: PlantSpecies, bagSize?: string, qty?: number) => {
      const selectedBag = bagSize || species.bagSizes[0] || "Standard Bag";
      const quantity = qty ?? species.moq;

      setItems((prev) => {
        const existingIndex = prev.findIndex(
          (i) => i.speciesId === species.id && i.bagSize === selectedBag
        );
        if (existingIndex > -1) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
          };
          return updated;
        }
        return [
          ...prev,
          {
            speciesId: species.id,
            slug: species.slug,
            name: species.name,
            botanicalName: species.botanicalName,
            bagSize: selectedBag,
            quantity,
            unitPriceMin: species.wholesalePriceMin,
          },
        ];
      });
      showToast(`${species.name} added to quote basket`);
    },
    [showToast]
  );

  const updateQty = useCallback(
    (speciesId: string, bagSize: string, qty: number) => {
      setItems((prev) =>
        prev.map((item) =>
          item.speciesId === speciesId && item.bagSize === bagSize
            ? { ...item, quantity: Math.max(1, qty) }
            : item
        )
      );
    },
    []
  );

  const removeItem = useCallback((speciesId: string, bagSize: string) => {
    setItems((prev) =>
      prev.filter(
        (item) => !(item.speciesId === speciesId && item.bagSize === bagSize)
      )
    );
  }, []);

  const clearQuote = useCallback(() => {
    setItems([]);
  }, []);

  return (
    <QuoteContext.Provider
      value={{
        items,
        isModalOpen,
        openModal,
        closeModal,
        addToQuote,
        updateQty,
        removeItem,
        clearQuote,
        presetNote,
        toastMessage,
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) {
    throw new Error("useQuote must be used inside QuoteProvider");
  }
  return ctx;
}
