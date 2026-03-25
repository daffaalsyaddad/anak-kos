'use client';

import React, { useEffect, useState } from 'react';
import { Card, CardContent } from "@/components/ui/Card"
import { useAppContext } from "@/context/AppContext"
import { formatRupiah, cn } from "@/utils/utils"
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';

function useAnimatedNumber(value: number, duration: number = 800) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const startValue = displayValue;
    const endValue = value;

    if (startValue === endValue) return;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // easeOutQuint
      const easeProgress = 1 - Math.pow(1 - progress, 5);
      
      setDisplayValue(Math.floor(startValue + (endValue - startValue) * easeProgress));
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setDisplayValue(endValue);
      }
    };

    window.requestAnimationFrame(step);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration]);

  return displayValue;
}

export function BalanceCard() {
  const { balance, totalIncome, totalExpense } = useAppContext();
  
  const animatedBalance = useAnimatedNumber(balance);
  const animatedIncome = useAnimatedNumber(totalIncome);
  const animatedExpense = useAnimatedNumber(totalExpense);

  const getBalanceColor = () => {
    if (balance > 0) return 'text-emerald-400';
    if (balance === 0) return 'text-amber-400';
    return 'text-rose-400';
  };

  return (
    <Card className="w-full bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border-indigo-500/30 overflow-hidden relative shadow-lg shadow-indigo-500/5">
      <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
      <CardContent className="p-6 sm:p-8">
        <div className="flex flex-col items-center text-center space-y-2 mb-8 mt-2">
          <div className="inline-flex items-center justify-center p-3.5 bg-white/5 rounded-2xl mb-2 backdrop-blur-md shadow-inner border border-white/5">
            <Wallet className="w-7 h-7 text-indigo-400" />
          </div>
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">Total Saldo</p>
          <h1 className={cn("text-4xl sm:text-5xl font-extrabold tracking-tight", getBalanceColor())}>
            {formatRupiah(animatedBalance)}
          </h1>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col p-4 rounded-2xl bg-black/20 backdrop-blur-md border border-white/5 hover:bg-black/30 transition-colors">
            <div className="flex items-center space-x-2 text-emerald-400 mb-2">
              <div className="p-1 bg-emerald-400/10 rounded-lg">
                <TrendingUp className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider">Pemasukan</span>
            </div>
            <p className="text-lg sm:text-xl font-bold text-foreground">{formatRupiah(animatedIncome)}</p>
          </div>
          
          <div className="flex flex-col p-4 rounded-2xl bg-black/20 backdrop-blur-md border border-white/5 hover:bg-black/30 transition-colors">
            <div className="flex items-center space-x-2 text-rose-400 mb-2">
              <div className="p-1 bg-rose-400/10 rounded-lg">
                <TrendingDown className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider">Pengeluaran</span>
            </div>
            <p className="text-lg sm:text-xl font-bold text-foreground">{formatRupiah(animatedExpense)}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
