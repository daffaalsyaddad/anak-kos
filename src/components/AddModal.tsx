'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { useAppContext } from "@/context/AppContext";
import { Category, TransactionType } from "@/utils/storage";

const CATEGORIES: Category[] = ['Makan', 'Nongkrong', 'Transport', 'Belanja', 'Tagihan', 'Lainnya'];

interface AddModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AddModal({ isOpen, onClose }: AddModalProps) {
  const { addTransaction } = useAppContext();
  const [type, setType] = useState<TransactionType>('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<Category>('Makan');
  const [note, setNote] = useState('');
  
  const amountInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => amountInputRef.current?.focus(), 150);
    } else {
      setAmount('');
      setNote('');
      setType('expense');
      setCategory('Makan');
    }
  }, [isOpen]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) return;

    addTransaction({
      amount: Number(amount),
      type,
      category,
      note,
      date: new Date().toISOString()
    });

    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Tambah Transaksi">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="flex p-1.5 bg-black/20 rounded-xl border border-white/5">
          <button
            type="button"
            className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all ${type === 'expense' ? 'bg-rose-500 text-white shadow-md' : 'text-muted-foreground hover:text-white'}`}
            onClick={() => setType('expense')}
          >
            Pengeluaran
          </button>
          <button
            type="button"
            className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all ${type === 'income' ? 'bg-emerald-500 text-white shadow-md' : 'text-muted-foreground hover:text-white'}`}
            onClick={() => setType('income')}
          >
            Pemasukan
          </button>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground uppercase tracking-widest pl-1">Nominal</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold">Rp</span>
            <Input 
              ref={amountInputRef}
              type="number"
              placeholder="0"
              className="pl-12 text-lg font-bold h-14"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              onKeyDown={handleKeyDown}
              min="1"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground uppercase tracking-widest pl-1">Kategori</label>
            <Select 
              value={category} 
              onChange={(e) => setCategory(e.target.value as Category)}
              className="h-14 font-medium"
            >
              {CATEGORIES.map(c => <option key={c} value={c} className="bg-card py-2">{c}</option>)}
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground uppercase tracking-widest pl-1">Catatan</label>
            <Input 
              type="text"
              placeholder="Opsional..."
              className="h-14"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
        </div>

        <div className="pt-2">
          <Button type="submit" className="w-full text-base h-14 font-bold" disabled={!amount || Number(amount) <= 0}>
            Simpan Transaksi
          </Button>
        </div>
      </form>
    </Modal>
  )
}
