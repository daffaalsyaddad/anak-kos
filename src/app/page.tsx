'use client';

import React, { useState } from 'react';
import { BalanceCard } from "@/components/BalanceCard";
import { TransactionList } from "@/components/TransactionList";
import { ChartSection } from "@/components/ChartSection";
import { AddModal } from "@/components/AddModal";
import { FAB } from "@/components/FAB";
import { Wallet } from "lucide-react";
import { useAppContext } from "@/context/AppContext";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { isLoading } = useAppContext();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse flex flex-col items-center">
          <Wallet className="w-12 h-12 text-indigo-500 mb-4 animate-bounce" />
          <p className="font-semibold tracking-widest uppercase text-muted-foreground text-sm">Menyiapkan Data...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen pb-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12">
        
        <header className="mb-10 animate-in fade-in slide-in-from-top-6 duration-700">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground flex items-center gap-3">
                <span className="bg-gradient-to-br from-indigo-400 to-purple-400 bg-clip-text text-transparent">Budget Tracker</span>
              </h1>
              <p className="text-muted-foreground mt-1.5 text-sm sm:text-base font-medium flex items-center gap-2">
                Catat pengeluaran harianmu tanpa ribet.
                <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold tracking-wider align-middle hidden sm:inline-block">
                  ANAK KOS
                </span>
              </p>
            </div>
          </div>
        </header>

        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-75 fill-mode-both">
          <BalanceCard />
        </div>

        <ChartSection />

        <TransactionList />

      </div>

      <FAB onClick={() => setIsModalOpen(true)} />

      <AddModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </main>
  );
}
