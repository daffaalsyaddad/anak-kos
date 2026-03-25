export type Category = 'Makan' | 'Nongkrong' | 'Transport' | 'Belanja' | 'Tagihan' | 'Lainnya' | string;
export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  category: Category;
  note?: string;
  date: string; // ISO string
}

const STORAGE_KEY = 'anak_kos_transactions';

export const storage = {
  get: (): Transaction[] => {
    if (typeof window === 'undefined') return [];
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },
  save: (transactions: Transaction[]) => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  },
  add: (t: Omit<Transaction, 'id'>): Transaction => {
    const transactions = storage.get();
    const newTransaction = { ...t, id: crypto.randomUUID() };
    storage.save([newTransaction, ...transactions]); // Latest first
    return newTransaction;
  },
  remove: (id: string) => {
    const transactions = storage.get();
    storage.save(transactions.filter(t => t.id !== id));
  }
};
