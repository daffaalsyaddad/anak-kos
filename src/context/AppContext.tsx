'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { storage, Transaction } from '@/utils/storage';

interface AppState {
  transactions: Transaction[];
  balance: number;
  totalIncome: number;
  totalExpense: number;
  isLoading: boolean;
  addTransaction: (tx: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load from localStorage only on client to avoid hydration mismatch
  useEffect(() => {
    setTransactions(storage.get());
    setIsLoading(false);
  }, []);

  const addTransaction = (t: Omit<Transaction, 'id'>) => {
    const newTx = storage.add(t);
    setTransactions(prev => [newTx, ...prev]);
  };

  const deleteTransaction = (id: string) => {
    storage.remove(id);
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
    
  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
    
  const balance = totalIncome - totalExpense;

  return (
    <AppContext.Provider 
      value={{ 
        transactions, 
        balance, 
        totalIncome, 
        totalExpense, 
        isLoading, 
        addTransaction, 
        deleteTransaction 
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used within AppProvider");
  return context;
};
