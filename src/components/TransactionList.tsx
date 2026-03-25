'use client';

import React from 'react';
import { useAppContext } from "@/context/AppContext";
import { formatRupiah, formatDate } from "@/utils/utils";
import { Trash2, Wine, Car, ShoppingBag, Receipt, MoreHorizontal, Utensils } from 'lucide-react';

const categoryIcons: Record<string, React.ElementType> = {
  'Makan': Utensils,
  'Nongkrong': Wine,
  'Transport': Car,
  'Belanja': ShoppingBag,
  'Tagihan': Receipt,
  'Lainnya': MoreHorizontal
};

export function TransactionList() {
  const { transactions, deleteTransaction } = useAppContext();

  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center text-muted-foreground bg-black/10 rounded-3xl border border-white/5 border-dashed mt-8 animate-in fade-in zoom-in-95 duration-500">
        <Receipt className="w-12 h-12 mb-4 opacity-20" />
        <p className="font-medium text-lg text-foreground/70">Belum ada transaksi</p>
        <p className="text-sm mt-1">Mulai catat keuangan dengan tombol + di bawah.</p>
      </div>
    );
  }

  return (
    <div className="mt-10 space-y-4">
      <h3 className="font-semibold text-xl tracking-tight px-1 text-foreground/90">Riwayat Transaksi</h3>
      <div className="space-y-3">
        {transactions.map((t, index) => {
          const Icon = categoryIcons[t.category as string] || MoreHorizontal;
          const isExpense = t.type === 'expense';
          
          return (
            <div 
              key={t.id} 
              className="group flex flex-row items-center justify-between p-4 bg-black/20 hover:bg-black/40 border border-white/5 rounded-2xl transition-all duration-300 animate-in fade-in slide-in-from-bottom-2"
              style={{ animationFillMode: 'both', animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-center space-x-4 overflow-hidden">
                <div className={`shrink-0 p-3.5 rounded-2xl ${isExpense ? 'bg-rose-500/10 text-rose-400 border border-rose-500/10' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/10'}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex flex-col truncate">
                  <span className="font-bold text-foreground tracking-tight">{t.category}</span>
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground mt-1 truncate">
                    <span>{formatDate(t.date)}</span>
                    {t.note && (
                      <>
                        <span>•</span>
                        <span className="truncate max-w-[120px] sm:max-w-[200px]">{t.note}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-3 shrink-0 pl-2">
                <span className={`font-extrabold tracking-tight ${isExpense ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {isExpense ? '-' : '+'}{formatRupiah(t.amount)}
                </span>
                <button
                  onClick={() => deleteTransaction(t.id)}
                  className="opacity-0 group-hover:opacity-100 p-2 text-muted-foreground hover:text-white hover:bg-rose-500 rounded-full transition-all focus:opacity-100 scale-90 group-hover:scale-100 active:scale-95"
                  aria-label="Hapus Transaksi"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
